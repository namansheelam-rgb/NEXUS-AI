let accessTokenPromise = null;

function getLegacyToken() {
  let token = sessionStorage.getItem(TOKEN_KEY);

  if (!token) {
    token = prompt("Enter your NEXUS recovery access token:");

    if (!token || !token.trim()) {
      throw new Error("NEXUS authentication was cancelled.");
    }

    token = token.trim();
    sessionStorage.setItem(TOKEN_KEY, token);
  }

  return token;
}

function bufferToBase64URL(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function base64URLToBuffer(value) {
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

async function publicPasskeyRequest(payload) {
  const response = await fetch(WORKER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      result.error || "Passkey authentication failed."
    );

    error.status = response.status;
    throw error;
  }

  return result;
}

function serializeRegistrationCredential(credential) {
  return {
    id: credential.id,
    rawId: bufferToBase64URL(credential.rawId),
    type: credential.type,
    response: {
      attestationObject: bufferToBase64URL(
        credential.response.attestationObject
      ),
      clientDataJSON: bufferToBase64URL(
        credential.response.clientDataJSON
      ),
      transports: credential.response.getTransports
        ? credential.response.getTransports()
        : []
    },
    clientExtensionResults: credential.getClientExtensionResults()
  };
}

function serializeAuthenticationCredential(credential) {
  return {
    id: credential.id,
    rawId: bufferToBase64URL(credential.rawId),
    type: credential.type,
    response: {
      authenticatorData: bufferToBase64URL(
        credential.response.authenticatorData
      ),
      clientDataJSON: bufferToBase64URL(
        credential.response.clientDataJSON
      ),
      signature: bufferToBase64URL(
        credential.response.signature
      ),
      userHandle: credential.response.userHandle
        ? bufferToBase64URL(credential.response.userHandle)
        : null
    },
    clientExtensionResults: credential.getClientExtensionResults()
  };
}

async function registerFirstPasskey() {
  if (!window.PublicKeyCredential || !navigator.credentials) {
    throw new Error(
      "This browser does not support passkey registration."
    );
  }

  const legacyToken = getLegacyToken();

  const optionsResponse = await fetch(WORKER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + legacyToken
    },
    body: JSON.stringify({
      action: "passkeyRegisterOptions"
    })
  });

  const optionsData = await optionsResponse.json().catch(() => ({}));

  if (!optionsResponse.ok) {
    throw new Error(
      optionsData.error || "Unable to start passkey registration."
    );
  }

  const options = optionsData.options;

  options.challenge = base64URLToBuffer(options.challenge);
  options.user.id = base64URLToBuffer(options.user.id);

  if (options.excludeCredentials) {
    options.excludeCredentials = options.excludeCredentials.map(item => ({
      ...item,
      id: base64URLToBuffer(item.id)
    }));
  }

  const credential = await navigator.credentials.create({
    publicKey: options
  });

  if (!credential) {
    throw new Error("Passkey registration was cancelled.");
  }

  const verifyResponse = await fetch(WORKER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + legacyToken
    },
    body: JSON.stringify({
      action: "passkeyRegisterVerify",
      challengeId: optionsData.challengeId,
      response: serializeRegistrationCredential(credential)
    })
  });

  const verifyResult = await verifyResponse.json().catch(() => ({}));

  if (!verifyResponse.ok || !verifyResult.success) {
    throw new Error(
      verifyResult.error || "Passkey registration failed."
    );
  }

  return true;
}

async function loginWithPasskey() {
  if (!window.PublicKeyCredential || !navigator.credentials) {
    throw new Error(
      "Passkeys are not supported in this browser."
    );
  }

  const optionsData = await publicPasskeyRequest({
    action: "passkeyAuthOptions"
  });

  const options = optionsData.options;

  options.challenge = base64URLToBuffer(options.challenge);

  if (options.allowCredentials) {
    options.allowCredentials = options.allowCredentials.map(item => ({
      ...item,
      id: base64URLToBuffer(item.id)
    }));
  }

  const credential = await navigator.credentials.get({
    publicKey: options
  });

  if (!credential) {
    throw new Error("Passkey authentication was cancelled.");
  }

  const result = await publicPasskeyRequest({
    action: "passkeyAuthVerify",
    challengeId: optionsData.challengeId,
    response: serializeAuthenticationCredential(credential)
  });

  if (!result.sessionToken) {
    throw new Error("The server did not issue a session.");
  }

  localStorage.setItem(SESSION_KEY, result.sessionToken);

  return result.sessionToken;
}

async function getAccessToken() {
  const existingSession = localStorage.getItem(SESSION_KEY);

  if (existingSession) {
    return existingSession;
  }

  // Reuse recovery token if already provided.
  const recoveryToken = sessionStorage.getItem(TOKEN_KEY);

  if (recoveryToken) {
    return recoveryToken;
  }

  // Prevent simultaneous authentication prompts.
  if (!accessTokenPromise) {
    accessTokenPromise = (async () => {
      try {
        return await loginWithPasskey();
      } catch (error) {
        if (error.status === 404) {
          await registerFirstPasskey();
          return await loginWithPasskey();
        }

        console.warn("Passkey login unavailable:", error.message);

        return getLegacyToken();
      }
    })().finally(() => {
      accessTokenPromise = null;
    });
  }

  return accessTokenPromise;
}

async function workerRequest(payload) {
  let token = await getAccessToken();

  let response = await fetch(WORKER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify(payload)
  });

  if (response.status === 401) {
    localStorage.removeItem(SESSION_KEY);

    token = await getAccessToken();

    response = await fetch(WORKER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify(payload)
    });
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));

    throw new Error(
      error.details || error.error || "Server error: " + response.status
    );
  }

  // Start cloud history sync after successful authentication
  // and avoid recursive sync requests.
  if (
    !["list", "get", "import", "delete"].includes(payload.action) &&
    typeof syncConversationHistory === "function"
  ) {
    syncConversationHistory().catch(error => {
      console.error("History synchronisation failed:", error);
    });
  }

  return response;
}

