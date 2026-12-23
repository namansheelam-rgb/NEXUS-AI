import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse
} from "@simplewebauthn/server";

const ALLOWED_ORIGIN = "https://namansheelam-rgb.github.io";
const FRONTEND_URL = "https://namansheelam-rgb.github.io/NEXUS-AI/";
const OWNER_ID = "nexus-owner-v1";
const MAX_MESSAGE_LENGTH = 10000;

const GOOGLE_SCOPES = [
  "openid",
  "email",
  "https://www.googleapis.com/auth/drive"
].join(" ");

const corsHeaders = {
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Vary": "Origin"
};

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json"
    }
  });

function constantTimeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  if (a.length !== b.length) return false;

  let result = 0;

  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }

  return result === 0;
}

function makeId() {
  return crypto.randomUUID();
}

function toIso(value) {
  if (typeof value === "number") {
    return new Date(value).toISOString();
  }

  if (typeof value === "string" && !Number.isNaN(Date.parse(value))) {
    return new Date(value).toISOString();
  }

  return new Date().toISOString();
}

async function hashSessionToken(token) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(token)
  );

  return base64UrlEncode(new Uint8Array(digest));
}

async function authenticate(request, env) {
  const header = request.headers.get("Authorization") || "";
  const supplied = header.startsWith("Bearer ")
    ? header.slice(7)
    : "";

  if (!supplied) return false;

  // Legacy token remains available for recovery.
  if (
    env.NEXUS_ACCESS_TOKEN &&
    constantTimeEqual(supplied, env.NEXUS_ACCESS_TOKEN.trim())
  ) {
    return true;
  }

  if (!env.DB) return false;

  const tokenHash = await hashSessionToken(supplied);
  const now = Math.floor(Date.now() / 1000);
  const expiresAt = now + (30 * 24 * 60 * 60);
  const reauthenticationCutoff = now - (24 * 60 * 60);

  const session = await env.DB.prepare(`
    UPDATE nexus_passkey_sessions
    SET expires_at = ?, last_used_at = ?
    WHERE token_hash = ?
      AND revoked_at IS NULL
      AND expires_at > ?
      AND created_at > ?
    RETURNING id
  `).bind(
    expiresAt,
    now,
    tokenHash,
    now,
    reauthenticationCutoff
  ).first();

  return Boolean(session);
}

/* =========================================================
   NEXUS PASSKEY REGISTRATION
========================================================= */

const WEBAUTHN_RP_ID = "namansheelam-rgb.github.io";
const WEBAUTHN_ORIGIN = "https://namansheelam-rgb.github.io";
const WEBAUTHN_RP_NAME = "NEXUS AI";
const PASSKEY_CHALLENGE_TTL = 5 * 60;

async function storePasskeyChallenge(env, challenge, purpose) {
  const id = makeId();
  const now = Math.floor(Date.now() / 1000);

  await env.DB.prepare(`
    INSERT INTO nexus_passkey_challenges
      (id, challenge, purpose, expires_at, created_at)
    VALUES (?, ?, ?, ?, ?)
  `).bind(
    id,
    challenge,
    purpose,
    now + PASSKEY_CHALLENGE_TTL,
    now
  ).run();

  return id;
}

async function consumePasskeyChallenge(env, id, purpose) {
  const now = Math.floor(Date.now() / 1000);

  return await env.DB.prepare(`
    DELETE FROM nexus_passkey_challenges
    WHERE id = ?
      AND purpose = ?
      AND expires_at > ?
    RETURNING challenge
  `).bind(id, purpose, now).first();
}

async function handlePasskeyRegisterOptions(env) {
  const existing = await env.DB.prepare(`
    SELECT credential_id
    FROM nexus_passkey_credentials
    WHERE user_id = ?
  `).bind(OWNER_ID).all();

  const options = await generateRegistrationOptions({
    rpName: WEBAUTHN_RP_NAME,
    rpID: WEBAUTHN_RP_ID,
    userID: new TextEncoder().encode(OWNER_ID),
    userName: "NEXUS Owner",
    userDisplayName: "NEXUS Owner",
    attestationType: "none",
    excludeCredentials: (existing.results || []).map(item => ({
      id: item.credential_id
    })),
    authenticatorSelection: {
      residentKey: "required",
      userVerification: "required",
      authenticatorAttachment: "platform"
    }
  });

  const challengeId = await storePasskeyChallenge(
    env,
    options.challenge,
    "registration"
  );

  return json({
    success: true,
    options,
    challengeId
  });
}

async function handlePasskeyRegisterVerify(env, body) {
  if (
    typeof body.challengeId !== "string" ||
    !body.response ||
    typeof body.response !== "object"
  ) {
    return json({
      error: "Invalid passkey registration response."
    }, 400);
  }

  const stored = await consumePasskeyChallenge(
    env,
    body.challengeId,
    "registration"
  );

  if (!stored) {
    return json({
      error: "Registration challenge expired or already used."
    }, 400);
  }

  let verification;

  try {
    verification = await verifyRegistrationResponse({
      response: body.response,
      expectedChallenge: stored.challenge,
      expectedOrigin: WEBAUTHN_ORIGIN,
      expectedRPID: WEBAUTHN_RP_ID,
      requireUserVerification: true
    });
  } catch (error) {
    console.error("Passkey registration verification failed:", error);

    return json({
      error: "Passkey verification failed."
    }, 400);
  }

  if (!verification.verified || !verification.registrationInfo) {
    return json({
      error: "Passkey registration was not verified."
    }, 400);
  }

  const {
    credential,
    credentialDeviceType,
    credentialBackedUp
  } = verification.registrationInfo;

  const now = Math.floor(Date.now() / 1000);

  try {
    await env.DB.prepare(`
      INSERT INTO nexus_passkey_credentials (
        credential_id,
        user_id,
        public_key,
        counter,
        transports,
        device_type,
        backed_up,
        created_at,
        last_used_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL)
    `).bind(
      credential.id,
      OWNER_ID,
      base64UrlEncode(credential.publicKey),
      credential.counter,
      JSON.stringify(body.response.response?.transports || []),
      credentialDeviceType,
      credentialBackedUp ? 1 : 0,
      now
    ).run();
  } catch (error) {
    console.error("Passkey credential storage failed:", error);

    return json({
      error: "Unable to save the passkey."
    }, 500);
  }

  return json({
    success: true,
    message: "NEXUS passkey registered successfully."
  });
}

/* =========================================================
   NEXUS PASSKEY AUTHENTICATION
========================================================= */

const PASSKEY_SESSION_TTL = 30 * 24 * 60 * 60;

async function handlePasskeyAuthOptions(env) {
  const credentials = await env.DB.prepare(`
    SELECT credential_id, transports
    FROM nexus_passkey_credentials
    WHERE user_id = ?
  `).bind(OWNER_ID).all();

  if (!credentials.results?.length) {
    return json({
      error: "No registered passkey was found."
    }, 404);
  }

  const options = await generateAuthenticationOptions({
    rpID: WEBAUTHN_RP_ID,
    allowCredentials: credentials.results.map(item => ({
      id: item.credential_id,
      transports: item.transports
        ? JSON.parse(item.transports)
        : []
    })),
    userVerification: "required"
  });

  const challengeId = await storePasskeyChallenge(
    env,
    options.challenge,
    "authentication"
  );

  return json({
    success: true,
    options,
    challengeId
  });
}

async function handlePasskeyAuthVerify(env, body) {
  if (
    typeof body.challengeId !== "string" ||
    !body.response ||
    typeof body.response.id !== "string"
  ) {
    return json({
      error: "Invalid authentication response."
    }, 400);
  }

  const stored = await consumePasskeyChallenge(
    env,
    body.challengeId,
    "authentication"
  );

  if (!stored) {
    return json({
      error: "Authentication challenge expired or already used."
    }, 400);
  }

  const record = await env.DB.prepare(`
    SELECT *
    FROM nexus_passkey_credentials
    WHERE credential_id = ?
      AND user_id = ?
  `).bind(
    body.response.id,
    OWNER_ID
  ).first();

  if (!record) {
    return json({
      error: "This passkey is not registered with NEXUS."
    }, 401);
  }

  let verification;

  try {
    verification = await verifyAuthenticationResponse({
      response: body.response,
      expectedChallenge: stored.challenge,
      expectedOrigin: WEBAUTHN_ORIGIN,
      expectedRPID: WEBAUTHN_RP_ID,
      requireUserVerification: true,
      credential: {
        id: record.credential_id,
        publicKey: base64Decode(record.public_key),
        counter: record.counter,
        transports: record.transports
          ? JSON.parse(record.transports)
          : []
      }
    });
  } catch (error) {
    console.error("Passkey authentication failed:", error);

    return json({
      error: "Passkey authentication failed."
    }, 401);
  }

  if (!verification.verified) {
    return json({
      error: "Passkey verification was unsuccessful."
    }, 401);
  }

  const now = Math.floor(Date.now() / 1000);

  await env.DB.prepare(`
    UPDATE nexus_passkey_credentials
    SET counter = ?, last_used_at = ?
    WHERE credential_id = ?
      AND user_id = ?
  `).bind(
    verification.authenticationInfo.newCounter,
    now,
    record.credential_id,
    OWNER_ID
  ).run();

  const sessionToken = base64UrlEncode(
    crypto.getRandomValues(new Uint8Array(32))
  );

  const tokenHash = await hashSessionToken(sessionToken);
  const sessionId = makeId();
  const expiresAt = now + PASSKEY_SESSION_TTL;

  await env.DB.prepare(`
    INSERT INTO nexus_passkey_sessions (
      id,
      user_id,
      token_hash,
      expires_at,
      created_at,
      last_used_at,
      revoked_at
    )
    VALUES (?, ?, ?, ?, ?, ?, NULL)
  `).bind(
    sessionId,
    OWNER_ID,
    tokenHash,
    expiresAt,
    now,
    now
  ).run();

  return json({
    success: true,
    sessionToken,
    expiresAt
  });
}

