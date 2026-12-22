/* GOOGLE DRIVE ACCOUNT LIST */

async function loadGoogleAccounts() {
  const container = document.getElementById("googleDriveAccounts");

  container.textContent = "Loading connected accounts...";

  try {
    const response = await workerRequest({
      action: "googleAccounts"
    });

    const data = await response.json();

    container.innerHTML = "";

    if (!Array.isArray(data.accounts) || data.accounts.length === 0) {
      const empty = document.createElement("div");
      empty.className = "google-account-empty";
      empty.textContent = "No Google accounts connected yet.";
      container.appendChild(empty);
      return;
    }
    
    data.accounts.forEach(account => {
      const row = document.createElement("div");
      row.className = "google-account";

      const email = document.createElement("span");
      email.textContent = account.account_email;

      const status = document.createElement("span");
      status.className = "google-account-status";
      status.textContent = "Connected";

      const actions = document.createElement("details");
      actions.className = "account-actions";

      const menuButton = document.createElement("summary");
      menuButton.textContent = "⋯";
      menuButton.setAttribute("aria-label", "Account actions");

      const menu = document.createElement("div");
      menu.className = "account-actions-menu";

      const testButton = document.createElement("button");
      testButton.textContent = "Test Connection";

      testButton.addEventListener("click", async () => {
        testButton.disabled = true;
        testButton.textContent = "Testing...";

        try {
          const response = await workerRequest({
            action: "googleTestAccess",
            email: account.account_email
          });

          const result = await response.json();

          if (!response.ok) {
            throw new Error(result.error || "Token refresh failed");
          }

          alert("Connection verified: " + account.account_email);
          testButton.textContent = "Verified";
        } catch (error) {
          alert("Connection test failed: " + error.message);
          testButton.textContent = "Retry";
        } finally {
          testButton.disabled = false;
          actions.open = false;
        }
      });

      const disconnectButton = document.createElement("button");
      disconnectButton.textContent = "Disconnect";
      disconnectButton.className = "disconnect-action";

      disconnectButton.addEventListener("click", async () => {
        if (!confirm("Disconnect " + account.account_email + " from NEXUS?")) {
          return;
        }

        disconnectButton.disabled = true;
        disconnectButton.textContent = "Disconnecting...";

        try {
          const response = await workerRequest({
            action: "googleDisconnect",
            email: account.account_email
          });

          const result = await response.json();

          if (!response.ok || !result.success) {
            throw new Error(result.error || "Disconnection failed");
          }

          await loadGoogleAccounts();
        } catch (error) {
          alert("Disconnection failed: " + error.message);
          disconnectButton.disabled = false;
          disconnectButton.textContent = "Disconnect";
        }
      });

      menu.append(testButton, disconnectButton);
      actions.append(menuButton, menu);

      row.append(email, status, actions);
      container.appendChild(row);
    });

  } catch (error) {
    container.innerHTML = "";

    const errorElement = document.createElement("div");
    errorElement.className = "google-account-error";
    errorElement.textContent = "Unable to load accounts: " + error.message;

    container.appendChild(errorElement);
  }
}
  
/* FILES WORKSPACE — GOOGLE ACCOUNT OPTIONS */

async function loadDriveAccountOptions() {
  const select = document.getElementById("driveAccountSelect");
  const previousValue = select.value;

  select.innerHTML =
    '<option value="">Select Google account</option>';

  try {
    const response = await workerRequest({
      action: "googleAccounts"
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to load accounts.");
    }

    if (!Array.isArray(data.accounts)) {
      throw new Error("Invalid account response.");
    }

    data.accounts.forEach(account => {
      const option = document.createElement("option");
      option.value = account.account_email;
      option.textContent = account.account_email;
      select.appendChild(option);
    });

    if (data.accounts.some(
      account => account.account_email === previousValue
    )) {
      select.value = previousValue;
    } else if (data.accounts.length > 0) {
      select.value = data.accounts[0].account_email;
    }

  } catch (error) {
    console.error("Drive account loading failed:", error);
    select.innerHTML =
      '<option value="">Unable to load accounts</option>';
  }
}
  
/* GOOGLE DRIVE — FILE SELECTION */

const selectedDriveFiles = new Map();

/* GOOGLE DRIVE — FOLDER NAVIGATION */

let driveFolderStack = [
  { id: null, name: "My Files" }
];

function renderDriveBreadcrumbs() {
  const container = document.getElementById("driveBreadcrumbs");
  const backButton = document.getElementById("driveBackButton");

  container.innerHTML = "";

  driveFolderStack.forEach((folder, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = folder.name;
    button.dataset.folderIndex = index;
    button.setAttribute(
      "aria-current",
      index === driveFolderStack.length - 1 ? "location" : "false"
    );

    container.appendChild(button);
  });

  backButton.disabled = driveFolderStack.length <= 1;
}

async function navigateDriveToFolder(index) {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= driveFolderStack.length
  ) return;

  driveFolderStack = driveFolderStack.slice(0, index + 1);

  renderDriveBreadcrumbs();
  await loadDriveFiles();
}

