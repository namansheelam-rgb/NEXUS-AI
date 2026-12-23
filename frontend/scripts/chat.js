function scrollChatToBottom() {
  chat.scrollTop = chat.scrollHeight;
}

if (typeof mermaid !== "undefined") {
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    theme: "dark",
    flowchart: {
      htmlLabels: false,
      curve: "basis"
    }
  });
}
  
function renderMarkdown(element, text, renderDiagrams = false) {
  if (
    typeof marked !== "undefined" &&
    typeof DOMPurify !== "undefined"
  ) {
    const html = marked.parse(text || "", {
      breaks: true,
      gfm: true
    });

    const template = document.createElement("template");
    template.innerHTML = html;

    template.content
      .querySelectorAll('pre code.language-mermaid')
      .forEach(code => {
        const diagram = document.createElement("div");
        diagram.className = "mermaid";
        diagram.textContent = code.textContent;

        code.parentElement.replaceWith(diagram);
      });

    element.innerHTML = DOMPurify.sanitize(
      template.innerHTML
    );

    if (renderDiagrams) {
      element.querySelectorAll("pre").forEach(pre => {
        if (pre.parentElement?.classList.contains("code-block-wrap")) return;
        const codeEl = pre.querySelector("code");
        const langMatch = codeEl?.className?.match(/language-([\w-]+)/);
        const lang = langMatch ? langMatch[1] : "code";

        const wrap = document.createElement("div");
        wrap.className = "code-block-wrap";

        const header = document.createElement("div");
        header.className = "code-block-header";

        const label = document.createElement("span");
        label.textContent = lang;

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "code-copy-btn";
        copyBtn.textContent = "Copy";
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(codeEl ? codeEl.textContent : pre.textContent);
            copyBtn.textContent = "Copied";
            setTimeout(() => { copyBtn.textContent = "Copy"; }, 1600);
          } catch (err) {
            copyBtn.textContent = "Failed";
            setTimeout(() => { copyBtn.textContent = "Copy"; }, 1600);
          }
        });

        header.append(label, copyBtn);
        pre.parentNode.insertBefore(wrap, pre);
        wrap.append(header, pre);
      });
    }

    if (
      renderDiagrams &&
      typeof mermaid !== "undefined"
    ) {
      mermaid.run({
        nodes: element.querySelectorAll(".mermaid")
      }).catch(error => {
        console.warn("Mermaid rendering failed:", error);
      });
    }

  } else {
    element.textContent = text || "";
  }
}
  