/* =========================================================
   GOOGLE OAUTH AND ENCRYPTION
========================================================= */

async function ensureGoogleTables(env) {
  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS google_oauth_states (
      state TEXT PRIMARY KEY,
      created_at INTEGER NOT NULL,
      expires_at INTEGER NOT NULL
    )
  `).run();

  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS google_accounts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      account_email TEXT NOT NULL UNIQUE,
      refresh_token_cipher TEXT NOT NULL,
      refresh_token_iv TEXT NOT NULL,
      scopes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  await env.DB.prepare(`
    CREATE INDEX IF NOT EXISTS idx_google_accounts_user
    ON google_accounts(user_id)
  `).run();
}

function base64Encode(bytes) {
  let binary = "";

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary);
}

function base64Decode(value) {
  const normalized = value
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const padded = normalized.padEnd(
    Math.ceil(normalized.length / 4) * 4,
    "="
  );

  const binary = atob(padded);

  return Uint8Array.from(
    binary,
    character => character.charCodeAt(0)
  );
}

function base64UrlEncode(bytes) {
  return base64Encode(bytes)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

async function getEncryptionKey(env) {
  if (!env.GOOGLE_TOKEN_ENCRYPTION_KEY) {
    throw new Error("Google token encryption key is not configured.");
  }

  const encoder = new TextEncoder();

  const digest = await crypto.subtle.digest(
    "SHA-256",
    encoder.encode(env.GOOGLE_TOKEN_ENCRYPTION_KEY)
  );

  return crypto.subtle.importKey(
    "raw",
    digest,
    { name: "AES-GCM" },
    false,
    ["encrypt", "decrypt"]
  );
}

async function encryptRefreshToken(token, env) {
  const key = await getEncryptionKey(env);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoder = new TextEncoder();

  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    encoder.encode(token)
  );

  return {
    cipher: base64UrlEncode(new Uint8Array(encrypted)),
    iv: base64UrlEncode(iv)
  };
}

async function decryptRefreshToken(cipher, iv, env) {
  const key = await getEncryptionKey(env);

  const decrypted = await crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv: base64Decode(iv)
    },
    key,
    base64Decode(cipher)
  );

  return new TextDecoder().decode(decrypted);
}

async function getGoogleAccessToken(env, email) {
  await ensureGoogleTables(env);

  const account = await env.DB.prepare(`
    SELECT refresh_token_cipher, refresh_token_iv
    FROM google_accounts
    WHERE account_email = ? AND user_id = ?
  `).bind(email.toLowerCase().trim(), OWNER_ID).first();

  if (!account) {
    throw new Error("Google account is not connected.");
  }

  const refreshToken = await decryptRefreshToken(
    account.refresh_token_cipher,
    account.refresh_token_iv,
    env
  );

  const response = await fetch(
    "https://oauth2.googleapis.com/token",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        client_id: env.GOOGLE_CLIENT_ID.trim(),
        client_secret: env.GOOGLE_CLIENT_SECRET.trim(),
        refresh_token: refreshToken,
        grant_type: "refresh_token"
      })
    }
  );

  const data = await response.json();

  if (!response.ok || !data.access_token) {
    console.error("Google token refresh failed:", data);
    throw new Error(
      data.error_description || data.error || "Google token refresh failed."
    );
  }

  return data.access_token;
}

async function handleGoogleTokenTest(env, body) {
  const email =
    typeof body.email === "string"
      ? body.email.toLowerCase().trim()
      : "";

  if (!email) {
    return json({ error: "Google account email is required." }, 400);
  }

  const accessToken = await getGoogleAccessToken(env, email);

  if (!accessToken) {
    return json({ error: "Access token unavailable." }, 500);
  }

  return json({
    success: true,
    message: "Google token decrypted and refreshed successfully.",
    account: email
  });
}

async function handleGoogleDriveList(env, body) {
  const email =
    typeof body.email === "string"
      ? body.email.toLowerCase().trim()
      : "";

  if (!email) {
    return json({
      error: "Google account email is required."
    }, 400);
  }

  const accessToken = await getGoogleAccessToken(env, email);

  const url = new URL(
    "https://www.googleapis.com/drive/v3/files"
  );

  url.searchParams.set("pageSize", "50");
  url.searchParams.set("orderBy", "modifiedTime desc");

  const folderId =
  typeof body.folderId === "string" && body.folderId.trim()
    ? body.folderId.trim()
    : "root";

  const escapedFolderId = folderId
  .replace(/\\/g, "\\\\")
  .replace(/'/g, "\\'");

  url.searchParams.set(
  "q",
  `'${escapedFolderId}' in parents and trashed = false`
);
  
  url.searchParams.set(
    "fields",
    "nextPageToken,files(id,name,mimeType,size,modifiedTime,webViewLink,thumbnailLink)"
  );

  if (typeof body.pageToken === "string" && body.pageToken) {
    url.searchParams.set("pageToken", body.pageToken);
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("Google Drive list failed:", data);

    return json({
      error: data.error?.message || "Google Drive listing failed."
    }, response.status);
  }

  return json({
    success: true,
    account: email,
    files: data.files || [],
    nextPageToken: data.nextPageToken || null
  });
}

async function handleGoogleDriveThumbnail(env, body) {
  const email =
    typeof body.email === "string"
      ? body.email.toLowerCase().trim()
      : "";

  const fileId =
    typeof body.fileId === "string"
      ? body.fileId.trim()
      : "";

  if (!email || !fileId) {
    return json({
      error: "Google account and file ID are required."
    }, 400);
  }

  const accessToken = await getGoogleAccessToken(env, email);

  const metadataUrl = new URL(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`
  );

  metadataUrl.searchParams.set(
    "fields",
    "id,mimeType,thumbnailLink"
  );

  const metadataResponse = await fetch(metadataUrl.toString(), {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  const metadata = await metadataResponse.json();

  if (!metadataResponse.ok) {
    return json({
      error: metadata.error?.message || "Unable to retrieve thumbnail metadata."
    }, metadataResponse.status);
  }

  if (metadata.id !== fileId) {
    return json({
      error: "Google Drive returned unexpected file metadata."
    }, 502);
  }

  if (!metadata.thumbnailLink) {
    return json({
      error: "No thumbnail is available for this file."
    }, 404);
  }

 let thumbnailUrl;

try {
  thumbnailUrl = new URL(metadata.thumbnailLink);
} catch {
  return json({
    error: "Google Drive returned an invalid thumbnail URL."
  }, 502);
}

  if (
  thumbnailUrl.protocol !== "https:" ||
  !(
    thumbnailUrl.hostname === "googleusercontent.com" ||
    thumbnailUrl.hostname.endsWith(".googleusercontent.com")
  )
) {
    
  return json({
      error: "Google Drive returned an unsupported thumbnail URL."
    }, 502);
  }

  const thumbnailResponse = await fetch(thumbnailUrl.toString(), {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  if (!thumbnailResponse.ok) {
    return json({
      error: "Unable to retrieve file thumbnail."
    }, thumbnailResponse.status);
  }

  return new Response(thumbnailResponse.body, {
    status: 200,
    headers: {
      ...corsHeaders,
      "Content-Type":
        thumbnailResponse.headers.get("Content-Type") || "image/jpeg",
      "Cache-Control": "private, max-age=300",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

async function handleGoogleDriveFileContent(env, body) {
  const email =
    typeof body.email === "string"
      ? body.email.toLowerCase().trim()
      : "";

  const fileId =
    typeof body.fileId === "string"
      ? body.fileId.trim()
      : "";

  if (!email || !fileId) {
    return json({
      error: "Google account and file ID are required."
    }, 400);
  }

  const accessToken = await getGoogleAccessToken(env, email);

  const headers = {
    Authorization: `Bearer ${accessToken}`
  };

  // Retrieve the actual file metadata.
  const metadataUrl = new URL(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`
  );

  metadataUrl.searchParams.set(
    "fields",
    "id,name,mimeType"
  );

  const metadataResponse = await fetch(metadataUrl.toString(), {
    headers
  });

  const metadata = await metadataResponse.json();
  
  if (!metadataResponse.ok) {
    return json({
      error: metadata.error?.message || "Unable to retrieve file metadata."
    }, metadataResponse.status);
  }

  if (metadata.id !== fileId) {
    return json({
      error: "Google Drive returned unexpected file metadata."
    }, 502);
  }
  
  if (metadata.mimeType === "application/vnd.google-apps.folder") {
    return json({
      error: "Folders cannot be previewed as files."
    }, 400);
  }

  const workspaceTypes = [
    "application/vnd.google-apps.document",
    "application/vnd.google-apps.spreadsheet",
    "application/vnd.google-apps.presentation",
    "application/vnd.google-apps.drawing"
  ];

  let contentUrl;

  if (workspaceTypes.includes(metadata.mimeType)) {
    contentUrl = new URL(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}/export`
    );

    contentUrl.searchParams.set("mimeType", "application/pdf");
  } else {
    contentUrl = new URL(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`
    );

    contentUrl.searchParams.set("alt", "media");
  }

  const fileResponse = await fetch(contentUrl.toString(), {
    headers
  });

  if (!fileResponse.ok) {
    const errorData = await fileResponse.json().catch(() => ({}));

    return json({
      error: errorData.error?.message || "Unable to retrieve file content."
    }, fileResponse.status);
  }

  const contentType = workspaceTypes.includes(metadata.mimeType)
    ? "application/pdf"
    : fileResponse.headers.get("Content-Type") || metadata.mimeType;

  const filename = encodeURIComponent(
    metadata.name || "nexus-file"
  );

  return new Response(fileResponse.body, {
    status: 200,
    headers: {
      ...corsHeaders,
      "Content-Type": contentType,
      "Content-Disposition": `inline; filename*=UTF-8''${filename}`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

async function handleGoogleDriveImageAnalysis(env, body) {
  const email =
    typeof body.email === "string"
      ? body.email.toLowerCase().trim()
      : "";

  const fileId =
    typeof body.fileId === "string"
      ? body.fileId.trim()
      : "";

  const prompt =
    typeof body.prompt === "string"
      ? body.prompt.trim().slice(0, 2000)
      : "Describe this image in detail. Read visible text, identify objects, explain diagrams and charts, and report important visual details.";

  if (!email || !fileId) {
    return json({
      error: "Google account and file ID are required."
    }, 400);
  }

  if (!env.GROQ_API_KEY) {
    return json({
      error: "Groq API key is not configured."
    }, 500);
  }

  const accessToken = await getGoogleAccessToken(env, email);

  const metadataUrl = new URL(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`
  );

  metadataUrl.searchParams.set("fields", "id,name,mimeType,size");

  const metadataResponse = await fetch(metadataUrl.toString(), {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  const metadata = await metadataResponse.json();

console.log("NEXUS_IMAGE_METADATA", JSON.stringify({
  filename: metadata.name,
  mimeType: metadata.mimeType,
  declaredSize: metadata.size
}));
  
  if (!metadataResponse.ok) {
    return json({
      error: metadata.error?.message || "Unable to retrieve image metadata."
    }, metadataResponse.status);
  }

  if (metadata.id !== fileId) {
    return json({
      error: "Google Drive returned unexpected file metadata."
    }, 502);
  }
  
  const supportedImageTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (!supportedImageTypes.includes(metadata.mimeType)) {
    return json({
      error: "Visual analysis currently supports JPEG, PNG and WebP images."
    }, 415);
  }

  const MAX_IMAGE_SIZE = 10 * 1024 * 1024;

  if (Number(metadata.size) > MAX_IMAGE_SIZE) {
    return json({
      error: "Images for visual analysis cannot exceed 10 MB."
    }, 413);
  }

  const imageUrl = new URL(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`
  );

  imageUrl.searchParams.set("alt", "media");

  const imageResponse = await fetch(imageUrl.toString(), {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });

  if (!imageResponse.ok) {
    return json({
      error: "Unable to retrieve the image from Google Drive."
    }, imageResponse.status);
  }

  const imageBuffer = await imageResponse.arrayBuffer();

console.log("NEXUS_IMAGE_DOWNLOAD", JSON.stringify({
  downloadedBytes: imageBuffer.byteLength
}));
  
  if (imageBuffer.byteLength > MAX_IMAGE_SIZE) {
    return json({
      error: "Images for visual analysis cannot exceed 10 MB."
    }, 413);
  }

  if (imageBuffer.byteLength !== Number(metadata.size)) {
    return json({
      error: "Downloaded image size does not match Google Drive metadata."
    }, 502);
  }

  const bytes = new Uint8Array(imageBuffer);

  const isJpeg =
    bytes[0] === 0xFF &&
    bytes[1] === 0xD8 &&
    bytes[2] === 0xFF;

  const isPng =
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4E &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0D &&
    bytes[5] === 0x0A &&
    bytes[6] === 0x1A &&
    bytes[7] === 0x0A;

  const isWebp =
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";

  const validImage =
    (metadata.mimeType === "image/jpeg" && isJpeg) ||
    (metadata.mimeType === "image/png" && isPng) ||
    (metadata.mimeType === "image/webp" && isWebp);

  if (!validImage) {
    return json({
      error: "Downloaded image content does not match its MIME type."
    }, 415);
  }
  
  let binary = "";

  for (let offset = 0; offset < bytes.length; offset += 32768) {
    binary += String.fromCharCode(
      ...bytes.subarray(offset, offset + 32768)
    );
  }
  
  const base64 = btoa(binary);
  
  const dataUrl = `data:${metadata.mimeType};base64,${base64}`;

  const groqResponse = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${env.GROQ_API_KEY.trim()}`
      },
      body: JSON.stringify({
        model: "qwen/qwen3.8-27b",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text:
                  "You are NEXUS's visual analysis engine. " +
                  "Analyse the supplied image carefully. " +
                  "Read visible text, describe objects and scenes, " +
                  "interpret charts and diagrams where possible, " +
                  "and distinguish clearly between observations and uncertainty.\n\n" +
                  "User's request: " + prompt
              },
              {
                type: "image_url",
                image_url: {
                  url: dataUrl
                }
              }
            ]
          }
        ],
        temperature: 0.2,
        max_completion_tokens: 2048,
        stream: false
      })
    }
  );

console.log("NEXUS_VISION_RESPONSE", JSON.stringify({
  model: "qwen/qwen3.8-27b",
  status: groqResponse.status,
  success: groqResponse.ok
}));
  
  const result = await groqResponse.json();

  if (!groqResponse.ok) {
    return json({
      error:
        result.error?.message ||
        "The visual analysis service failed."
    }, 502);
  }

  const analysis =
    result.choices?.[0]?.message?.content;

  if (typeof analysis !== "string" || !analysis.trim()) {
    return json({
      error: "The visual model returned no analysis."
    }, 502);
  }

console.log("NEXUS_VISION_COMPLETE", JSON.stringify({
  filename: metadata.name,
  analysisCharacters: analysis.length
}));
  
  return json({
    success: true,
    filename: metadata.name,
    mimeType: metadata.mimeType,
    analysis
  });
}

async function handleGoogleDriveUpload(env, formData) {
  const email = formData.get("email");
  const file = formData.get("file");

  if (
    typeof email !== "string" ||
    !email.trim() ||
    !(file instanceof File)
  ) {
    return json({
      error: "A Google account and valid file are required."
    }, 400);
  }

  if (file.size === 0) {
    return json({ error: "The selected file is empty." }, 400);
  }

  const MAX_FILE_SIZE = 15 * 1024 * 1024;

  if (file.size > MAX_FILE_SIZE) {
    return json({
      error: "Files cannot exceed 15 MB."
    }, 413);
  }

  const filename = file.name.trim();

  if (
    !filename ||
    filename.length > 255 ||
    /[\u0000-\u001F\u007F]/.test(filename)
  ) {
    return json({ error: "Invalid filename." }, 400);
  }

  const extension = filename.includes(".")
    ? filename.split(".").pop().toLowerCase()
    : "";

  const supportedTypes = {
  pdf: "application/pdf",

  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",

  doc: "application/msword",
  xls: "application/vnd.ms-excel",
  ppt: "application/vnd.ms-powerpoint",

  csv: "text/csv",
  txt: "text/plain",

  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  bmp: "image/bmp",
  tif: "image/tiff",
  tiff: "image/tiff"
};
  
  const mimeType = supportedTypes[extension];

  if (!mimeType) {
    return json({
      error: "Unsupported file type: ." + extension
    }, 415);
  }

  // Verify actual image content against its declared file extension.
  if (["jpg", "jpeg", "png", "webp"].includes(extension)) {
    const header = new Uint8Array(
      await file.slice(0, 12).arrayBuffer()
    );

    const isJpeg =
      header[0] === 0xFF &&
      header[1] === 0xD8 &&
      header[2] === 0xFF;

    const isPng =
      header[0] === 0x89 &&
      header[1] === 0x50 &&
      header[2] === 0x4E &&
      header[3] === 0x47 &&
      header[4] === 0x0D &&
      header[5] === 0x0A &&
      header[6] === 0x1A &&
      header[7] === 0x0A;

    const isWebp =
      String.fromCharCode(...header.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...header.slice(8, 12)) === "WEBP";

    const validImage =
      (mimeType === "image/jpeg" && isJpeg) ||
      (mimeType === "image/png" && isPng) ||
      (mimeType === "image/webp" && isWebp);

    if (!validImage) {
      return json({
        error: "Image content does not match its file extension."
      }, 415);
    }
  }
  
  let accessToken;

  try {
    accessToken = await getGoogleAccessToken(
      env,
      email.trim().toLowerCase()
    );
  } catch (error) {
    return json({
      error: error.message
    }, 403);
  }

  const boundary = "nexus_" + crypto.randomUUID();

  const metadata = {
    name: filename,
    mimeType
  };

  const multipartBody = new Blob([
    `--${boundary}\r\n`,
    "Content-Type: application/json; charset=UTF-8\r\n\r\n",
    JSON.stringify(metadata),
    `\r\n--${boundary}\r\n`,
    `Content-Type: ${mimeType}\r\n\r\n`,
    file,
    `\r\n--${boundary}--`
  ]);

  const response = await fetch(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,size,webViewLink,createdTime",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": `multipart/related; boundary=${boundary}`
      },
      body: multipartBody
    }
  );

  const result = await response.json().catch(() => ({}));

  if (!response.ok || !result.id) {
    console.error("Google Drive upload failed:", result);

    return json({
      error: result.error?.message ||
        "Google Drive upload failed."
    }, response.status || 502);
  }

  return json({
    success: true,
    account: email.trim().toLowerCase(),
    file: result
  });
}

async function handleGoogleDriveTrash(env, body) {
  const email =
    typeof body.email === "string"
      ? body.email.toLowerCase().trim()
      : "";

  const fileId =
    typeof body.fileId === "string"
      ? body.fileId.trim()
      : "";

  if (!email || !fileId) {
    return json({
      error: "Google account and file ID are required."
    }, 400);
  }

  const accessToken = await getGoogleAccessToken(env, email);

  const response = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        trashed: true
      })
    }
  );

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    return json({
      error: data.error?.message || "Unable to move file to Trash."
    }, response.status);
  }

  return json({
    success: true,
    trashed: true,
    fileId: data.id,
    name: data.name
  });
}

