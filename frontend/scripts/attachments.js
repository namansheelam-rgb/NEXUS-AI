let selectedAttachments = [];
let uploadedAttachmentCache = new Map();
let confirmedUploadAccount = "";

attachButton.addEventListener("click", e => {
  e.stopPropagation();
  attachMenu.classList.toggle("open");
});

document.addEventListener("click", e => {
  if (!e.target.closest(".attach-wrap")) {
    attachMenu.classList.remove("open");
  }
});

  document.addEventListener("click", event => {
  if (event.target.closest(".drive-file-menu-wrap")) return;

  document.querySelectorAll(".drive-file-menu.open")
    .forEach(menu => {
      menu.classList.remove("open");

      const button = menu.parentElement
        ?.querySelector(".drive-file-menu-button");

      if (button) {
        button.setAttribute("aria-expanded", "false");
      }
    });
});
  
document.getElementById("chooseFiles")
  .addEventListener("click", () => fileInput.click());

document.getElementById("choosePhotos")
  .addEventListener("click", () => imageInput.click());

document.getElementById("takePhoto")
  .addEventListener("click", () => cameraInput.click());

function addAttachments(files) {
  for (const file of files) {
    if (selectedAttachments.length >= 10) {
      alert("Maximum 10 attachments at a time.");
      break;
    }

    if (file.size > 15 * 1024 * 1024) {
      alert(file.name + " is larger than 15 MB.");
      continue;
    }

    selectedAttachments.push(file);
  }

  renderAttachments();
}

function renderAttachments() {
  attachmentPreviews.innerHTML = "";

  selectedAttachments.forEach((file, index) => {
    const chip = document.createElement("div");
    chip.className = "attachment-chip";

    const name = document.createElement("span");
    name.textContent = "📎 " + file.name;

    const remove = document.createElement("button");
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Remove attachment");

    remove.addEventListener("click", () => {
      selectedAttachments.splice(index, 1);
      renderAttachments();
    });

    chip.append(name, remove);
    attachmentPreviews.appendChild(chip);
  });
}

fileInput.addEventListener("change", () => {
  addAttachments(fileInput.files);
  fileInput.value = "";
});

imageInput.addEventListener("change", () => {
  addAttachments(imageInput.files);
  imageInput.value = "";
});

cameraInput.addEventListener("change", () => {
  addAttachments(cameraInput.files);
  cameraInput.value = "";
});


/* ==========================================
   LOCAL CONVERSATION HISTORY
========================================== */