function addMessage(text, type, save = true, attachments = []) {
  const row = document.createElement("div");

  row.className = "message-row " +
    (type === "user" ? "user-row" : "assistant-row");

  if (type === "assistant") {
    const avatar = document.createElement("div");
    avatar.className = "message-avatar ai-avatar";

    const img = document.createElement("img");
    img.src = "./assets/images/nexus-avatar.gif";
    img.alt = "NEXUS animated avatar";

    avatar.appendChild(img);
    row.appendChild(avatar);
  }
  
  const bubble = document.createElement("div");
  bubble.className = "message " +
    (type === "user" ? "user" : "assistant");

  const body = document.createElement("div");
  body.className = "message-body";

  if (type === "assistant") {
    const header = document.createElement("div");
    header.className = "assistant-header";

    const label = document.createElement("div");
    label.className = "assistant-label";
    label.textContent = "NEXUS";

    const copyMsgBtn = document.createElement("button");
    copyMsgBtn.type = "button";
    copyMsgBtn.className = "message-copy-btn";
    copyMsgBtn.textContent = "Copy";
    copyMsgBtn.setAttribute("aria-label", "Copy response");
    copyMsgBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(body.innerText || "");
        copyMsgBtn.textContent = "Copied";
        copyMsgBtn.classList.add("copied");
        setTimeout(() => {
          copyMsgBtn.textContent = "Copy";
          copyMsgBtn.classList.remove("copied");
        }, 1600);
      } catch (err) {
        copyMsgBtn.textContent = "Error";
        setTimeout(() => { copyMsgBtn.textContent = "Copy"; }, 1600);
      }
    });

    header.append(label, copyMsgBtn);
    bubble.appendChild(header);
  }

  if (type === "assistant") {
    renderMarkdown(body, text, true);
  } else {
    body.textContent = text;
  }

  bubble.appendChild(body);
  
  if (type === "user" && Array.isArray(attachments) && attachments.length) {
    const attachmentContainer = document.createElement("div");
    attachmentContainer.className = "message-attachments";

    attachments.forEach(file => {
      const isImage = (file.mimeType || "").startsWith("image/");

      if (isImage) {
        const image = document.createElement("img");
        image.className = "message-attachment-image";
        image.alt = file.name || "Attached image";
        image.loading = "lazy";

        image.addEventListener("click", () => {
          openDriveFilePreview(file, file.email);
        });

        attachmentContainer.appendChild(image);

        workerRequest({
          action: "googleDriveFileContent",
          email: file.email,
          fileId: file.id
        })
          .then(response => response.blob())
          .then(blob => {
            const imageUrl = URL.createObjectURL(blob);

            image.addEventListener("load", () => {
              URL.revokeObjectURL(imageUrl);
            }, { once: true });

            image.src = imageUrl;
          })
          .catch(error => {
            image.alt = "Unable to load image: " + file.name;
            console.error("Attachment image failed:", error);
          });

      } else {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "message-attachment-card";

const icon = document.createElement("span");
icon.className = "message-attachment-icon";

const mime = (file.mimeType || "").toLowerCase();
const extension = (file.name || "").split(".").pop().toLowerCase();

if (mime === "application/pdf" || extension === "pdf") {
  icon.textContent = "📕";
} else if (
  mime.includes("word") ||
  ["doc", "docx", "odt", "rtf"].includes(extension)
) {
  icon.textContent = "📘";
} else if (
  mime.includes("spreadsheet") ||
  mime.includes("excel") ||
  ["xls", "xlsx", "csv", "ods"].includes(extension)
) {
  icon.textContent = "📗";
} else if (
  mime.includes("presentation") ||
  mime.includes("powerpoint") ||
  ["ppt", "pptx", "odp"].includes(extension)
) {
  icon.textContent = "📙";
} else if (mime.startsWith("video/")) {
  icon.textContent = "🎬";
} else if (mime.startsWith("audio/")) {
  icon.textContent = "🎵";
} else if (
  ["zip", "rar", "7z", "tar", "gz"].includes(extension)
) {
  icon.textContent = "🗜️";
} else if (
  mime.startsWith("text/") ||
  ["txt", "md", "json", "xml", "html", "js", "css"].includes(extension)
) {
  icon.textContent = "📝";
} else {
  icon.textContent = "📎";
}
        const name = document.createElement("span");
        name.className = "message-attachment-name";
        name.textContent = file.name || "Attached document";

        card.append(icon, name);

        card.addEventListener("click", () => {
          openDriveFilePreview(file, file.email);
        });

        attachmentContainer.appendChild(card);
      }
    });

    bubble.appendChild(attachmentContainer);
  }

  if (type === "user") {
    const avatar = document.createElement("div");
    avatar.className = "message-avatar user-avatar";

    if (profilePhoto) {
      const img = document.createElement("img");
      img.src = profilePhoto;
      img.alt = "Your profile";
      avatar.appendChild(img);
    } else {
      avatar.textContent = "S";
    }

    row.append(bubble, avatar);
  } else {
    row.appendChild(bubble);
  }

  chat.appendChild(row);

  if (save) saveMessage(type, text, attachments);

  scrollChatToBottom();
  return body;
}
  
/* ==========================================
   SEND MESSAGE — CLOUD CONNECTED
========================================== */