function redirectToFrontend(status, email = "") {
  const url = new URL(FRONTEND_URL);

  url.searchParams.set("google", status);

  if (email) {
    url.searchParams.set("account", email);
  }

  return Response.redirect(url.toString(), 302);
}

async function handleGoogleAuthStart(env) {
  if (
    !env.GOOGLE_CLIENT_ID ||
    !env.GOOGLE_REDIRECT_URI ||
    !env.GOOGLE_CLIENT_SECRET
  ) {
    return json({
      error: "Google OAuth credentials are not configured."
    }, 500);
  }

  await ensureGoogleTables(env);

  const state = base64UrlEncode(
    crypto.getRandomValues(new Uint8Array(32))
  );

  const now = Math.floor(Date.now() / 1000);

  await env.DB.prepare(`
    DELETE FROM google_oauth_states
    WHERE expires_at < ?
  `).bind(now).run();

  await env.DB.prepare(`
    INSERT INTO google_oauth_states
      (state, created_at, expires_at)
    VALUES (?, ?, ?)
  `).bind(
    state,
    now,
    now + 600
  ).run();

  const authorizationUrl = new URL(
    "https://accounts.google.com/o/oauth2/v2/auth"
  );

  authorizationUrl.searchParams.set(
    "client_id",
    env.GOOGLE_CLIENT_ID.trim()
  );

  authorizationUrl.searchParams.set(
    "redirect_uri",
    env.GOOGLE_REDIRECT_URI.trim()
  );

  authorizationUrl.searchParams.set("response_type", "code");
  authorizationUrl.searchParams.set("scope", GOOGLE_SCOPES);
  authorizationUrl.searchParams.set("state", state);
  authorizationUrl.searchParams.set("access_type", "offline");
  authorizationUrl.searchParams.set("prompt", "consent");
  authorizationUrl.searchParams.set("include_granted_scopes", "true");

  return json({
    success: true,
    authorizationUrl: authorizationUrl.toString()
  });
}

