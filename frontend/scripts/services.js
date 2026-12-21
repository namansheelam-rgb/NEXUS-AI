async function uploadAttachmentToDrive(file, email) {
  let token = await getAccessToken();

  async function upload(tokenValue) {
    const formData = new FormData();

    formData.append("action", "googleDriveUpload");
    formData.append("email", email);
    formData.append("file", file, file.name);

    return await fetch(WORKER_URL, {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + tokenValue
      },
      body: formData
    });
  }

  let response = await upload(token);

  if (response.status === 401) {
    localStorage.removeItem(SESSION_KEY);
    token = await loginWithPasskey();
    response = await upload(token);
  }

  const result = await response.json().catch(() => ({}));

  if (!response.ok || !result.success || !result.file?.id) {
    throw new Error(
      result.error || "Unable to upload " + file.name
    );
  }

  return result.file;
}

async function extractPdfTextFromDrive(file, email, maxChars = 7000) {
  const response = await workerRequest({
    action: "googleDriveFileContent",
    email: email,
    fileId: file.id
  });

  const contentType =
    response.headers.get("Content-Type") || "";

  if (!contentType.toLowerCase().includes("application/pdf")) {
    throw new Error("The retrieved file is not a PDF: " + file.name);
  }

  const blob = await response.blob();

  const pdfjsLib = await import(
    "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs"
  );

  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs";

  const pdf = await pdfjsLib.getDocument({
    data: await blob.arrayBuffer()
  }).promise;

  let extractedText = "";
  let truncated = false;

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();

    const pageText = content.items
      .map(item => item.str || "")
      .join(" ")
      .trim();

    if (!pageText) continue;

    const remaining = maxChars - extractedText.length;

    if (remaining <= 0) {
      truncated = true;
      break;
    }

    if (pageText.length > remaining) {
      extractedText += pageText.slice(0, remaining);
      truncated = true;
      break;
    }

    extractedText +=
      (extractedText ? "\n\n" : "") +
      pageText;
  }

  if (!extractedText.trim()) {
    throw new Error(
      "No selectable text found in " + file.name +
      ". It may be a scanned PDF requiring OCR."
    );
  }

  return {
    text: extractedText,
    totalPages: pdf.numPages,
    truncated
  };
}

async function extractOfficeTextFromDrive(file, email, maxChars = 7000) {
  const extension = (file.name || "").split(".").pop().toLowerCase();

  if (!["docx", "xlsx", "pptx"].includes(extension)) {
    throw new Error("Office extraction does not support ." + extension);
  }

  const response = await workerRequest({
    action: "googleDriveFileContent",
    email,
    fileId: file.id
  });

  if (!response.ok) {
    throw new Error("Unable to retrieve " + file.name);
  }

  const buffer = await response.arrayBuffer();
  let extractedText = "";

  if (extension === "xlsx") {
    const XLSX = await import("https://esm.sh/xlsx@0.18.5");

    const workbook = XLSX.read(buffer, {
      type: "array",
      cellDates: true
    });

    for (const sheetName of workbook.SheetNames) {
      const sheet = workbook.Sheets[sheetName];

      const sheetText = XLSX.utils.sheet_to_csv(sheet, {
        blankrows: false
      });

      extractedText +=
        "\n\n--- Worksheet: " + sheetName + " ---\n" +
        sheetText;
      
      if (extractedText.length >= maxChars) break;
    }

  } else {
    const JSZipModule = await import("https://esm.sh/jszip@3.10.1");
    const JSZip = JSZipModule.default || JSZipModule;
    const zip = await JSZip.loadAsync(buffer);

    if (extension === "docx") {
      const documentFile = zip.file("word/document.xml");

      if (!documentFile) {
        throw new Error("The DOCX document structure is missing.");
      }

      const xml = await documentFile.async("text");
      const doc = new DOMParser().parseFromString(xml, "application/xml");

      if (doc.querySelector("parsererror")) {
        throw new Error("Unable to parse the DOCX document.");
      }

      const paragraphs = doc.getElementsByTagNameNS(
        "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
        "p"
      );

      for (const paragraph of paragraphs) {
        const textNodes = paragraph.getElementsByTagNameNS(
          "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
          "t"
        );

        const text = Array.from(textNodes)
          .map(node => node.textContent || "")
          .join("");

        if (text.trim()) extractedText += text + "\n";
        if (extractedText.length >= maxChars) break;
      }

    } else if (extension === "pptx") {
      const slideFiles = Object.keys(zip.files)
        .filter(path => /^ppt\/slides\/slide\d+\.xml$/.test(path))
        .sort((a, b) => {
          const numberA = Number(a.match(/slide(\d+)/)[1]);
          const numberB = Number(b.match(/slide(\d+)/)[1]);
          return numberA - numberB;
        });

      for (let i = 0; i < slideFiles.length; i++) {
        const xml = await zip.file(slideFiles[i]).async("text");
        const doc = new DOMParser().parseFromString(xml, "application/xml");

        if (doc.querySelector("parsererror")) {
          throw new Error("Unable to parse slide " + (i + 1));
        }

        const paragraphs = doc.getElementsByTagNameNS(
          "http://schemas.openxmlformats.org/drawingml/2006/main",
          "p"
        );

        const slideText = Array.from(paragraphs)
          .map(paragraph => {
            const nodes = paragraph.getElementsByTagNameNS(
              "http://schemas.openxmlformats.org/drawingml/2006/main",
              "t"
            );

            return Array.from(nodes)
              .map(node => node.textContent || "")
              .join("");
          })
          .filter(Boolean)
          .join("\n");

        extractedText +=
          "\n\n--- Slide " + (i + 1) + " ---\n" +
          slideText;

        if (extractedText.length >= maxChars) break;
      }
    }
  }

  if (!extractedText.trim()) {
    throw new Error("No readable text found in " + file.name);
  }

  const truncated = extractedText.length > maxChars;

  return {
    text: extractedText.slice(0, maxChars),
    truncated,
    format: extension
  };
}
  
