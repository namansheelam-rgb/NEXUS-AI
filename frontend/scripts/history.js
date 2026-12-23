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

// ==========================================
// CLOUD CONVERSATION HISTORY SYNC
// ==========================================

let historySyncPromise = null;
let historySyncComplete = false;

function messagesMatch(local, cloud) {
  return local &&
    cloud &&
    local.role === cloud.role &&
    String(local.text || "") === String(cloud.content || "");
}

async function syncConversationHistory() {
  if (historySyncComplete) return;
  if (historySyncPromise) return historySyncPromise;

  historySyncPromise = (async () => {
    const listResponse = await workerRequest({ action: "list" });
    const listData = await listResponse.json();
    const cloudList = listData.conversations || [];
    const cloudIds = new Set(cloudList.map(item => item.id));
    const imports = [];

    // Reconcile existing local conversations against D1.
    for (const local of conversations) {
      let cloudMessages = [];

      if (cloudIds.has(local.id)) {
        const response = await workerRequest({
          action: "get",
          conversationId: local.id
        });

        const data = await response.json();
        cloudMessages = data.messages || [];
      }

      let cursor = 0;
      const missing = [];

      (local.messages || []).forEach((message, index) => {
        let match = -1;

        for (let i = cursor; i < cloudMessages.length; i++) {
          if (messagesMatch(message, cloudMessages[i])) {
            match = i;
            break;
          }
        }

        if (match >= 0) {
          cursor = match + 1;
        } else {
          missing.push({
            id: `legacy-${index}-${local.id.slice(0, 70)}`,
            role: message.role,
            text: message.text || "",
            timestamp: message.timestamp || Date.now()
          });
        }
      });

      if (!cloudIds.has(local.id) || missing.length) {
        imports.push({
          id: local.id,
          title: local.title || "Imported conversation",
          createdAt: local.createdAt || local.updatedAt || Date.now(),
          updatedAt: local.updatedAt || Date.now(),
          messages: missing
        });
      }
    }

    // Import in batches supported by the Worker.
    const importItems = [];

    for (const conversation of imports) {
      if (!conversation.messages.length) {
        importItems.push(conversation);
        continue;
      }

      for (let i = 0; i < conversation.messages.length; i += 500) {
        importItems.push({
          ...conversation,
          messages: conversation.messages.slice(i, i + 500)
        });
      }
    }

    for (let i = 0; i < importItems.length; i += 100) {
      const response = await workerRequest({
        action: "import",
        conversations: importItems.slice(i, i + 100)
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error("Cloud history import failed.");
      }
    }

    // Fetch the complete cloud history.
    const refreshed = await workerRequest({ action: "list" });
    const refreshedData = await refreshed.json();
    const cloudConversations = refreshedData.conversations || [];

    const merged = [...conversations];

    for (const summary of cloudConversations) {
      const local = conversations.find(c => c.id === summary.id);

      const response = await workerRequest({
        action: "get",
        conversationId: summary.id
      });

      const data = await response.json();
      const localMessages = [...(local?.messages || [])];

      const messages = (data.messages || []).map(cloudMessage => {
        const index = localMessages.findIndex(message =>
          messagesMatch(message, cloudMessage)
        );

        const match = index >= 0
          ? localMessages.splice(index, 1)[0]
          : null;

        return {
          role: cloudMessage.role,
          text: cloudMessage.content || "",
          attachments: match?.attachments || [],
          timestamp: Date.parse(cloudMessage.created_at) || Date.now()
        };
      });

      const updatedAt = Date.parse(summary.updated_at);

      const conversation = {
        id: summary.id,
        title: local?.title || summary.title || "Conversation",
        messages,
        updatedAt: Number.isFinite(updatedAt)
          ? Math.max(local?.updatedAt || 0, updatedAt)
          : (local?.updatedAt || Date.now()),
        pinned: Boolean(local?.pinned)
      };

      const existing = merged.findIndex(c => c.id === summary.id);

      if (existing >= 0) merged[existing] = conversation;
      else merged.push(conversation);
    }

    conversations = merged.sort((a, b) => b.updatedAt - a.updatedAt);

    saveConversations();
    renderHistory(
      document.getElementById("historySearchInput")?.value || ""
    );

    historySyncComplete = true;
  })();

  try {
    await historySyncPromise;
  } catch (error) {
    console.error("NEXUS cloud history sync failed:", error);
    throw error;
  } finally {
    historySyncPromise = null;
  }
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

