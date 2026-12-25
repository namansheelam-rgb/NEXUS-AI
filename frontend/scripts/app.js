
/* ==========================================
   EVENT LISTENERS & INITIALIZATION
   ========================================== */

sendButton.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});

function resizeComposer() {
  messageInput.style.height = "auto";
  messageInput.style.height =
    Math.min(Math.max(messageInput.scrollHeight, 38), 140) + "px";
}

messageInput.addEventListener("input", resizeComposer);
window.addEventListener("resize", resizeComposer);

document.getElementById("newChat")
  .addEventListener("click", newConversation);

const mobileNewChatBtn = document.getElementById("mobileNewChatButton");
if (mobileNewChatBtn) {
  mobileNewChatBtn.addEventListener("click", newConversation);
}

async function openFilesWorkspace() {
  closeHistoryDrawer();
  showFilesView();

  const previousAccount =
    document.getElementById("driveAccountSelect").value;

  await loadDriveAccountOptions();

  const currentAccount =
    document.getElementById("driveAccountSelect").value;

  if (currentAccount !== previousAccount) {
    driveFolderStack = [
      { id: null, name: "My Files" }
    ];
  }

  renderDriveBreadcrumbs();
  await loadDriveFiles();
}

filesButton.addEventListener("click", openFilesWorkspace);

const mobileFilesBtn = document.getElementById("mobileFilesButton");
if (mobileFilesBtn) {
  mobileFilesBtn.addEventListener("click", openFilesWorkspace);
}

/* ==========================================
   DYNAMIC WELCOME GREETING & SUGGESTIONS
   ========================================== */

(function setDynamicGreeting() {
  const heading = document.getElementById("welcomeHeading");
  if (!heading) return;

  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour >= 5 && hour < 12) greeting = "Good morning";
  else if (hour >= 12 && hour < 17) greeting = "Good afternoon";

  heading.innerHTML = "";
  heading.append(greeting + ", ");
  const span = document.createElement("span");
  span.textContent = "Sir.";
  heading.appendChild(span);
})();

document.querySelectorAll(".suggestion-chip[data-prompt]")
  .forEach(chip => {
    chip.addEventListener("click", () => {
      messageInput.value = chip.dataset.prompt || "";
      resizeComposer();
      coreStimulus(0.35);
      messageInput.focus();
    });
  });

/* ==========================================
   HISTORY PANEL COLLAPSE & MOBILE DRAWER
   ========================================== */

const appShell = document.getElementById("appShell");
const historyBackdrop = document.getElementById("historyBackdrop");
const historyCollapseBtn = document.getElementById("historyCollapseButton");
const sidebarHistoryToggle = document.getElementById("sidebarHistoryToggle");
const mobileHistoryBtn = document.getElementById("mobileHistoryButton");
const closeHistoryDrawerBtn = document.getElementById("closeHistoryDrawer");

function closeHistoryDrawer() {
  if (!appShell) return;
  appShell.classList.remove("history-drawer-open");
  if (historyBackdrop) historyBackdrop.hidden = true;
}

function openHistoryDrawer() {
  if (!appShell) return;
  appShell.classList.add("history-drawer-open");
  if (historyBackdrop) historyBackdrop.hidden = false;
}

function toggleHistoryPanel() {
  if (!appShell) return;
  if (window.matchMedia("(max-width: 1024px)").matches) {
    if (appShell.classList.contains("history-drawer-open")) {
      closeHistoryDrawer();
    } else {
      openHistoryDrawer();
    }
  } else {
    const collapsed = appShell.classList.toggle("history-collapsed");
    try {
      localStorage.setItem("nexusHistoryCollapsed", collapsed ? "1" : "0");
    } catch (e) {}
  }
}

try {
  if (localStorage.getItem("nexusHistoryCollapsed") === "1") {
    appShell?.classList.add("history-collapsed");
  }
} catch (e) {}

historyCollapseBtn?.addEventListener("click", toggleHistoryPanel);
sidebarHistoryToggle?.addEventListener("click", toggleHistoryPanel);
mobileHistoryBtn?.addEventListener("click", openHistoryDrawer);
closeHistoryDrawerBtn?.addEventListener("click", closeHistoryDrawer);
historyBackdrop?.addEventListener("click", closeHistoryDrawer);

/* ==========================================
   NEXUS FILES — GRID / LIST VIEW TOGGLE
   ========================================== */

const driveFileListEl = document.getElementById("driveFileList");
const filesViewGridBtn = document.getElementById("filesViewGrid");
const filesViewListBtn = document.getElementById("filesViewList");

function applyFilesView(view) {
  const isList = view === "list";
  driveFileListEl?.classList.toggle("is-list-view", isList);
  filesViewGridBtn?.classList.toggle("is-active", !isList);
  filesViewGridBtn?.setAttribute("aria-pressed", String(!isList));
  filesViewListBtn?.classList.toggle("is-active", isList);
  filesViewListBtn?.setAttribute("aria-pressed", String(isList));
  try {
    localStorage.setItem("nexusFilesView", isList ? "list" : "grid");
  } catch (e) {}
}

try {
  applyFilesView(localStorage.getItem("nexusFilesView") || "grid");
} catch (e) {}

