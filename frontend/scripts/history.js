let conversations = [];

try {
  conversations = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  if (!Array.isArray(conversations)) conversations = [];
} catch (error) {
  conversations = [];
}

let expiredMessagesRemoved = false;
const currentTime = Date.now();

conversations.forEach(conversation => {
  if (!Array.isArray(conversation.messages)) return;

  const originalCount = conversation.messages.length;

  conversation.messages = conversation.messages.filter(message =>
    !Number.isFinite(message.expiresAt) ||
    message.expiresAt > currentTime
  );

  if (conversation.messages.length !== originalCount) {
    expiredMessagesRemoved = true;
  }
});

if (expiredMessagesRemoved) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
}
  
let currentConversationId = null;
let busy = false;

function saveConversations() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  } catch (error) {
    alert("Conversation storage is full. Consider deleting older conversations.");
  }
}

function createConversation() {
  const conversation = {
    id: "nexus-" + crypto.randomUUID(),
    title: "New conversation",
    messages: [],
    updatedAt: Date.now()
  };

  conversations.unshift(conversation);
  currentConversationId = conversation.id;

  saveConversations();
  renderHistory();

  return conversation;
}

function getCurrentConversation() {
  return conversations.find(c => c.id === currentConversationId);
}

function updateConversationTitle(conversation) {
  if (conversation.messages.length === 1) {
    const firstMessage = conversation.messages[0].text;

    conversation.title =
      firstMessage.length > 35
        ? firstMessage.slice(0, 35) + "…"
        : firstMessage;
  }

  conversation.updatedAt = Date.now();
}

function saveMessage(role, text, attachments = [], expiresAt = null) {
  const conversation = getCurrentConversation();
  if (!conversation) return;

  const savedMessage = {
    role,
    text,
    attachments,
    timestamp: Date.now()
  };

  if (expiresAt) {
    savedMessage.expiresAt = expiresAt;
  }

  conversation.messages.push(savedMessage);

  updateConversationTitle(conversation);
  saveConversations();
  renderHistory();
}  

function renderHistory(searchTerm = "") {
  const pinnedList = document.getElementById("pinnedHistoryList");
  const recentList = document.getElementById("historyList");

  pinnedList.replaceChildren();
  recentList.replaceChildren();

  const query = searchTerm.trim().toLowerCase();

const sorted = [...conversations]
  .filter(conversation => {
    if (!query) return true;

    const titleMatch = (conversation.title || "")
      .toLowerCase().includes(query);

    const messageMatch = (conversation.messages || [])
      .some(message =>
        (message.text || "").toLowerCase().includes(query)
      );

    return titleMatch || messageMatch;
  })
  .sort((a, b) => b.updatedAt - a.updatedAt);
  const pinned = sorted.filter(c => c.pinned);
  const recent = sorted.filter(c => !c.pinned);

  function renderGroup(items, container, emptyMessage) {
    if (!items.length) {
      const empty = document.createElement("div");
      empty.className = "history-empty";
      empty.textContent = emptyMessage;
      container.appendChild(empty);
      return;
    }

    items.forEach(conversation => {
      const row = document.createElement("div");

      row.className = "history-item" +
        (conversation.id === currentConversationId ? " active" : "");

      const title = document.createElement("button");
      title.type = "button";
      title.className = "history-title";
      title.textContent = conversation.title;
      title.title = conversation.title;

      title.addEventListener("click", () => {
        openConversation(conversation.id);
      });

      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "history-action" + (conversation.pinned ? " is-pinned" : "");
      pin.textContent = conversation.pinned ? "★" : "☆";
      pin.setAttribute("aria-label", conversation.pinned ? "Unpin conversation" : "Pin conversation");
      pin.title = conversation.pinned
        ? "Unpin conversation"
        : "Pin conversation";

      pin.addEventListener("click", e => {
        e.stopPropagation();

        conversation.pinned = !conversation.pinned;

        saveConversations();
        renderHistory(document.getElementById("historySearchInput")?.value || "");
      });

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "delete-chat";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Delete conversation");
      remove.title = "Delete conversation";

      remove.addEventListener("click", async e => {
        e.stopPropagation();

        if (!confirm("Delete this conversation?")) return;

        conversations = conversations.filter(
          c => c.id !== conversation.id
        );

        if (currentConversationId === conversation.id) {
          currentConversationId = null;
          chat.innerHTML = "";
          welcome.style.display = "flex";
        }

        saveConversations();
        renderHistory(document.getElementById("historySearchInput")?.value || "");

        try {
          await workerRequest({
            action: "delete",
            conversationId: conversation.id
          });
        } catch (error) {
          console.error("Cloud deletion failed:", error.message);
        }
      });

      row.append(title, pin, remove);
      container.appendChild(row);
    });
  }

  renderGroup(pinned, pinnedList, "No pinned conversations.");
  renderGroup(recent, recentList, "No recent conversations.");

  const chatCountEl = document.getElementById("securityChatCount");
  if (chatCountEl) chatCountEl.textContent = String(conversations.length);
}

document.getElementById("searchHistoryButton")
  .addEventListener("click", () => {
    const panel = document.getElementById("historySearchPanel");
    const input = document.getElementById("historySearchInput");

    panel.hidden = !panel.hidden;

    if (panel.hidden) {
      input.value = "";
      renderHistory();
    } else {
      input.focus();
    }
  });

document.getElementById("historySearchInput")
  .addEventListener("input", event => {
    renderHistory(event.target.value);
  });
  
function openConversation(id) {
  closeFilesWindow();
  if (typeof closeHistoryDrawer === "function") closeHistoryDrawer();
  const conversation = conversations.find(c => c.id === id);
  if (!conversation) return;

  currentConversationId = id;
  chat.innerHTML = "";
  welcome.style.display = "none";

  const currentTime = Date.now();

  conversation.messages = conversation.messages.filter(message =>
    !Number.isFinite(message.expiresAt) ||
    message.expiresAt > currentTime
  );

  saveConversations();

  conversation.messages.forEach(message => {
    addMessage(
      message.text,
      message.role,
      false,
      message.attachments || []
    );
  });  
  
  renderHistory(document.getElementById("historySearchInput")?.value || "");
  requestAnimationFrame(scrollChatToBottom);
}

function newConversation() {
  if (!filesWindowOverlay.hidden || !filesRestoreButton.hidden) {
    closeFilesWindow();
  }
  if (typeof closeHistoryDrawer === "function") closeHistoryDrawer();
  if (busy) return;

  currentConversationId = null;
  chat.innerHTML = "";
  welcome.style.display = "flex";

  selectedAttachments = [];
  uploadedAttachmentCache.clear();
  renderAttachments();
  renderHistory(document.getElementById("historySearchInput")?.value || "");

  coreStimulus(.3);
  messageInput.focus();
}
  
/* ==========================================
   CHAT DISPLAY
========================================== */