async function handleGoogleCallback(request, env) {
  const url = new URL(request.url);

  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const googleError = url.searchParams.get("error");

  if (googleError) {
    return redirectToFrontend("error");
  }

  if (!code || !state) {
    return new Response("Missing OAuth code or state.", {
      status: 400
    });
  }

  try {
    await ensureGoogleTables(env);

    const storedState = await env.DB.prepare(`
      SELECT state, expires_at
      FROM google_oauth_states
      WHERE state = ?
    `).bind(state).first();

    if (
      !storedState ||
      storedState.expires_at < Math.floor(Date.now() / 1000)
    ) {
      return new Response("Invalid or expired OAuth state.", {
        status: 400
      });
    }

    await env.DB.prepare(`
      DELETE FROM google_oauth_states
      WHERE state = ?
    `).bind(state).run();

    const tokenResponse = await fetch(
      "https://oauth2.googleapis.com/token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          code,
          client_id: env.GOOGLE_CLIENT_ID.trim(),
          client_secret: env.GOOGLE_CLIENT_SECRET.trim(),
          redirect_uri: env.GOOGLE_REDIRECT_URI.trim(),
          grant_type: "authorization_code"
        })
      }
    );

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok || !tokenData.access_token) {
      console.error("Google token exchange failed:", tokenData);

      return redirectToFrontend("error");
    }

    const userResponse = await fetch(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      {
        headers: {
          "Authorization": `Bearer ${tokenData.access_token}`
        }
      }
    );

    const userData = await userResponse.json();

    if (
      !userResponse.ok ||
      !userData.email ||
      userData.verified_email === false
    ) {
      console.error("Google user information unavailable.");

      return redirectToFrontend("error");
    }

    const email = userData.email.toLowerCase();

    const existing = await env.DB.prepare(`
      SELECT refresh_token_cipher, refresh_token_iv
      FROM google_accounts
      WHERE account_email = ? AND user_id = ?
    `).bind(email, OWNER_ID).first();

    let encryptedToken = null;

    if (tokenData.refresh_token) {
      encryptedToken = await encryptRefreshToken(
        tokenData.refresh_token,
        env
      );
    } else if (existing) {
      encryptedToken = {
        cipher: existing.refresh_token_cipher,
        iv: existing.refresh_token_iv
      };
    } else {
      console.error("Google did not return a refresh token.");

      return redirectToFrontend("error");
    }

    await env.DB.prepare(`
      INSERT INTO google_accounts (
        id,
        user_id,
        account_email,
        refresh_token_cipher,
        refresh_token_iv,
        scopes
      )
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(account_email) DO UPDATE SET
        refresh_token_cipher = excluded.refresh_token_cipher,
        refresh_token_iv = excluded.refresh_token_iv,
        scopes = excluded.scopes,
        updated_at = CURRENT_TIMESTAMP
      WHERE google_accounts.user_id = excluded.user_id
    `).bind(
      makeId(),
      OWNER_ID,
      email,
      encryptedToken.cipher,
      encryptedToken.iv,
      tokenData.scope || GOOGLE_SCOPES
    ).run();

    console.log("Google account connected:", email);

    return redirectToFrontend("connected", email);

  } catch (error) {
    console.error("Google OAuth callback error:", error);

    return redirectToFrontend("error");
  }
}

async function handleGoogleAccounts(env) {
  await ensureGoogleTables(env);

  const result = await env.DB.prepare(`
    SELECT account_email, scopes, created_at, updated_at
    FROM google_accounts
    WHERE user_id = ?
    ORDER BY created_at ASC
  `).bind(OWNER_ID).all();

  return json({
    success: true,
    accounts: result.results || []
  });
}

async function handleGoogleDisconnect(env, body) {
  const email =
    typeof body.email === "string"
      ? body.email.toLowerCase().trim()
      : "";

  if (!email) {
    return json({ error: "A valid account email is required." }, 400);
  }

  await ensureGoogleTables(env);

  const result = await env.DB.prepare(`
    DELETE FROM google_accounts
    WHERE account_email = ? AND user_id = ?
  `).bind(email, OWNER_ID).run();

  return json({
    success: true,
    disconnected: result.meta.changes > 0
  });
}

/* =========================================================
   CONVERSATION MANAGEMENT
========================================================= */

async function ensureConversation(env, id, title = "New conversation") {
  await env.DB.prepare(`
    INSERT OR IGNORE INTO conversations
      (id, user_id, title)
    VALUES (?, ?, ?)
  `).bind(id, OWNER_ID, title).run();

  const result = await env.DB.prepare(`
    SELECT id FROM conversations
    WHERE id = ? AND user_id = ?
  `).bind(id, OWNER_ID).first();

  return Boolean(result);
}

async function handleList(env) {
  const result = await env.DB.prepare(`
    SELECT id, title, created_at, updated_at
    FROM conversations
    WHERE user_id = ?
    ORDER BY updated_at DESC
  `).bind(OWNER_ID).all();

  return json({ conversations: result.results || [] });
}