async function openDriveFolder(folder) {
  if (!folder?.id) return;

  driveFolderStack.push({
    id: folder.id,
    name: folder.name || "Unnamed folder"
  });

  renderDriveBreadcrumbs();
  await loadDriveFiles();
}

let driveThumbnailObjectUrls = [];

let driveThumbnailObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;

        driveThumbnailObserver.unobserve(img);
        loadDriveThumbnail(img);
      }
    });
  },
  {
    rootMargin: "150px"
  }
);

async function loadDriveThumbnail(img) {
  const fileId = img.dataset.fileId;
  const email = img.dataset.email;

  const sources = [
    {
      action: "googleDriveThumbnail",
      email,
      fileId
    },
    {
      action: "googleDriveFileContent",
      email,
      fileId
    }
  ];

  for (const request of sources) {
    let objectUrl = null;

    try {
      const response = await workerRequest(request);

      if (!response.ok) {
        throw new Error("Image retrieval failed.");
      }

      const blob = await response.blob();

      if (!blob.type.startsWith("image/")) {
        throw new Error("Invalid image format.");
      }

      objectUrl = URL.createObjectURL(blob);

      img.hidden = false;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = objectUrl;
      });

      driveThumbnailObjectUrls.push(objectUrl);

      const fallback = img.previousElementSibling;
      if (fallback) fallback.hidden = true;

      return;

    } catch (error) {
      img.hidden = true;
      img.removeAttribute("src");

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    }
  }

  img.remove();
}

function updateDriveSelectionUI() {
  const bar = document.getElementById("driveSelectionBar");
  const count = document.getElementById("driveSelectionCount");

  const total = selectedDriveFiles.size;

  bar.hidden = total === 0;
  count.textContent = total +
    (total === 1 ? " file selected" : " files selected");
}

function clearDriveSelection() {
  selectedDriveFiles.clear();

  document.querySelectorAll(".drive-file-row")
    .forEach(row => {
      row.classList.remove("is-selected");
      row.setAttribute("aria-pressed", "false");

      const button = row.querySelector(".drive-file-select");

      if (button) {
        button.setAttribute("aria-pressed", "false");
        button.setAttribute("aria-label", "Select file");
        button.textContent = "";
      }

      const actions = row.querySelectorAll(".drive-file-menu button");

      if (actions[1]) {
        actions[1].textContent = "Select";
      }
    });

  updateDriveSelectionUI();
}
  
function toggleDriveFileSelection(file, row) {
  if (!file.id) return;

  if (selectedDriveFiles.has(file.id)) {
    selectedDriveFiles.delete(file.id);
    row.classList.remove("is-selected");
    row.setAttribute("aria-pressed", "false");
  } else {
    selectedDriveFiles.set(file.id, file);
    row.classList.add("is-selected");
    row.setAttribute("aria-pressed", "true");
  }

  updateDriveSelectionUI();
}
  