async function sendMessage() {
  const message = messageInput.value.trim();

  if ((!message && !selectedAttachments.length) || busy) return;

  let destinationEmail = "";

  if (selectedAttachments.length) {
    await loadDriveAccountOptions();

    destinationEmail =
      document.getElementById("driveAccountSelect").value;

    if (!destinationEmail) {
      alert(
        "No Google Drive account is connected. Connect an account before uploading attachments."
      );
      return;
    }

    if (confirmedUploadAccount !== destinationEmail) {
      const confirmed = confirm(
        "Upload your attachments permanently to this Google Drive account?\n\n" +
        destinationEmail +
        "\n\nFiles will be uploaded when you press Send."
      );

      if (!confirmed) return;

      confirmedUploadAccount = destinationEmail;
    }
  }

  if (!currentConversationId) {
    createConversation();
  }

  busy = true;
  sendButton.disabled = true;

  welcome.style.display = "none";
  coreStimulus(.9);

  const responseBody =
    addMessage(
      selectedAttachments.length
        ? "Preparing your attachments..."
        : "One moment, Sir...",
      "assistant",
      false
    );

  responseBody.classList.add("thinking");

  try {
    const attachmentsToUpload = [...selectedAttachments];
    const uploadedFiles = [];

    for (let i = 0; i < attachmentsToUpload.length; i++) {
      const file = attachmentsToUpload[i];

      let cached = uploadedAttachmentCache.get(file);

      if (!cached || cached.account !== destinationEmail) {
        responseBody.textContent =
          `Uploading attachment ${i + 1} of ${attachmentsToUpload.length}: ${file.name}`;

        const uploadedFile = await uploadAttachmentToDrive(
          file,
          destinationEmail
        );

        cached = {
          account: destinationEmail,
          file: uploadedFile
        };

        uploadedAttachmentCache.set(file, cached);
      }

      uploadedFiles.push(cached.file);
      scrollChatToBottom();
    }
    
    let messageForAI = message;
    let temporaryContext = "";
    
    if (uploadedFiles.length) {
      const attachmentDetails = uploadedFiles.map(file =>
        `- ${file.name} | ${file.mimeType} | Drive file ID: ${file.id}` +
        (file.webViewLink ? ` | ${file.webViewLink}` : "")
      ).join("\n");

const readableFiles = uploadedFiles.filter(file => {
  const extension = (file.name || "").split(".").pop().toLowerCase();

  return (
    file.mimeType === "application/pdf" ||
    extension === "pdf" ||
    ["docx", "xlsx", "pptx"].includes(extension)
  );
});

const imageFiles = uploadedFiles.filter(file =>
  ["image/jpeg", "image/png", "image/webp"].includes(
    (file.mimeType || "").toLowerCase()
  )
);

const unreadableFiles = uploadedFiles.filter(file =>
  !readableFiles.includes(file) &&
  !imageFiles.includes(file)
);

const imageAnalysisSections = [];

const extractedSections = [];

const availableTextBudget = Math.min(
  7000,
  9500 - message.length - attachmentDetails.length - 500
);

if (readableFiles.length && availableTextBudget <= 0) {
  throw new Error(
    "Your message and attachment details leave insufficient room for extracted file content."
  );
}

let remainingBudget = availableTextBudget;

for (let i = 0; i < readableFiles.length; i++) {
  const file = readableFiles[i];

  if (remainingBudget <= 0) {
    extractedSections.push(
      `[CONTENT OMITTED: ${file.name}. The available text limit was reached.]`
    );
    continue;
  }

  responseBody.textContent =
    `Reading file ${i + 1} of ${readableFiles.length}: ${file.name}`;

  const extension = (file.name || "").split(".").pop().toLowerCase();

  let extracted;
  let section;

  if (extension === "pdf" || file.mimeType === "application/pdf") {
    extracted = await extractPdfTextFromDrive(
      file,
      destinationEmail,
      remainingBudget
    );

    section =
      `\n--- PDF: ${file.name} ---\n` +
      `Pages: ${extracted.totalPages}\n` +
      `Extracted text:\n${extracted.text}`;

  } else {
    extracted = await extractOfficeTextFromDrive(
      file,
      destinationEmail,
      remainingBudget
    );

    section =
      `\n--- ${extension.toUpperCase()}: ${file.name} ---\n` +
      `Extracted content:\n${extracted.text}`;
  }

  if (extracted.truncated) {
    section += "\n[CONTENT TRUNCATED: Only part of this file was extracted.]";
  }

  section += `\n--- END ${extension.toUpperCase()} ---\n`;

  extractedSections.push(section);
  remainingBudget -= extracted.text.length;
}

for (let i = 0; i < imageFiles.length; i++) {
  const file = imageFiles[i];

  responseBody.textContent =
    `Analysing image ${i + 1} of ${imageFiles.length}: ${file.name}`;

  try {
    const response = await workerRequest({
      action: "googleDriveImageAnalysis",
      email: destinationEmail,
      fileId: file.id,
      prompt: message ||
        "Describe this image, read visible text, identify objects, and explain any diagrams or charts."
    });

    const result = await response.json();

    if (!result.success || !result.analysis) {
      throw new Error(result.error || "Image analysis returned no results.");
    }

    imageAnalysisSections.push(
      `\n--- IMAGE: ${file.name} ---\n` +
      result.analysis.slice(0, 3000) +
      `\n--- END IMAGE ---\n`
    );

  } catch (error) {
    imageAnalysisSections.push(
      `\n[IMAGE ANALYSIS FAILED: ${file.name}: ${error.message}]`
    );
  }
}
      
const unreadableNotice = unreadableFiles.length
  ? "\n[The following attachments were uploaded but are not yet supported for text extraction: " +
    unreadableFiles.map(file => file.name).join(", ") + "]"
  : "";

temporaryContext =
  (imageAnalysisSections.length
    ? "[IMAGE ANALYSIS RESULTS]\n" + imageAnalysisSections.join("\n")
    : "") +
  (extractedSections.length
    ? "\n\n[EXTRACTED FILE CONTENT]\n" + extractedSections.join("\n")
    : "");
      
messageForAI =
  (message ? message + "\n\n" : "") +
  "[ATTACHMENTS UPLOADED TO GOOGLE DRIVE]\n" +
  "Destination account: " + destinationEmail + "\n" +
  attachmentDetails +
   unreadableNotice +
  (imageAnalysisSections.length
    ? "\n\n[IMAGE ANALYSIS RESULTS]\n" + imageAnalysisSections.join("\n")
    : "") +
  (extractedSections.length
    ? "\n\n[EXTRACTED FILE CONTENT]\n" + extractedSections.join("\n")
    : "");
      
      if (messageForAI.length > 10000) {
        throw new Error(
          "The combined message and PDF content exceeds the chat limit. Use a shorter message or fewer documents."
        );
      }

      selectedAttachments = [];
      uploadedAttachmentCache.clear();
      renderAttachments();
    }

addMessage(
  message || "",
  "user",
  true,
  uploadedFiles.map(file => ({
    id: file.id,
    name: file.name,
    mimeType: file.mimeType,
    webViewLink: file.webViewLink || "",
    email: destinationEmail
  }))
);
    chat.appendChild(responseBody.closest(".message-row"));
    
    messageInput.value = "";
    messageInput.style.height = "27px";

    responseBody.textContent = "One moment, Sir...";
    responseBody.classList.add("thinking");

  const response = await workerRequest({
  action: "chat",
  message: message,
  contextMessage: messageForAI,
  temporaryContext: temporaryContext,
  conversationId: currentConversationId
});
    
    if (!response.body) {
      throw new Error("Streaming response unavailable.");
    }

    responseBody.textContent = "";
    responseBody.classList.remove("thinking");

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    
let buffer = "";
let receivedText = "";
let displayedText = "";

const TYPE_SPEED = 160;
const TYPE_INTERVAL = 25;
const TYPE_BATCH_SIZE = Math.max(
  1,
  Math.round(TYPE_SPEED * TYPE_INTERVAL / 1000)
);

const sleep = ms =>
  new Promise(resolve => setTimeout(resolve, ms));

async function revealText() {
  while (displayedText.length < receivedText.length) {
    const remaining = receivedText.length - displayedText.length;

    displayedText += receivedText.slice(
      displayedText.length,
      displayedText.length + Math.min(TYPE_BATCH_SIZE, remaining)
    );

    renderMarkdown(responseBody, displayedText);

    coreStimulus(.055);
    scrollChatToBottom();

    await sleep(TYPE_INTERVAL);
  }
}

    while (true) {
      const { value, done } = await reader.read();

      buffer += decoder.decode(
        value || new Uint8Array(),
        { stream: !done }
      );

      const events = buffer.split("\n\n");
      buffer = events.pop() || "";

      for (const event of events) {
        for (const line of event.split("\n")) {
          if (!line.startsWith("data:")) continue;

          const payload = line.slice(5).trim();

          if (!payload || payload === "[DONE]") continue;

          try {
            const data = JSON.parse(payload);

            if (
              data.event_type === "step.delta" &&
              data.delta?.type === "text"
            ) {
              const chunk = data.delta.text || "";
              receivedText += chunk;
            }
          } catch (error) {
            // Ignore malformed stream events.
          }
        }
      }

      if (done) break;
    }

    if (!receivedText) {
      responseBody.textContent =
        "I didn't receive a text response, Sir. Please try again.";
    }
    
await revealText();
renderMarkdown(responseBody, receivedText, true);
    
    saveMessage(
  "assistant",
  receivedText,
  [],
  uploadedFiles.length
    ? Date.now() + 48 * 60 * 60 * 1000
    : null
);
    coreStimulus(.35);

  } catch (error) {
    responseBody.classList.remove("thinking");

    responseBody.textContent =
      "Connection error: " + error.message;

    saveMessage("assistant", responseBody.textContent);
    coreStimulus(.8);

  } finally {
    busy = false;
    sendButton.disabled = false;
    messageInput.focus();
  }
}