filesViewGridBtn?.addEventListener("click", () => applyFilesView("grid"));
filesViewListBtn?.addEventListener("click", () => applyFilesView("list"));

/* ==========================================
   APPEARANCE PREFERENCES
   ========================================== */

const defaultAppearance = {
  theme: "obsidian",
  accent: "titanium",
  fontSize: "md",
  density: "comfortable",
  reduceMotion: null
};

function loadAppearance() {
  try {
    return {
      ...defaultAppearance,
      ...JSON.parse(localStorage.getItem("nexusAppearance") || "{}")
    };
  } catch (e) {
    return { ...defaultAppearance };
  }
}

function saveAppearance(prefs) {
  try {
    localStorage.setItem("nexusAppearance", JSON.stringify(prefs));
  } catch (e) {}
}

function syncAppearanceUI(prefs) {
  const root = document.documentElement;
  root.setAttribute("data-theme", prefs.theme);
  root.setAttribute("data-accent", prefs.accent);
  root.setAttribute("data-font-size", prefs.fontSize);
  root.setAttribute("data-density", prefs.density);

  if (prefs.reduceMotion === true) root.setAttribute("data-reduce-motion", "true");
  else if (prefs.reduceMotion === false) root.setAttribute("data-reduce-motion", "false");
  else root.removeAttribute("data-reduce-motion");

  const meta = document.getElementById("metaThemeColor");
  if (meta) {
    meta.setAttribute(
      "content",
      prefs.theme === "light" ? "#eceef1" : prefs.theme === "graphite" ? "#14161a" : "#0b0c0e"
    );
  }

  document.querySelectorAll("[data-setting-theme]").forEach(btn => {
    btn.classList.toggle("is-selected", btn.dataset.settingTheme === prefs.theme);
  });
  document.querySelectorAll("[data-setting-accent]").forEach(btn => {
    btn.classList.toggle("is-selected", btn.dataset.settingAccent === prefs.accent);
  });
  document.querySelectorAll("[data-setting-font]").forEach(btn => {
    btn.classList.toggle("is-selected", btn.dataset.settingFont === prefs.fontSize);
  });
  document.querySelectorAll("[data-setting-density]").forEach(btn => {
    btn.classList.toggle("is-selected", btn.dataset.settingDensity === prefs.density);
  });

  const motionToggle = document.getElementById("toggleReduceMotion");
  if (motionToggle) {
    motionToggle.setAttribute("aria-checked", String(prefs.reduceMotion === true));
  }

  if (typeof mermaid !== "undefined") {
    try {
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: prefs.theme === "light" ? "default" : "dark",
        flowchart: { htmlLabels: false, curve: "basis" }
      });
    } catch (e) {}
  }
}

let appearancePrefs = loadAppearance();
syncAppearanceUI(appearancePrefs);

document.querySelectorAll("[data-setting-theme]").forEach(btn => {
  btn.addEventListener("click", () => {
    appearancePrefs.theme = btn.dataset.settingTheme;
    saveAppearance(appearancePrefs);
    syncAppearanceUI(appearancePrefs);
  });
});

document.querySelectorAll("[data-setting-accent]").forEach(btn => {
  btn.addEventListener("click", () => {
    appearancePrefs.accent = btn.dataset.settingAccent;
    saveAppearance(appearancePrefs);
    syncAppearanceUI(appearancePrefs);
  });
});

document.querySelectorAll("[data-setting-font]").forEach(btn => {
  btn.addEventListener("click", () => {
    appearancePrefs.fontSize = btn.dataset.settingFont;
    saveAppearance(appearancePrefs);
    syncAppearanceUI(appearancePrefs);
  });
});

document.querySelectorAll("[data-setting-density]").forEach(btn => {
  btn.addEventListener("click", () => {
    appearancePrefs.density = btn.dataset.settingDensity;
    saveAppearance(appearancePrefs);
    syncAppearanceUI(appearancePrefs);
  });
});

document.getElementById("toggleReduceMotion")?.addEventListener("click", () => {
  appearancePrefs.reduceMotion = !(appearancePrefs.reduceMotion === true);
  saveAppearance(appearancePrefs);
  syncAppearanceUI(appearancePrefs);
});

/* ==========================================
   GLOBAL KEYBOARD SHORTCUTS & ACCESSIBILITY
   ========================================== */

document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    newConversation();
  }

  if (event.key === "Escape") {
    if (profileModal?.classList.contains("open")) {
      closeProfile();
    } else if (appShell?.classList.contains("history-drawer-open")) {
      closeHistoryDrawer();
    }
  }
});

// Keep attach button aria-expanded in sync for rotation micro-animation.
if (attachButton && attachMenu) {
  const observer = new MutationObserver(() => {
    attachButton.setAttribute(
      "aria-expanded",
      String(attachMenu.classList.contains("open"))
    );
  });
  observer.observe(attachMenu, { attributes: true, attributeFilter: ["class"] });
}

/* ==========================================
   NEXUS CLOUD HISTORY — STARTUP SYNC
========================================== */

(async () => {
  try {
    await syncConversationHistory();
    console.info("NEXUS cloud history synchronised.");
  } catch (error) {
    console.error("NEXUS startup history sync failed:", error);
  }
})();