async function renderPdfPreview(blob, content) {
  const pdfjsLib = await import(
    "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs"
  );

  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs";

  const pdfData = await blob.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({
    data: pdfData
  }).promise;

  content.innerHTML = "";

  const viewer = document.createElement("div");
  viewer.className = "pdf-preview";

  const toolbar = document.createElement("div");
  toolbar.className = "pdf-toolbar";

  const previous = document.createElement("button");
  previous.textContent = "Previous";

  const pageInfo = document.createElement("span");

  const next = document.createElement("button");
  next.textContent = "Next";

  const zoomOut = document.createElement("button");
  zoomOut.textContent = "−";

  const zoomIn = document.createElement("button");
  zoomIn.textContent = "+";

  const fitWidth = document.createElement("button");
  fitWidth.textContent = "Fit width";

  toolbar.append(
    previous,
    pageInfo,
    next,
    zoomOut,
    zoomIn,
    fitWidth
  );

  const pages = document.createElement("div");
  pages.className = "pdf-pages";

  viewer.append(toolbar, pages);
  content.appendChild(viewer);

  let currentPage = 1;
  let zoom = 1;
  let fitMode = true;

  async function renderPage() {
    pages.innerHTML = "";

    pageInfo.textContent =
      `Page ${currentPage} of ${pdf.numPages}`;

    previous.disabled = currentPage <= 1;
    next.disabled = currentPage >= pdf.numPages;

    const page = await pdf.getPage(currentPage);

    const baseViewport = page.getViewport({ scale: 1 });

    const availableWidth = Math.max(
      200,
      pages.clientWidth - 20
    );

    const fitScale = availableWidth / baseViewport.width;

    const scale = fitMode ? fitScale : fitScale * zoom;

    const viewport = page.getViewport({ scale });

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    const outputScale = window.devicePixelRatio || 1;

    canvas.width = Math.floor(
      viewport.width * outputScale
    );

    canvas.height = Math.floor(
      viewport.height * outputScale
    );

    canvas.style.width = `${viewport.width}px`;
    canvas.style.height = `${viewport.height}px`;

    await page.render({
      canvasContext: context,
      viewport: viewport,
      transform: outputScale !== 1
        ? [outputScale, 0, 0, outputScale, 0, 0]
        : null
    }).promise;

    pages.appendChild(canvas);
  }

  previous.addEventListener("click", async () => {
    if (currentPage > 1) {
      currentPage--;
      await renderPage();
    }
  });

  next.addEventListener("click", async () => {
    if (currentPage < pdf.numPages) {
      currentPage++;
      await renderPage();
    }
  });

  zoomIn.addEventListener("click", async () => {
    fitMode = false;
    zoom = Math.min(zoom + 0.2, 3);
    await renderPage();
  });

  zoomOut.addEventListener("click", async () => {
    fitMode = false;
    zoom = Math.max(zoom - 0.2, 0.4);
    await renderPage();
  });

  fitWidth.addEventListener("click", async () => {
    fitMode = true;
    zoom = 1;
    await renderPage();
  });

  await renderPage();
}

let activeDrivePreviewUrl = null;
let driveLongPressTriggered = false;
let driveLongPressTimer = null;
  
async function openDriveFilePreview(file, email) {
  if (file.mimeType === "application/vnd.google-apps.folder") {
    alert("Folder navigation will be implemented in the next Files development stage.");
    return;
  }

  const overlay = document.getElementById("drivePreviewOverlay");
  const title = document.getElementById("drivePreviewTitle");
  const type = document.getElementById("drivePreviewType");
  const content = document.getElementById("drivePreviewContent");
  const external = document.getElementById("drivePreviewExternal");

  if (activeDrivePreviewUrl) {
    URL.revokeObjectURL(activeDrivePreviewUrl);
    activeDrivePreviewUrl = null;
  }

  title.textContent = file.name || "Unnamed file";
  type.textContent = file.mimeType || "Unknown file type";
  content.textContent = "Loading preview...";
  external.hidden = !file.webViewLink;

  if (file.webViewLink) {
    external.href = file.webViewLink;
  }

  overlay.hidden = false;

  try {
    const response = await workerRequest({
      action: "googleDriveFileContent",
      email: email,
      fileId: file.id
    });

    const blob = await response.blob();
    const contentType = response.headers.get("Content-Type") || file.mimeType;

    activeDrivePreviewUrl = URL.createObjectURL(blob);
    content.innerHTML = "";

    if (contentType === "application/pdf") {
  await renderPdfPreview(blob, content);
      
    } else if (contentType.startsWith("image/")) {
      const image = document.createElement("img");
      image.src = activeDrivePreviewUrl;
      image.alt = file.name || "Image preview";
      content.appendChild(image);

    } else if (contentType.startsWith("video/")) {
      const video = document.createElement("video");
      video.src = activeDrivePreviewUrl;
      video.controls = true;
      content.appendChild(video);

    } else if (contentType.startsWith("audio/")) {
      const audio = document.createElement("audio");
      audio.src = activeDrivePreviewUrl;
      audio.controls = true;
      content.appendChild(audio);

    } else if (
      contentType.startsWith("text/") ||
      contentType === "application/json" ||
      contentType === "application/xml"
    ) {
      const pre = document.createElement("pre");
      pre.textContent = await blob.text();
      content.appendChild(pre);

    } else {
      const message = document.createElement("div");
      message.className = "drive-preview-message";
      message.textContent =
        "Preview is not available for this file format. You can download it or open it in Google Drive.";

      const download = document.createElement("a");
      download.href = activeDrivePreviewUrl;
      download.download = file.name || "download";
      download.textContent = "Download file";
      download.style.display = "block";
      download.style.marginTop = "14px";
      download.style.color = "var(--cyan)";

      message.appendChild(download);
      content.appendChild(message);
    }

  } catch (error) {
    console.error("File preview failed:", error);

    content.textContent = "Unable to preview file: " + error.message;
  }
}