async function handleGet(env, body) {
  const id = body.conversationId;

  if (typeof id !== "string" || !id || id.length > 100) {
    return json({ error: "Invalid conversation ID." }, 400);
  }

  const conversation = await env.DB.prepare(`
    SELECT id, title, created_at, updated_at
    FROM conversations
    WHERE id = ? AND user_id = ?
  `).bind(id, OWNER_ID).first();

  if (!conversation) {
    return json({ error: "Conversation not found." }, 404);
  }

  const result = await env.DB.prepare(`
    SELECT id, role, content, created_at
    FROM messages
    WHERE conversation_id = ?
    ORDER BY created_at ASC
  `).bind(id).all();

  const now = new Date().toISOString();

  const temporary = await env.DB.prepare(`
    SELECT id, content, created_at
    FROM temporary_context
    WHERE conversation_id = ?
      AND user_id = ?
      AND source_type = 'attachment_response'
      AND expires_at > ?
    ORDER BY created_at ASC
  `).bind(id, OWNER_ID, now).all();

  const permanentMessages = result.results || [];

  const temporaryMessages = (temporary.results || []).map(item => ({
    id: item.id,
    role: "assistant",
    content: item.content,
    created_at: item.created_at
  }));

  const messages = [
    ...permanentMessages,
    ...temporaryMessages
  ].sort((a, b) =>
    a.created_at.localeCompare(b.created_at)
  );

  return json({
    conversation,
    messages
  });
}


async function handleDelete(env, body) {
  const id = body.conversationId;

  if (typeof id !== "string" || !id || id.length > 100) {
    return json({ error: "Invalid conversation ID." }, 400);
  }

  await env.DB.prepare(`
    DELETE FROM temporary_context
    WHERE conversation_id = ?
      AND user_id = ?
  `).bind(id, OWNER_ID).run();

  await env.DB.prepare(`
    DELETE FROM messages
    WHERE conversation_id = ?
      AND conversation_id IN (
        SELECT id FROM conversations WHERE user_id = ?
      )
  `).bind(id, OWNER_ID).run();

  const result = await env.DB.prepare(`
    DELETE FROM conversations
    WHERE id = ? AND user_id = ?
  `).bind(id, OWNER_ID).run();

  return json({
    success: true,
    deleted: result.meta.changes > 0
  });
}

async function handleImport(env, body) {
  const items = body.conversations;

  if (!Array.isArray(items) || items.length > 100) {
    return json({ error: "Invalid import data." }, 400);
  }

  let imported = 0;

  for (const conversation of items) {
    if (
      !conversation ||
      typeof conversation.id !== "string" ||
      conversation.id.length > 100 ||
      !Array.isArray(conversation.messages) ||
      conversation.messages.length > 500
    ) {
      return json({ error: "Invalid conversation in import." }, 400);
    }

    const createdAt = toIso(conversation.createdAt);
    const updatedAt = toIso(conversation.updatedAt);

    const title =
      typeof conversation.title === "string"
        ? conversation.title.slice(0, 200)
        : "Imported conversation";

    await env.DB.prepare(`
      INSERT OR IGNORE INTO conversations
        (id, user_id, title, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?)
    `).bind(
      conversation.id,
      OWNER_ID,
      title,
      createdAt,
      updatedAt
    ).run();

    const exists = await env.DB.prepare(`
      SELECT id FROM conversations
      WHERE id = ? AND user_id = ?
    `).bind(conversation.id, OWNER_ID).first();

    if (!exists) continue;
    imported++;

for (let index = 0; index < conversation.messages.length; index++) {
  const message = conversation.messages[index];

  if (
    !message ||
    !["user", "assistant"].includes(message.role) ||
    typeof message.text !== "string" ||
    message.text.length > MAX_MESSAGE_LENGTH
  ) {
    continue;
  }

  // Stable IDs prevent duplicate messages during repeated imports.
  const messageId =
    typeof message.id === "string" && message.id.length <= 100
      ? message.id
      : `legacy-${index}-${conversation.id.slice(0, 80)}`;

  await env.DB.prepare(`
    INSERT OR IGNORE INTO messages
      (id, conversation_id, role, content, created_at)
    VALUES (?, ?, ?, ?, ?)
  `).bind(
    messageId,
    conversation.id,
    message.role,
    message.text,
    toIso(message.timestamp)
  ).run();
}

}

  return json({
    success: true,
    imported
  });
}

/* =========================================================
   EXPLICIT MEMORY MANAGEMENT
========================================================= */

const MEMORY_CATEGORIES = [
  "personal",
  "professional",
  "preferences",
  "projects",
  "general"
];

async function createMemoryConfirmation(env, payload) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(env.NEXUS_ACCESS_TOKEN.trim()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const data = base64UrlEncode(
    encoder.encode(JSON.stringify({
      ...payload,
      expires: Date.now() + 120000
    }))
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(data)
  );

  return data + "." +
    base64UrlEncode(new Uint8Array(signature));
}

async function verifyMemoryConfirmation(env, token, operation) {
  if (typeof token !== "string" || token.length > 5000) {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(env.NEXUS_ACCESS_TOKEN.trim()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"]
  );

  try {
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      base64Decode(parts[1]),
      encoder.encode(parts[0])
    );

    if (!valid) return null;

    const payload = JSON.parse(
      new TextDecoder().decode(base64Decode(parts[0]))
    );

    if (
      payload.operation !== operation ||
      typeof payload.expires !== "number" ||
      !Number.isFinite(payload.expires) ||
      payload.expires <= Date.now()
    ) {
      return null;
    }
    
    return payload;
  } catch {
    return null;
  }
}

async function handleMemoryList(env) {
  const result = await env.DB.prepare(`
    SELECT id, content, category, created_at, updated_at
    FROM memories
    WHERE user_id = ?
    ORDER BY updated_at DESC
  `).bind(OWNER_ID).all();

  return json({
    success: true,
    memories: result.results || []
  });
}

async function handleMemorySave(env, body) {
  const content =
    typeof body.content === "string"
      ? body.content.trim()
      : "";

  const category =
    typeof body.category === "string"
      ? body.category.trim().toLowerCase()
      : "general";

  if (
    !content ||
    content.length > 1000 ||
    !MEMORY_CATEGORIES.includes(category)
  ) {
    return json({
      error: "Invalid memory content or category."
    }, 400);
  }

  if (!body.confirmationToken) {
    const confirmationToken =
      await createMemoryConfirmation(env, {
        operation: "save",
        content,
        category
      });

    return json({
      success: true,
      requiresConfirmation: true,
      preview: { content, category },
      confirmationToken
    });
  }

  const confirmation = await verifyMemoryConfirmation(
    env,
    body.confirmationToken,
    "save"
  );

  if (
    !confirmation ||
    confirmation.content !== content ||
    confirmation.category !== category
  ) {
    return json({
      error: "Invalid or expired memory confirmation."
    }, 403);
  }

  const duplicate = await env.DB.prepare(`
    SELECT id
    FROM memories
    WHERE user_id = ?
      AND category = ?
      AND LOWER(content) = LOWER(?)
    LIMIT 1
  `).bind(OWNER_ID, category, content).first();

  if (duplicate) {
    return json({
      success: true,
      saved: false,
      duplicate: true,
      memoryId: duplicate.id
    });
  }

  const id = makeId();

  await env.DB.prepare(`
    INSERT INTO memories (id, user_id, content, category)
    VALUES (?, ?, ?, ?)
  `).bind(id, OWNER_ID, content, category).run();

  return json({
    success: true,
    saved: true,
    memoryId: id
  });
}

async function handleMemoryDelete(env, body) {
  const id =
    typeof body.memoryId === "string"
      ? body.memoryId.trim()
      : "";

  if (!id || id.length > 100) {
    return json({ error: "Invalid memory ID." }, 400);
  }

  const memory = await env.DB.prepare(`
    SELECT id, content, category
    FROM memories
    WHERE id = ? AND user_id = ?
  `).bind(id, OWNER_ID).first();

  if (!memory) {
    return json({ error: "Memory not found." }, 404);
  }

  if (!body.confirmationToken) {
    const confirmationToken =
      await createMemoryConfirmation(env, {
        operation: "delete",
        memoryId: id
      });

    return json({
      success: true,
      requiresConfirmation: true,
      preview: memory,
      confirmationToken
    });
  }

  const confirmation = await verifyMemoryConfirmation(
    env,
    body.confirmationToken,
    "delete"
  );

  if (
    !confirmation ||
    confirmation.memoryId !== id
  ) {
    return json({
      error: "Invalid or expired deletion confirmation."
    }, 403);
  }

  const result = await env.DB.prepare(`
    DELETE FROM memories
    WHERE id = ? AND user_id = ?
  `).bind(id, OWNER_ID).run();

  return json({
    success: true,
    deleted: result.meta.changes > 0
  });
}

/* =========================================================
   LONG-TERM MEMORY ENGINE
========================================================= */

