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

messageInput.addEventListener("input", () => {
  messageInput.style.height = "27px";
  messageInput.style.height =
    Math.min(messageInput.scrollHeight, 120) + "px";
});

document.getElementById("newChat")
  .addEventListener("click", newConversation);
  
filesButton.addEventListener("click", async () => {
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
});

