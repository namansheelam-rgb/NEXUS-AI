/* GOOGLE OAUTH CONNECTION */

document.getElementById("connectGoogleDrive")
  .addEventListener("click", async () => {
    const button = document.getElementById("connectGoogleDrive");

    button.disabled = true;
    button.textContent = "Connecting...";

    try {
      const response = await workerRequest({
        action: "googleAuthStart"
      });

      const data = await response.json();

      if (!response.ok || !data.authorizationUrl) {
        throw new Error(data.error || "Google authorization URL unavailable.");
      }

      window.location.assign(data.authorizationUrl);

    } catch (error) {
      alert("Google connection failed: " + error.message);
      button.disabled = false;
      button.textContent = "Connect Google Drive";
    }
  });

async function loadMemories() {
  const status = document.getElementById("memoryStatus");
  const list = document.getElementById("memoryList");

  status.textContent = "Loading memories...";
  list.replaceChildren();

  try {
    const response = await workerRequest({
      action: "memoryList"
    });

    const data = await response.json();
    const memories = data.memories || [];

    if (!memories.length) {
      status.textContent = "No saved memories yet.";
      return;
    }

    status.textContent = memories.length + " saved memories.";

    memories.forEach(memory => {
      const row = document.createElement("div");
      row.className = "google-account";

      const details = document.createElement("div");

      const content = document.createElement("div");
      content.textContent = memory.content;

      const category = document.createElement("small");
      category.textContent = memory.category;

      details.append(content, category);

      const remove = document.createElement("button");
      remove.textContent = "Delete";

      remove.addEventListener("click", async () => {
        try {
          const previewResponse = await workerRequest({
            action: "memoryDelete",
            memoryId: memory.id
          });

          const preview = await previewResponse.json();

          if (!preview.requiresConfirmation) {
            throw new Error("Deletion preview unavailable.");
          }

          if (!confirm(
            "Delete this saved memory?\n\n" +
            preview.preview.content
          )) return;

          const resultResponse = await workerRequest({
            action: "memoryDelete",
            memoryId: memory.id,
            confirmationToken: preview.confirmationToken
          });

          await resultResponse.json();
          await loadMemories();

        } catch (error) {
          alert("Memory deletion failed: " + error.message);
        }
      });

      row.append(details, remove);
      list.appendChild(row);
    });

  } catch (error) {
    status.textContent = "Unable to load memories.";
    console.error("Memory loading failed:", error);
  }
}

document.getElementById("addMemory")
  .addEventListener("click", async () => {
    const content = prompt("Enter the memory to save:");
    if (!content || !content.trim()) return;

    const category = prompt(
      "Category: personal, professional, preferences, projects, general",
      "general"
    );

    if (!category) return;

    try {
      const previewResponse = await workerRequest({
        action: "memorySave",
        content: content.trim(),
        category: category.trim().toLowerCase()
      });

      const preview = await previewResponse.json();

      if (!preview.requiresConfirmation) {
        throw new Error("Memory confirmation unavailable.");
      }

      if (!confirm(
        "Save this memory?\n\n" +
        preview.preview.content +
        "\nCategory: " + preview.preview.category
      )) return;

      const saveResponse = await workerRequest({
        action: "memorySave",
        content: preview.preview.content,
        category: preview.preview.category,
        confirmationToken: preview.confirmationToken
      });

      const result = await saveResponse.json();

      alert(
        result.saved
          ? "Memory saved successfully."
          : "This memory already exists."
      );

      await loadMemories();

    } catch (error) {
      alert("Memory save failed: " + error.message);
    }
  });

/* SETTINGS PAGE NAVIGATION */

const settingsHome = document.getElementById("settingsHome");
const settingsHeaderTitle = document.getElementById("settingsHeaderTitle");
const settingsBreadcrumb = document.getElementById("settingsBreadcrumb");

const settingsPageNames = {
  account: "ACCOUNT",
  drive: "GOOGLE DRIVE",
  memory: "LONG-TERM MEMORY",
  appearance: "APPEARANCE",
  personalisation: "PERSONALISATION",
  voice: "VOICE",
  security: "PRIVACY & SECURITY",
  about: "ABOUT NEXUS"
};

function showSettingsHome() {
  document.querySelectorAll(".settings-page").forEach(page => {
    page.hidden = page.id !== "settingsHome";
  });

  settingsHeaderTitle.textContent = "SETTINGS";
  settingsBreadcrumb.replaceChildren();
}

function showSettingsPage(pageName) {
  if (!settingsPageNames[pageName]) return;

  document.querySelectorAll(".settings-page").forEach(page => {
    page.hidden = page.id !== "settingsPage-" + pageName;
  });

  settingsHeaderTitle.textContent = settingsPageNames[pageName];

  const backButton = document.createElement("button");
  backButton.type = "button";
  backButton.textContent = "‹ SETTINGS";
  backButton.className = "settings-back-button";

  backButton.addEventListener("click", showSettingsHome);

  settingsBreadcrumb.replaceChildren(backButton);

  if (pageName === "drive") loadGoogleAccounts();
  if (pageName === "memory") loadMemories();
}

document.querySelectorAll("[data-settings-page]")
  .forEach(button => {
    button.addEventListener("click", () => {
      showSettingsPage(button.dataset.settingsPage);
    });
  });
  
function openProfile() {
  renderProfile();
  showSettingsHome();
  profileModal.classList.add("open");
}

function closeProfile() {
  profileModal.classList.remove("open");
}

document.getElementById("profileButton")
  .addEventListener("click", openProfile);

document.getElementById("mobileProfileButton")
  .addEventListener("click", openProfile);

document.getElementById("closeProfile")
  .addEventListener("click", closeProfile);

profileModal.addEventListener("click", e => {
  if (e.target === profileModal) closeProfile();
});

document.getElementById("changePhoto")
  .addEventListener("click", () => photoInput.click());

document.getElementById("removePhoto")
  .addEventListener("click", () => {
    profilePhoto = "";
    localStorage.removeItem("nexusProfilePhoto");
    renderProfile();
  });

photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please choose an image file.");
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Please choose an image smaller than 5 MB.");
    photoInput.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    try {
      profilePhoto = reader.result;
      localStorage.setItem("nexusProfilePhoto", profilePhoto);
      renderProfile();
    } catch (error) {
      alert("Unable to save this photo. Try a smaller image.");
    }
  };

  reader.readAsDataURL(file);
  photoInput.value = "";
});

renderProfile();


/* ==========================================
   GOOGLE OAUTH CALLBACK HANDLING
========================================== */

function handleGoogleCallbackResult() {
  const url = new URL(window.location.href);
  const status = url.searchParams.get("google");
  const account = url.searchParams.get("account");

  if (!status) return;

  if (status === "connected") {
    alert(
      "Google account connected successfully:\n" +
      (account || "Google account")
    );
  } else if (status === "error") {
    alert(
      "Google account connection failed. Check the Worker logs for details."
    );
  }

  // Remove OAuth parameters from the browser address bar.
  url.searchParams.delete("google");
  url.searchParams.delete("account");

  window.history.replaceState(
    {},
    document.title,
    url.pathname + url.search + url.hash
  );

  if (status === "connected") {
    loadGoogleAccounts();
  }
}

handleGoogleCallbackResult();


/* ==========================================
   ATTACHMENT MENU
========================================== */