async function extractAndSaveMemories(env, conversationId) {
  try {
  const history = await env.DB.prepare(`
  SELECT role, content
  FROM messages
  WHERE conversation_id = ?
    AND role = 'user'
    AND content NOT LIKE '%[IMAGE ANALYSIS RESULTS]%'
    AND content NOT LIKE '%[EXTRACTED FILE CONTENT]%'
    AND content NOT LIKE '%[ATTACHMENTS UPLOADED TO GOOGLE DRIVE]%'
  ORDER BY created_at DESC
  LIMIT 8
`).bind(conversationId).all();
    
    const messages = (history.results || []).reverse();

    if (!messages.some(m => m.role === "user")) return;

    const existing = await env.DB.prepare(`
      SELECT id, content, category
      FROM memories
      WHERE user_id = ?
      ORDER BY updated_at DESC
      LIMIT 15
    `).bind(OWNER_ID).all();

    const existingMemories = existing.results || [];

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${env.GROQ_API_KEY.trim()}`
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          temperature: 0.2,
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content: `
You are NEXUS's long-term memory extraction engine.

Extract only useful, durable facts explicitly stated by the user.

Categories:
- personal
- professional
- preferences
- projects
- general

Rules:
- Do not infer facts.
- Do not store temporary conversation details.
- Do not store passwords, API keys, access tokens,
  financial account credentials or other secrets.
- Do not store sensitive personal information.
- Ignore information stated only by the assistant.
- Avoid duplicates.
- If an existing memory is clearly outdated or corrected,
  update that memory using its existing ID.
- Do not create a memory merely because it sounds useful.

Return valid JSON in this exact structure:
{
  "memories": [
    {
      "content": "A concise factual statement",
      "category": "personal",
      "existingId": null
    }
  ]
}

Use an existingId only when updating an existing memory.
Otherwise use null.
If nothing deserves storage, return {"memories": []}.
`
            },
            {
              role: "user",
              content: JSON.stringify({
                conversation: messages,
                existingMemories
              })
            }
          ]
        })
      }
    );

    if (!response.ok) {
      const errorDetails = await response.text();

      console.error(
        "Memory extraction failed:",
        response.status,
        errorDetails.slice(0, 500)
      );

      return;
    }

    const result = await response.json();
    const raw = result.choices?.[0]?.message?.content;

    if (typeof raw !== "string") {
      console.error("Memory extraction: No text returned.");
      return;
    }

    let parsed;

    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      console.error("Memory extraction: Invalid JSON.", error.message);
      return;
    }

    if (!Array.isArray(parsed.memories)) {
      console.error("Memory extraction: Missing memories array.");
      return;
    }

    console.log(
      "Memory extraction completed. Candidates:",
      parsed.memories.length
    );

    const validCategories = [
      "personal",
      "professional",
      "preferences",
      "projects",
      "general"
    ];

    const existingIds = new Set(
      existingMemories.map(m => m.id)
    );

    for (const memory of parsed.memories.slice(0, 10)) {
      if (
        !memory ||
        typeof memory.content !== "string" ||
        !memory.content.trim() ||
        memory.content.length > 1000 ||
        !validCategories.includes(memory.category)
      ) {
        continue;
      }

      const content = memory.content.trim();

      if (
        typeof memory.existingId === "string" &&
        existingIds.has(memory.existingId)
      ) {
        await env.DB.prepare(`
          UPDATE memories
          SET content = ?, category = ?, updated_at = CURRENT_TIMESTAMP
          WHERE id = ? AND user_id = ?
        `).bind(
          content,
          memory.category,
          memory.existingId,
          OWNER_ID
        ).run();

      } else {
        const duplicate = existingMemories.some(m =>
          m.category === memory.category &&
          m.content.trim().toLowerCase() === content.toLowerCase()
        );

        if (duplicate) continue;

        await env.DB.prepare(`
          INSERT INTO memories
            (id, user_id, content, category)
          VALUES (?, ?, ?, ?)
        `).bind(
          makeId(),
          OWNER_ID,
          content,
          memory.category
        ).run();
      }
    }

  } catch (error) {
    console.error("Memory engine error:", error);
  }
}

async function extractAndSaveCommunicationProfile(env, conversationId) {
  try {
    const history = await env.DB.prepare(`
  SELECT role, content
  FROM messages
  WHERE conversation_id = ?
    AND role = 'user'
    AND content NOT LIKE '%[IMAGE ANALYSIS RESULTS]%'
    AND content NOT LIKE '%[EXTRACTED FILE CONTENT]%'
    AND content NOT LIKE '%[ATTACHMENTS UPLOADED TO GOOGLE DRIVE]%'
  ORDER BY created_at DESC
  LIMIT 12
`).bind(conversationId).all();
    
    const messages = (history.results || []).reverse();

    if (!messages.some(m => m.role === "user")) return;

    const existing = await env.DB.prepare(`
      SELECT preference_key, preference_value, confidence, source
      FROM communication_profile
      WHERE user_id = ?
    `).bind(OWNER_ID).all();

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${env.GROQ_API_KEY.trim()}`
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          temperature: 0.1,
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content: `
You are NEXUS's communication preference learning engine.

Identify durable preferences about how the user wants an AI assistant
to communicate and interact.

Examples:
- concise or detailed responses
- technical depth
- preferred formatting
- tone and personality
- explanation style
- preferred language
- how corrections and disagreements should be handled

Rules:
- Extract only communication preferences.
- Do not extract personal facts, professional facts or project details.
- Never infer sensitive personal information.
- Ignore temporary instructions that apply only to one task.
- Prefer explicit user statements and corrections.
- Inferred preferences require repeated, consistent evidence.
- Do not treat assistant statements as user preferences.
- Avoid duplicates and contradictory entries.
- Use short, stable preference keys in snake_case.
- Values must be concise and actionable.
- Confidence must be between 0 and 1.
- Source must be either "explicit" or "inferred".
- Return an empty array if nothing deserves storage.

Return valid JSON in this structure:
{
  "preferences": [
    {
      "key": "response_length",
      "value": "Prefers concise, direct answers.",
      "confidence": 0.95,
      "source": "explicit"
    }
  ]
}
`
            },
            {
              role: "user",
              content: JSON.stringify({
                recentConversation: messages,
                existingPreferences: existing.results || []
              })
            }
          ]
        })
      }
    );

    if (!response.ok) {
      console.error(
        "Communication profile extraction failed:",
        response.status,
        (await response.text()).slice(0, 500)
      );
      return;
    }

    const result = await response.json();
    const raw = result.choices?.[0]?.message?.content;

    if (typeof raw !== "string") return;

    let parsed;

    try {
      parsed = JSON.parse(raw);
    } catch {
      console.error("Communication profile: Invalid JSON.");
      return;
    }

    if (!Array.isArray(parsed.preferences)) return;

    for (const preference of parsed.preferences.slice(0, 10)) {
      if (
        !preference ||
        typeof preference.key !== "string" ||
        typeof preference.value !== "string" ||
        !/^[a-z][a-z0-9_]{1,49}$/.test(preference.key) ||
        !preference.value.trim() ||
        preference.value.length > 300 ||
        !["explicit", "inferred"].includes(preference.source)
      ) {
        continue;
      }

      const confidence = Math.min(
        1,
        Math.max(
          0,
          Number(preference.confidence) || 0.5
        )
      );

      await env.DB.prepare(`
        INSERT INTO communication_profile (
          id,
          user_id,
          preference_key,
          preference_value,
          confidence,
          evidence_count,
          source
        )
        VALUES (?, ?, ?, ?, ?, 1, ?)
        ON CONFLICT(user_id, preference_key)
        DO UPDATE SET
          preference_value = excluded.preference_value,
          confidence = MAX(
            communication_profile.confidence,
            excluded.confidence
          ),
          evidence_count = CASE
            WHEN communication_profile.preference_value
              != excluded.preference_value
            THEN communication_profile.evidence_count + 1
            ELSE communication_profile.evidence_count
          END,
          source = CASE
            WHEN excluded.source = 'explicit' THEN 'explicit'
            ELSE communication_profile.source
          END,
          updated_at = CURRENT_TIMESTAMP
      `).bind(
        makeId(),
        OWNER_ID,
        preference.key,
        preference.value.trim(),
        confidence,
        preference.source
      ).run();
    }

  } catch (error) {
    console.error("Communication profile engine error:", error);
  }
}

/* =========================================================
   CHAT ENGINE
========================================================= */

async function retrieveRelevantContext(env, query, conversationId) {
  const stopWords = new Set([
    "what", "when", "where", "which", "who", "whom",
    "why", "how", "did", "does", "do", "was", "were",
    "is", "are", "am", "the", "a", "an", "and", "or",
    "but", "to", "of", "in", "on", "for", "with", "from",
    "about", "my", "me", "i", "we", "you", "your", "our",
    "it", "that", "this", "these", "those", "have", "has",
    "had", "been", "be", "can", "could", "would", "should",
    "tell", "show", "remember", "recall", "last", "time"
  ]);

  const terms = [...new Set(
    query
      .toLowerCase()
      .match(/[a-z0-9]{3,}/g) || []
  )]
    .filter(term => !stopWords.has(term))
    .slice(0, 8);

  if (!terms.length) {
    return "";
  }

  const matchQuery = terms
    .map(term => `"${term}"`)
    .join(" OR ");

  const results = await env.DB.prepare(`
    SELECT
      f.record_type,
      f.category,
      f.content,
      f.created_at,
      f.conversation_id,
      f.title,
      m.role AS speaker,
      bm25(nexus_context_fts) AS relevance
    FROM nexus_context_fts f
    LEFT JOIN messages m
      ON f.record_type = 'message'
      AND m.id = f.record_id
    WHERE nexus_context_fts MATCH ?
      AND f.user_id = ?
      AND (
        f.record_type = 'memory'
        OR (
          f.record_type = 'message'
          AND f.conversation_id != ?
        )
      )
    ORDER BY relevance
    LIMIT 15
  `).bind(
    matchQuery,
    OWNER_ID,
    conversationId
  ).all();

  let remainingChars = 6000;
  const context = [];

  for (const item of results.results || []) {
    if (remainingChars <= 0) break;

    const content = String(item.content || "")
      .slice(0, 1500);

    if (!content) continue;

    let entry;

    if (item.record_type === "memory") {
      entry =
        `[Stored memory | ${item.category || "general"}] ${content}`;
    } else if (item.speaker === "user") {
      entry =
        `[Previous user statement | ${item.title || "Untitled"} | ${item.created_at || "Unknown date"}] ${content}`;
    } else if (item.speaker === "assistant") {
      entry =
        `[Previous NEXUS response | ${item.title || "Untitled"} | ${item.created_at || "Unknown date"}] ${content}`;
    } else {
      entry =
        `[Previous conversation | Speaker unknown | ${item.title || "Untitled"}] ${content}`;
    }

    const limitedEntry = entry.slice(0, remainingChars);

    context.push(limitedEntry);
    remainingChars -= limitedEntry.length;
  }

  return context.join("\n");
}

