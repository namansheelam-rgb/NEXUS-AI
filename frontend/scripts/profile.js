/* ==========================================
   DOM REFERENCES
========================================== */

const photoInput = document.getElementById("photoInput");
const profileModal = document.getElementById("profileModal");

const messageInput = document.getElementById("message");
const sendButton = document.getElementById("send");
const chat = document.getElementById("chat");
const welcome = document.getElementById("welcome");

  const filesWorkspace =
  document.getElementById("filesWorkspace");
  
const filesWindowOverlay =
  document.getElementById("filesWindowOverlay");

const filesWindow =
  document.getElementById("filesWindow");

// Move the floating window outside the clipped chat layout.
document.body.appendChild(filesWindowOverlay);

const filesButton =
  document.getElementById("filesButton");

const inputArea =
  document.querySelector(".input-area");

const attachButton = document.getElementById("attachButton");
const attachMenu = document.getElementById("attachMenu");

const fileInput = document.getElementById("fileInput");
const imageInput = document.getElementById("imageInput");
const cameraInput = document.getElementById("cameraInput");

const attachmentPreviews =
  document.getElementById("attachmentPreviews");


/* ==========================================
   PROFILE SETTINGS
========================================== */

let profilePhoto = localStorage.getItem("nexusProfilePhoto") || "";

function renderProfile() {
  const sidebar = document.getElementById("sidebarAvatar");
  const preview = document.getElementById("profilePreview");
  const mobile = document.getElementById("mobileProfileButton");

  [sidebar, preview].forEach(el => {
    el.innerHTML = "";

    if (profilePhoto) {
      const img = document.createElement("img");
      img.src = profilePhoto;
      img.alt = "Profile photo";
      el.appendChild(img);
    } else {
      el.textContent = "S";
    }
  });

  mobile.innerHTML = "";

  if (profilePhoto) {
    const img = document.createElement("img");
    img.src = profilePhoto;
    mobile.appendChild(img);
  } else {
    mobile.textContent = "S";
  }
}

