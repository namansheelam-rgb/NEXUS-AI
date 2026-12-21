/* ==========================================
   FILES WINDOW CONTROLS
========================================== */

const filesClose = document.getElementById("filesClose");
const filesMaximize = document.getElementById("filesMaximize");
const filesMinimize = document.getElementById("filesMinimize");
const filesTitlebar = document.getElementById("filesWindowTitlebar");
const filesRestoreButton = document.getElementById("filesRestoreButton");

// Keep the restore launcher outside the clipped application layout.
document.body.appendChild(filesRestoreButton);

let filesDragging = false;
let filesResizing = false;
let filesDragData = null;
let filesResizeData = null;
let filesNormalGeometry = null;

function resetFilesWindowGeometry() {
  filesWindow.style.position = "";
  filesWindow.style.left = "";
  filesWindow.style.top = "";
  filesWindow.style.width = "";
  filesWindow.style.height = "";
  filesWindow.classList.remove("is-maximized");
  filesMaximize.textContent = "□";
  filesNormalGeometry = null;
}

function showFilesView() {
  filesRestoreButton.hidden = true;
  filesWorkspace.hidden = false;
  filesWindowOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function minimiseFilesWindow() {
  filesWindowOverlay.hidden = true;
  filesRestoreButton.hidden = false;
  document.body.style.overflow = "";
}

function restoreFilesWindow() {
  filesRestoreButton.hidden = true;
  filesWindowOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeFilesWindow() {
  filesWindowOverlay.hidden = true;
  filesRestoreButton.hidden = true;
  filesWorkspace.hidden = true;
  document.body.style.overflow = "";
  resetFilesWindowGeometry();
}

filesClose.addEventListener("click", closeFilesWindow);
filesMinimize.addEventListener("click", minimiseFilesWindow);
filesRestoreButton.addEventListener("click", restoreFilesWindow);

filesWindowOverlay.addEventListener("click", event => {
  if (event.target === filesWindowOverlay) {
    closeFilesWindow();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !filesWindowOverlay.hidden) {
    closeFilesWindow();
  }
});

// MAXIMISE / RESTORE

filesMaximize.addEventListener("click", () => {
  const maximized = filesWindow.classList.contains("is-maximized");

  if (!maximized) {
    const rect = filesWindow.getBoundingClientRect();

    filesNormalGeometry = {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height
    };

    filesWindow.style.position = "fixed";
    filesWindow.style.left = "0px";
    filesWindow.style.top = "0px";
    filesWindow.style.width = "100vw";
    filesWindow.style.height = "100dvh";

    filesWindow.classList.add("is-maximized");
    filesMaximize.textContent = "❐";
  } else {
    filesWindow.classList.remove("is-maximized");

    const geometry = filesNormalGeometry;

    if (geometry) {
      filesWindow.style.position = "fixed";
      filesWindow.style.left = geometry.left + "px";
      filesWindow.style.top = geometry.top + "px";
      filesWindow.style.width = geometry.width + "px";
      filesWindow.style.height = geometry.height + "px";
    } else {
      resetFilesWindowGeometry();
    }

    filesMaximize.textContent = "□";
  }
});

// WINDOW DRAGGING

filesTitlebar.addEventListener("pointerdown", event => {
  if (event.target.closest("button")) return;
  if (filesWindow.classList.contains("is-maximized")) return;

  const rect = filesWindow.getBoundingClientRect();

  filesDragging = true;

  filesDragData = {
    pointerX: event.clientX,
    pointerY: event.clientY,
    left: rect.left,
    top: rect.top
  };

  filesWindow.style.position = "fixed";
  filesWindow.style.left = rect.left + "px";
  filesWindow.style.top = rect.top + "px";

  filesTitlebar.setPointerCapture(event.pointerId);
});

filesTitlebar.addEventListener("pointermove", event => {
  if (!filesDragging || !filesDragData) return;

  const data = filesDragData;
  const rect = filesWindow.getBoundingClientRect();

  const left = data.left + event.clientX - data.pointerX;
  const top = data.top + event.clientY - data.pointerY;

  filesWindow.style.left =
    Math.max(0, Math.min(left, window.innerWidth - rect.width)) + "px";

  filesWindow.style.top =
    Math.max(0, Math.min(top, window.innerHeight - rect.height)) + "px";
});

function stopFilesDragging() {
  filesDragging = false;
  filesDragData = null;
}

filesTitlebar.addEventListener("pointerup", stopFilesDragging);
filesTitlebar.addEventListener("pointercancel", stopFilesDragging);

// EIGHT-DIRECTION RESIZING

document.querySelectorAll(".files-resize-handle").forEach(handle => {
  handle.addEventListener("pointerdown", event => {
    if (filesWindow.classList.contains("is-maximized")) return;

    event.preventDefault();
    event.stopPropagation();

    const rect = filesWindow.getBoundingClientRect();

    filesResizing = true;

    filesResizeData = {
      direction: handle.dataset.resize,
      pointerX: event.clientX,
      pointerY: event.clientY,
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height
    };

    filesWindow.style.position = "fixed";
    filesWindow.style.left = rect.left + "px";
    filesWindow.style.top = rect.top + "px";
    filesWindow.style.width = rect.width + "px";
    filesWindow.style.height = rect.height + "px";

    handle.setPointerCapture(event.pointerId);
  });

  handle.addEventListener("pointermove", event => {
    if (!filesResizing || !filesResizeData) return;

    const d = filesResizeData;
    const dx = event.clientX - d.pointerX;
    const dy = event.clientY - d.pointerY;

    const minWidth = 320;
    const minHeight = 300;

    let left = d.left;
    let top = d.top;
    let width = d.width;
    let height = d.height;

    if (d.direction.includes("e")) {
      width = Math.min(
        Math.max(minWidth, d.width + dx),
        window.innerWidth - d.left
      );
    }

    if (d.direction.includes("s")) {
      height = Math.min(
        Math.max(minHeight, d.height + dy),
        window.innerHeight - d.top
      );
    }

    if (d.direction.includes("w")) {
      const nextWidth = Math.max(
        minWidth,
        Math.min(d.width - dx, d.left + d.width)
      );

      left = d.left + d.width - nextWidth;
      width = nextWidth;
    }

    if (d.direction.includes("n")) {
      const nextHeight = Math.max(
        minHeight,
        Math.min(d.height - dy, d.top + d.height)
      );

      top = d.top + d.height - nextHeight;
      height = nextHeight;
    }

    filesWindow.style.left = Math.max(0, left) + "px";
    filesWindow.style.top = Math.max(0, top) + "px";
    filesWindow.style.width = width + "px";
    filesWindow.style.height = height + "px";
  });

  function stopFilesResizing() {
    filesResizing = false;
    filesResizeData = null;
  }

  handle.addEventListener("pointerup", stopFilesResizing);
  handle.addEventListener("pointercancel", stopFilesResizing);
});
  
document.getElementById("driveAccountSelect")
  .addEventListener("change", () => {
    driveFolderStack = [
      { id: null, name: "My Files" }
    ];

    renderDriveBreadcrumbs();
    loadDriveFiles();
  });

document.getElementById("driveBackButton")
  .addEventListener("click", () => {
    navigateDriveToFolder(driveFolderStack.length - 2);
  });

document.getElementById("driveBreadcrumbs")
  .addEventListener("click", event => {
    const button = event.target.closest("button[data-folder-index]");
    if (!button) return;

    navigateDriveToFolder(
      Number(button.dataset.folderIndex)
    );
  });

document.getElementById("refreshDriveFiles")
  .addEventListener("click", loadDriveFiles);
  
renderHistory();