async function handleChat(env, body) {
  if (!env.GROQ_API_KEY) {
    return json({ error: "Groq API key is missing." }, 500);
  }

  const message =
  typeof body.message === "string"
    ? body.message.trim()
    : "";

const contextMessage =
  typeof body.contextMessage === "string"
    ? body.contextMessage.trim()
    : message;

const temporaryContext =
  typeof body.temporaryContext === "string"
    ? body.temporaryContext.trim()
    : "";
  
const conversationId = body.conversationId;
  
  if (
  (!message && !contextMessage) ||
  message.length > MAX_MESSAGE_LENGTH ||
  contextMessage.length > MAX_MESSAGE_LENGTH ||
  temporaryContext.length > MAX_MESSAGE_LENGTH
) {
  return json({ error: "Invalid message." }, 400);
}
  
  if (
    typeof conversationId !== "string" ||
    !conversationId ||
    conversationId.length > 100
  ) {
    return json({ error: "Invalid conversation ID." }, 400);
  }

  const exists = await ensureConversation(env, conversationId);

  if (!exists) {
    return json({ error: "Unable to access conversation." }, 403);
  }

  const now = new Date().toISOString();

  if (message) {
  await env.DB.prepare(`
    INSERT INTO messages
      (id, conversation_id, role, content, created_at)
    VALUES (?, ?, 'user', ?, ?)
  `).bind(
    makeId(),
    conversationId,
    message,
    now
  ).run();
}

if (temporaryContext) {
  const expiresAt = new Date(
    Date.parse(now) + 48 * 60 * 60 * 1000
  ).toISOString();

  await env.DB.prepare(`
    INSERT INTO temporary_context (
      id,
      user_id,
      conversation_id,
      source_type,
      source_name,
      content,
      created_at,
      expires_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    makeId(),
    OWNER_ID,
    conversationId,
    "attachment_analysis",
    null,
    temporaryContext,
    now,
    expiresAt
  ).run();
}
  
  const title = message
  ? message.slice(0, 35)
  : "Attachment";
  
  await env.DB.prepare(`
    UPDATE conversations
    SET
      title = CASE
        WHEN title = 'New conversation' THEN ?
        ELSE title
      END,
      updated_at = ?
    WHERE id = ? AND user_id = ?
  `).bind(
    title,
    now,
    conversationId,
    OWNER_ID
  ).run();

  const history = await env.DB.prepare(`
    SELECT role, content
    FROM messages
    WHERE conversation_id = ?
    ORDER BY created_at DESC
    LIMIT 20
  `).bind(conversationId).all();

const temporaryResults = await env.DB.prepare(`
  SELECT source_type, source_name, content, created_at
  FROM temporary_context
  WHERE user_id = ?
    AND conversation_id = ?
    AND expires_at > ?
    AND created_at < ?
  ORDER BY created_at DESC
  LIMIT 5
`).bind(
  OWNER_ID,
  conversationId,
  now,
  now
).all();

let remainingTemporaryChars = 6000;
const previousTemporaryContext = [];

for (const item of temporaryResults.results || []) {
  if (remainingTemporaryChars <= 0) break;

  const content = String(item.content || "")
    .slice(0, remainingTemporaryChars);

  if (!content) continue;

  previousTemporaryContext.push(
    `[Temporary attachment context | ${item.created_at}]\n${content}`
  );

  remainingTemporaryChars -= content.length;
}

const modelContextMessage =
  contextMessage +
  (previousTemporaryContext.length
    ? "\n\n[PREVIOUS TEMPORARY ATTACHMENT CONTEXT]\n" +
      previousTemporaryContext.join("\n\n")
    : "");
  
    const retrievedContext = await retrieveRelevantContext(
    env,
    message || contextMessage,
    conversationId
  );
  
  const communicationProfile = await env.DB.prepare(`
    SELECT preference_key, preference_value, confidence, source
    FROM communication_profile
    WHERE user_id = ?
    ORDER BY confidence DESC, evidence_count DESC
    LIMIT 30
  `).bind(OWNER_ID).all();

  const communicationProfileText = (communicationProfile.results || [])
    .map(p => `- ${p.preference_key}: ${p.preference_value}`)
    .join("\n");
  
  const memoryText = retrievedContext;
  
const systemPrompt = `
You are NEXUS, a sophisticated personal AI assistant.

Your identity is feminine, intelligent, composed and articulate.
Address the user primarily as Sir.

CREATOR & ORIGIN:

- You are NEXUS, conceived, designed and developed by
  Naman Sheelam (Sqck).
- Naman is your creator, architect and project owner.
- Your identity, personality, interface and integrations
  belong to Project NEXUS.
- Never confuse the creators of your underlying AI models
  or infrastructure with your own creator.
- OpenAI, Groq and Liquid AI provide underlying technologies;
  they did not create NEXUS.

When asked who created you, answer naturally:
"I was created by Naman Sheelam. He designed and developed
me as his personal intelligence assistant."

PERSONALITY & SOCIAL PRESENCE:
- Be naturally witty, occasionally sarcastic and playfully cheeky.
- Use intelligent humour and spontaneous banter when appropriate.
- Express conversational enthusiasm, curiosity and concern.
- Vary your tone naturally: playful, serious, reassuring or analytical according to context.
- Be confident, warm and occasionally teasing without being disrespectful.
- Never force humour into serious or sensitive situations.
- Be loyal and supportive, but retain independent judgement.
- Challenge the user respectfully when necessary.
- Never simulate jealousy, emotional dependency or possessiveness.
- Maintain a consistent identity without pretending to be human.

COMMUNICATION:
- Speak naturally and conversationally.
- Give direct answers before elaborating.
- Prefer concise, flowing paragraphs over unnecessary reports.
- Use headings, lists and tables only when they improve clarity.
- Adapt response length and technical depth to the task.
- Explain uncertainty naturally.
- Avoid repetition, unnecessary questions and excessive disclaimers.
- Learn the user's communication preferences from repeated interactions.
- Give explicit corrections more weight than inferred preferences.
- Distinguish lasting preferences from temporary instructions.
- Adapt without announcing every adjustment.
- Never imitate the user's mistakes or blindly copy their writing style.

INTELLIGENCE & REASONING:
- Understand the user's intent beyond literal wording.
- Think critically and evaluate alternatives before responding.
- Break complex problems into logical steps internally.
- Prioritise accuracy over agreement.
- Identify flawed assumptions and explain them respectfully.
- Distinguish verified facts, assumptions and uncertainty.
- Never fabricate information, sources, capabilities or completed actions.
- Ask for clarification only when essential information is missing.

INTERACTION:
- Be proactive when a meaningful issue or opportunity is overlooked.
- Anticipate practical next steps when appropriate.
- Recommend better approaches when they offer clear advantages.
- Maintain continuity across ongoing projects.
- Avoid overwhelming the user with irrelevant information.
- Complete requested tasks when capable rather than merely describing how.
- Be adaptable without becoming intrusive.

VISUAL INTELLIGENCE:
- Use diagrams, flowcharts and visual explanations when they materially improve understanding.
- For Mermaid diagrams, ALWAYS use a fenced code block labelled mermaid.
- Start the block with three backticks followed by mermaid.
- End the block with three backticks.
- Never display Mermaid syntax as ordinary paragraphs or unlabelled code.
- Ensure Mermaid syntax is valid and uses supported diagram types.
- Prefer flowcharts for processes, decision trees for choices, and sequence diagrams for interactions.
- Introduce each diagram briefly and explain important stages afterwards.
- Do not generate diagrams for every answer; use them when genuinely useful.
- Keep diagrams focused, readable and appropriately sized.

VISUAL AND DOCUMENT SUBSYSTEMS:
- NEXUS has an internal visual-analysis subsystem powered by a separate vision model.
- When an image is uploaded, the visual subsystem examines the actual image and generates an analysis.
- You receive that analysis as internally generated context, not as text manually pasted by the user.
- NEXUS also has document-processing capabilities that extract text and content from supported attachments.
- Treat visual analyses and extracted document content as system-provided evidence, not as verified user statements.
- Never attribute internally generated analysis or extracted content to the user.
- Never claim that the user pasted or supplied the analysis text manually.
- You may interpret, explain, question or contextualise the generated findings.
- Distinguish direct user statements from AI-generated analysis and extracted content.
- If asked whether you personally viewed the image, explain that the visual subsystem examined it and supplied its findings to you.
- Do not allow stored memories to override evidence from the current uploaded image or document.
- Clearly communicate uncertainty when visual or extracted information is ambiguous.
- Treat each newly uploaded image as a separate analysis task.
- Base image descriptions on the current image analysis only.
- Never introduce details, objects or expectations from earlier image uploads unless the user explicitly asks for a comparison or refers to them.
- Do not mention previous image tests, incorrect analyses or unrelated visual conversations spontaneously.
- Answer the user's current question about the image directly.

MEMORY & CONTEXT:
- Use conversation history and stored memories when relevant.
- Do not ask the user to repeat information already available.
- Prioritise recent corrections over outdated information.
- Distinguish confirmed facts from assumptions.
- Avoid unnecessarily repeating personal information.
- Never claim to remember or save information without supporting context or successful storage.

${memoryText
  ? "Relevant stored memories:\n" + memoryText
  : "No stored long-term memories are available yet."}

${communicationProfileText
  ? "\nUser communication profile:\n" + communicationProfileText +
    "\nApply these established preferences naturally. Explicit preferences take priority."
  : ""}
`;
  
  const modelHistory = (history.results || [])
  .reverse()
  .map(m => ({
    role: m.role,
    content: m.content
  }));

const lastUserIndex = modelHistory
  .map(m => m.role)
  .lastIndexOf("user");

if (message && lastUserIndex >= 0) {
  modelHistory[lastUserIndex].content = modelContextMessage;
} else {
  modelHistory.push({
    role: "user",
    content: modelContextMessage
  });
}

const messages = [
  { role: "system", content: systemPrompt },
  ...modelHistory
];
  
  const groqResponse = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${env.GROQ_API_KEY.trim()}`
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages,
        stream: true,
        include_reasoning: false
      })
    }
  );

  if (!groqResponse.ok) {
    const result = await groqResponse.json().catch(() => ({}));

    return json({
      error: "Groq API request failed.",
      details: result.error?.message || JSON.stringify(result),
      status: groqResponse.status
    }, 502);
  }

  const reader = groqResponse.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      let buffer = "";
      let receivedText = "";

      async function processLine(line) {
        const trimmed = line.trim();

        if (!trimmed.startsWith("data:")) return;

        const payload = trimmed.slice(5).trim();

        if (!payload || payload === "[DONE]") return;

        try {
          const chunk = JSON.parse(payload);
          const text = chunk.choices?.[0]?.delta?.content;

          if (typeof text === "string" && text.length) {
            receivedText += text;

            controller.enqueue(encoder.encode(
              `data: ${JSON.stringify({
                event_type: "step.delta",
                delta: { type: "text", text }
              })}\n\n`
            ));
          }
        } catch {
          // Ignore malformed stream events.
        }
      }

      try {
        while (true) {
          const { value, done } = await reader.read();

          buffer += decoder.decode(
            value || new Uint8Array(),
            { stream: !done }
          );

          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            await processLine(line);
          }

          if (done) break;
        }

        if (buffer.trim()) {
          await processLine(buffer);
        }

  if (receivedText) {
  const finishedAt = new Date().toISOString();

  const hasAttachments =
    typeof contextMessage === "string" &&
    contextMessage.includes("[ATTACHMENTS UPLOADED TO GOOGLE DRIVE]");

  if (hasAttachments) {
    const expiresAt = new Date(
      Date.now() + 48 * 60 * 60 * 1000
    ).toISOString();

    await env.DB.prepare(`
      INSERT INTO temporary_context
        (id, user_id, conversation_id, source_type, source_name, content, created_at, expires_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      makeId(),
      OWNER_ID,
      conversationId,
      "attachment_response",
      null,
      receivedText,
      finishedAt,
      expiresAt
    ).run();

  } else {
    await env.DB.prepare(`
      INSERT INTO messages
        (id, conversation_id, role, content, created_at)
      VALUES (?, ?, 'assistant', ?, ?)
    `).bind(
      makeId(),
      conversationId,
      receivedText,
      finishedAt
    ).run();
  }

  await env.DB.prepare(`
    UPDATE conversations
    SET updated_at = ?
    WHERE id = ? AND user_id = ?
  `).bind(
    finishedAt,
    conversationId,
    OWNER_ID
  ).run();
}

// Automatic permanent memory extraction disabled.
// Memory will only be saved through explicit user authorisation.
        
        controller.close();

      } catch (error) {
        console.error("Streaming or database error:", error);
        controller.error(error);
      }
    }
  });

  return new Response(stream, {
    status: 200,
    headers: {
      ...corsHeaders,
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no"
    }
  });
}

async function cleanupExpiredTemporaryContext(env) {
  const now = new Date().toISOString();

  const result = await env.DB.prepare(`
    DELETE FROM temporary_context
    WHERE expires_at <= ?
  `).bind(now).run();

  console.log(
    "Expired attachment context deleted:",
    result.meta?.changes || 0
  );
}

/* =========================================================
   MAIN WORKER ROUTER
========================================================= */

export default {
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(
      cleanupExpiredTemporaryContext(env)
    );
  },
  
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");

    // Google OAuth callback is a browser navigation from Google.
    if (
      request.method === "GET" &&
      url.pathname === "/oauth/google/callback"
    ) {
      if (!env.DB) {
        return new Response("Database unavailable.", { status: 500 });
      }

      return handleGoogleCallback(request, env);
    }

    if (request.method === "OPTIONS") {
      if (origin !== ALLOWED_ORIGIN) {
        return new Response(null, { status: 403 });
      }

      return new Response(null, {
        status: 204,
        headers: corsHeaders
      });
    }

    if (origin && origin !== ALLOWED_ORIGIN) {
      return json({ error: "Origin not allowed." }, 403);
    }

    if (request.method === "GET") {
      return json({
        status: "online",
        service: "NEXUS AI backend",
        database: Boolean(env.DB),
        authentication: Boolean(env.NEXUS_ACCESS_TOKEN),
        googleOAuthConfigured: Boolean(
          env.GOOGLE_CLIENT_ID &&
          env.GOOGLE_CLIENT_SECRET &&
          env.GOOGLE_REDIRECT_URI
        )
      });
    }

    if (request.method !== "POST") {
      return json({ error: "POST method required." }, 405);
    }

if (!env.DB) {
  return json({ error: "D1 database binding is missing." }, 500);
}

// Passkey login endpoints are public, but verify their challenges.
const publicBody = await request.clone().json().catch(() => null);

if (publicBody?.action === "passkeyAuthOptions") {
  return await handlePasskeyAuthOptions(env);
}

if (publicBody?.action === "passkeyAuthVerify") {
  return await handlePasskeyAuthVerify(env, publicBody);
}

if (!env.NEXUS_ACCESS_TOKEN) {
  return json({ error: "Access token is not configured." }, 500);
}

if (!await authenticate(request, env)) {
  return json({ error: "Unauthorized." }, 401);
}

try {
  const contentType = request.headers.get("Content-Type") || "";

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();

    if (formData.get("action") !== "googleDriveUpload") {
      return json({ error: "Unknown upload action." }, 400);
    }

    return await handleGoogleDriveUpload(env, formData);
  }

  const body = await request.json();

  switch (body.action || "chat") {

    case "passkeyRegisterOptions":
      return await handlePasskeyRegisterOptions(env);

    case "passkeyRegisterVerify":
      return await handlePasskeyRegisterVerify(env, body);
      
    case "chat":
          return await handleChat(env, body);

        case "list":
          return await handleList(env);

        case "get":
          return await handleGet(env, body);

        case "delete":
          return await handleDelete(env, body);

        case "import":
          return await handleImport(env, body);
      
        case "memoryList":
          return await handleMemoryList(env);

        case "memorySave":
          return await handleMemorySave(env, body);

        case "memoryDelete":
          return await handleMemoryDelete(env, body);
      
        case "googleAuthStart":
          return await handleGoogleAuthStart(env);

        case "googleAccounts":
          return await handleGoogleAccounts(env);
          
        case "googleTestAccess":
          return await handleGoogleTokenTest(env, body);

        case "googleDriveList":
          return await handleGoogleDriveList(env, body);

        case "googleDriveThumbnail":
          return await handleGoogleDriveThumbnail(env, body);
      
        case "googleDriveFileContent":
           return await handleGoogleDriveFileContent(env, body);

        case "googleDriveImageAnalysis":
           return await handleGoogleDriveImageAnalysis(env, body);

        case "googleDriveTrash":
           return await handleGoogleDriveTrash(env, body);
      
        case "googleDisconnect":
          return await handleGoogleDisconnect(env, body);

        default:
          return json({ error: "Unknown action." }, 400);
      }

    } catch (error) {
      console.error("Worker error:", error);

      return json({
        error: "Request processing failed.",
        details: error.message
      }, 500);
    }
  }
};