function closeDriveFilePreview() {
  document.getElementById("drivePreviewOverlay").hidden = true;
  document.getElementById("drivePreviewContent").innerHTML = "";

  if (activeDrivePreviewUrl) {
    URL.revokeObjectURL(activeDrivePreviewUrl);
    activeDrivePreviewUrl = null;
  }
}

document.getElementById("closeDrivePreview")
  .addEventListener("click", closeDriveFilePreview);

document.getElementById("drivePreviewOverlay")
  .addEventListener("click", event => {
    if (event.target.id === "drivePreviewOverlay") {
      closeDriveFilePreview();
    }
  });

document.addEventListener("keydown", event => {
  if (
    event.key === "Escape" &&
    !document.getElementById("drivePreviewOverlay").hidden
  ) {
    closeDriveFilePreview();
  }
});
  
/* ==========================================
   FILE DETAILS AND GOOGLE DRIVE TRASH
========================================== */

function formatDriveFileSize(bytes) {
  if (bytes === undefined || bytes === null) return "Unavailable";

  const size = Number(bytes);

  if (!Number.isFinite(size)) return "Unavailable";
  if (size === 0) return "0 bytes";

  const units = ["Bytes", "KB", "MB", "GB", "TB"];
  const index = Math.min(
    Math.floor(Math.log(size) / Math.log(1024)),
    units.length - 1
  );

  return `${(size / Math.pow(1024, index)).toFixed(2)} ${units[index]}`;
}

function showDriveFileDetails(file) {
  const overlay = document.getElementById("driveDetailsOverlay");
  const content = document.getElementById("driveDetailsContent");

  content.innerHTML = "";

  const details = [
    ["Name", file.name || "Unnamed file"],
    ["File type", file.mimeType || "Unknown"],
    ["File size", formatDriveFileSize(file.size)],
    [
      "Last modified",
      file.modifiedTime
        ? new Date(file.modifiedTime).toLocaleString()
        : "Unavailable"
    ],
    ["File ID", file.id || "Unavailable"]
  ];

  details.forEach(([label, value]) => {
    const item = document.createElement("div");
    item.className = "drive-details-item";

    const heading = document.createElement("small");
    heading.textContent = label;

    const text = document.createElement("span");
    text.textContent = value;

    item.append(heading, text);
    content.appendChild(item);
  });

  if (file.webViewLink) {
    const linkItem = document.createElement("div");
    linkItem.className = "drive-details-item";

    const heading = document.createElement("small");
    heading.textContent = "Google Drive";

    const link = document.createElement("a");
    link.href = file.webViewLink;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Open in Google Drive";
    link.style.color = "var(--cyan)";

    linkItem.append(heading, link);
    content.appendChild(linkItem);
  }

  overlay.hidden = false;
}

function closeDriveFileDetails() {
  document.getElementById("driveDetailsOverlay").hidden = true;
}

async function trashDriveFile(file, email) {
  const confirmed = confirm(
    `Move "${file.name || "this file"}" to Google Drive Trash?`
  );

  if (!confirmed) return false;

  const response = await workerRequest({
    action: "googleDriveTrash",
    email: email,
    fileId: file.id
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.error || "Unable to move file to Trash.");
  }

  return true;
}

async function trashSelectedDriveFiles() {
  const email = document.getElementById("driveAccountSelect").value;
  const files = Array.from(selectedDriveFiles.values());

  if (!email || files.length === 0) return;

  const confirmed = confirm(
    `Move ${files.length} selected file(s) to Google Drive Trash?`
  );

  if (!confirmed) return;

  const button = document.getElementById("deleteSelectedDriveFiles");
  button.disabled = true;
  button.textContent = "Deleting...";

  let deleted = 0;
  const failures = [];

  try {
    for (const file of files) {
      try {
        const response = await workerRequest({
          action: "googleDriveTrash",
          email: email,
          fileId: file.id
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.error || "Deletion failed.");
        }

        deleted++;
      } catch (error) {
        failures.push(`${file.name}: ${error.message}`);
      }
    }

    await loadDriveFiles();

    let message = `${deleted} file(s) moved to Google Drive Trash.`;

    if (failures.length) {
      message += `\n\n${failures.length} file(s) could not be deleted:\n`;
      message += failures.join("\n");
    }

    alert(message);

  } finally {
    button.disabled = false;
    button.textContent = "Delete selected";
  }
}

document.getElementById("closeDriveDetails")
  .addEventListener("click", closeDriveFileDetails);

document.getElementById("driveDetailsOverlay")
  .addEventListener("click", event => {
    if (event.target.id === "driveDetailsOverlay") {
      closeDriveFileDetails();
    }
  });

document.getElementById("deleteSelectedDriveFiles")
  .addEventListener("click", trashSelectedDriveFiles);

function applyDriveFileView() {
  const list = document.getElementById("driveFileList");
  const search = document.getElementById("driveFileSearch");
  const sort = document.getElementById("driveFileSort");

  const query = search.value.trim().toLowerCase();
  const mode = sort.value;

  const rows = Array.from(
    list.querySelectorAll(".drive-file-row")
  );

  const filtered = rows.filter(row => {
    const name = row.dataset.name || "";
    const type = row.dataset.type || "";
    const extension = row.dataset.extension || "";

    return (
      !query ||
      name.includes(query) ||
      type.includes(query) ||
      extension.includes(query)
    );
  });

  filtered.sort((a, b) => {
    const nameA = a.dataset.name || "";
    const nameB = b.dataset.name || "";
    const typeA = a.dataset.extension || a.dataset.type || "";
    const typeB = b.dataset.extension || b.dataset.type || "";
    const sizeA = Number(a.dataset.size) || 0;
    const sizeB = Number(b.dataset.size) || 0;
    const dateA = Date.parse(a.dataset.modified || "") || 0;
    const dateB = Date.parse(b.dataset.modified || "") || 0;

    switch (mode) {
      case "modified-asc":
        return dateA - dateB;
      case "modified-desc":
        return dateB - dateA;
      case "name-asc":
        return nameA.localeCompare(nameB);
      case "name-desc":
        return nameB.localeCompare(nameA);
      case "size-asc":
        return sizeA - sizeB;
      case "size-desc":
        return sizeB - sizeA;
      case "type-asc":
        return typeA.localeCompare(typeB);
      default:
        return 0;
    }
  });

  rows.forEach(row => {
    row.style.display = "none";
  });

  filtered.forEach(row => {
    row.style.display = "";
    list.appendChild(row);
  });

  let message = document.getElementById("driveNoSearchResults");

  if (!message) {
    message = document.createElement("p");
    message.id = "driveNoSearchResults";
    message.textContent = "No matching files found.";
    list.appendChild(message);
  }

  message.hidden = filtered.length > 0;
}
  
async function loadDriveFiles() {
  const select = document.getElementById("driveAccountSelect");
  const list = document.getElementById("driveFileList");
  const email = select.value;

  clearDriveSelection();
driveThumbnailObjectUrls.forEach(url => URL.revokeObjectURL(url));
driveThumbnailObjectUrls = [];
  
  if (!email) {
    list.textContent = "Select a Google account first.";
    return;
  }

  list.textContent = "Loading Google Drive files...";

  try {
   const currentFolder =
     driveFolderStack[driveFolderStack.length - 1];

   const response = await workerRequest({
     action: "googleDriveList",
     email: email,
     folderId: currentFolder.id || "root"
  });
    
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Drive listing failed.");
    }

    list.innerHTML = "";

    if (!Array.isArray(data.files) || data.files.length === 0) {
      list.textContent = "No accessible files found in this account.";
      return;
    }

    data.files.forEach(file => {
  const row = document.createElement("div");
  row.className = "drive-file-row";
  row.setAttribute("role", "group");
  row.setAttribute("tabindex", "0");

const fileName = file.name || "Unnamed file";
const extension = fileName.includes(".")
  ? fileName.split(".").pop().toLowerCase()
  : "";
      
const mimeType = (file.mimeType || "").toLowerCase();

let fileCategory = "generic";
let fileSymbol = "▤";

if (mimeType === "application/vnd.google-apps.folder") {
  fileCategory = "folder";
  fileSymbol = "📁";
} else if (mimeType === "application/pdf" || extension === "pdf") {
  fileCategory = "pdf";
  fileSymbol = "PDF";
} else if (mimeType.startsWith("image/")) {
  fileCategory = "image";
  fileSymbol = "▧";
} else if (
  mimeType.includes("spreadsheet") ||
  ["xls", "xlsx", "csv", "ods"].includes(extension)
) {
  fileCategory = "spreadsheet";
  fileSymbol = "▦";
} else if (
  mimeType.includes("presentation") ||
  ["ppt", "pptx", "odp"].includes(extension)
) {
  fileCategory = "presentation";
  fileSymbol = "▤";
} else if (
  mimeType.includes("document") ||
  ["doc", "docx", "txt", "rtf"].includes(extension)
) {
  fileCategory = "document";
  fileSymbol = "▤";
}

const fileIcon = document.createElement("div");
fileIcon.className = "drive-file-icon " + fileCategory;

const fallbackIcon = document.createElement("span");
fallbackIcon.textContent = fileSymbol;
fileIcon.appendChild(fallbackIcon);
fileIcon.setAttribute("aria-hidden", "true");

if (
  fileCategory === "image" &&
  file.id
) {
  const thumbnail = document.createElement("img");

  thumbnail.className = "drive-file-thumbnail";
  thumbnail.alt = "";
  thumbnail.hidden = true;
  thumbnail.dataset.fileId = file.id;
  thumbnail.dataset.email = email;

  fileIcon.appendChild(thumbnail);
  driveThumbnailObserver.observe(thumbnail);
}
      
row.dataset.name = fileName.toLowerCase();
row.dataset.type = (file.mimeType || "").toLowerCase();
row.dataset.extension = extension;
row.dataset.size = file.size || "0";
row.dataset.modified = file.modifiedTime || "";
      
  // Circular selection button
  const selectButton = document.createElement("button");
  selectButton.type = "button";
  selectButton.className = "drive-file-select";
  selectButton.setAttribute("aria-label", "Select file");
  selectButton.setAttribute("aria-pressed", "false");

  // File information
  const info = document.createElement("div");
  info.className = "drive-file-info";

  const name = document.createElement("span");
  name.textContent = file.name || "Unnamed file";

  const type = document.createElement("small");
  type.textContent = file.mimeType || "Unknown file type";

  info.append(name, type);

  // Three-dot menu
  const menuWrap = document.createElement("div");
  menuWrap.className = "drive-file-menu-wrap";

  const menuButton = document.createElement("button");
  menuButton.type = "button";
  menuButton.className = "drive-file-menu-button";
  menuButton.textContent = "⋯";
  menuButton.setAttribute("aria-label", "File actions");
  menuButton.setAttribute("aria-expanded", "false");

  const menu = document.createElement("div");
  menu.className = "drive-file-menu";
  
const isFolder =
  file.mimeType === "application/vnd.google-apps.folder";

const previewAction = document.createElement("button");
previewAction.type = "button";
previewAction.textContent = isFolder ? "Open folder" : "Preview";

const detailsAction = document.createElement("button");
detailsAction.type = "button";
detailsAction.textContent = isFolder ? "Folder details" : "File details";
      
const selectAction = document.createElement("button");
selectAction.type = "button";
selectAction.textContent = "Select";

const deleteAction = document.createElement("button");
deleteAction.type = "button";
deleteAction.textContent = "Move to Trash";
deleteAction.className = "danger";

  const openAction = document.createElement("a");
  openAction.textContent = "Open in Google Drive";
  openAction.href = file.webViewLink || "#";
  openAction.target = "_blank";
  openAction.rel = "noopener";
  openAction.hidden = !file.webViewLink;

  function closeFileMenu() {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }

  function syncSelectionControls() {
    const selected = selectedDriveFiles.has(file.id);

    selectButton.setAttribute("aria-pressed", String(selected));
    selectButton.setAttribute(
      "aria-label",
      selected ? "Deselect file" : "Select file"
    );

    selectButton.textContent = selected ? "✓" : "";
    selectAction.textContent = selected ? "Deselect" : "Select";
  }

  function toggleThisFileSelection() {
    toggleDriveFileSelection(file, row);
    syncSelectionControls();
  }

  // Circular button
  selectButton.addEventListener("click", event => {
    event.stopPropagation();
    toggleThisFileSelection();
  });

  // Three-dot menu toggle
  menuButton.addEventListener("click", event => {
    event.stopPropagation();

    const willOpen = !menu.classList.contains("open");

    document.querySelectorAll(".drive-file-menu.open")
      .forEach(openMenu => {
        openMenu.classList.remove("open");

        const owner = openMenu.parentElement
          ?.querySelector(".drive-file-menu-button");

        if (owner) {
          owner.setAttribute("aria-expanded", "false");
        }
      });

    menu.classList.toggle("open", willOpen);
    menuButton.setAttribute("aria-expanded", String(willOpen));
  });

  // Preview action
      
  previewAction.addEventListener("click", event => {
  event.stopPropagation();
  closeFileMenu();

  if (isFolder) {
    openDriveFolder(file);
  } else {
    openDriveFilePreview(file, email);
  }
});
      
  // Select / deselect action
  selectAction.addEventListener("click", event => {
    event.stopPropagation();
    toggleThisFileSelection();
  });

// File details action
detailsAction.addEventListener("click", event => {
  event.stopPropagation();
  closeFileMenu();
  showDriveFileDetails(file);
});

// Individual file deletion
deleteAction.addEventListener("click", async event => {
  event.stopPropagation();
  closeFileMenu();

  try {
    const deleted = await trashDriveFile(file, email);

    if (deleted) {
      selectedDriveFiles.delete(file.id);
      row.remove();
      updateDriveSelectionUI();

      if (!document.querySelector(".drive-file-row")) {
        document.getElementById("driveFileList").textContent =
          "No accessible files found in this account.";
      }
    }
  } catch (error) {
    alert("Unable to delete file: " + error.message);
  }
});
      
  // Open in Google Drive
  openAction.addEventListener("click", event => {
    event.stopPropagation();
    closeFileMenu();
  });

  menu.append(
  previewAction,
  detailsAction,
  selectAction,
  deleteAction,
  openAction
);
      
  menuWrap.append(menuButton, menu);

row.append(selectButton, fileIcon, info, menuWrap);

 // Normal tap opens folder or file preview
row.addEventListener("click", () => {
  if (driveLongPressTriggered) {
    driveLongPressTriggered = false;
    return;
  }

  if (file.mimeType === "application/vnd.google-apps.folder") {
    openDriveFolder(file);
  } else {
    openDriveFilePreview(file, email);
  }
});
      
  // Touch long-press selects file
  row.addEventListener("pointerdown", event => {
    if (
      event.pointerType !== "touch" ||
      event.target.closest("button, a")
    ) return;

    driveLongPressTriggered = false;

    driveLongPressTimer = setTimeout(() => {
      driveLongPressTriggered = true;
      toggleThisFileSelection();
    }, 550);
  });

  row.addEventListener("pointerup", () => {
    clearTimeout(driveLongPressTimer);
  });

  row.addEventListener("pointercancel", () => {
    clearTimeout(driveLongPressTimer);
  });

  row.addEventListener("pointerleave", () => {
    clearTimeout(driveLongPressTimer);
  });

  // Right-click selection
  row.addEventListener("contextmenu", event => {
    if (event.target.closest("button, a")) return;

    event.preventDefault();
    toggleThisFileSelection();
  });

  // Keyboard controls
  row.addEventListener("keydown", event => {
    if (event.target !== row) return;

    if (event.key === "Enter") {
  event.preventDefault();

  if (file.mimeType === "application/vnd.google-apps.folder") {
    openDriveFolder(file);
  } else {
    openDriveFilePreview(file, email);
  }
}
    if (event.key === " ") {
      event.preventDefault();
      toggleThisFileSelection();
    }
  });

  list.appendChild(row);
  syncSelectionControls();
});

  applyDriveFileView();
    
  } catch (error) {
    console.error("Google Drive listing failed:", error);
    list.textContent = "Unable to load files: " + error.message;
  }
}

document.getElementById("clearDriveSelection")
  .addEventListener("click", clearDriveSelection);

  document.getElementById("driveFileSearch")
  .addEventListener("input", applyDriveFileView);

document.getElementById("driveFileSort")
  .addEventListener("change", applyDriveFileView);
  
