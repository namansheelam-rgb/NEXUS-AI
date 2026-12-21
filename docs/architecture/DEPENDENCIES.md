# NEXUS AI — Dependencies and Execution Order

## 1. JavaScript execution model

The frontend currently uses classic browser scripts.

The scripts share global variables and functions. Their order in `index.html` is therefore significant.

## 2. Required script order

1. `config.js`
2. `auth.js`
3. `services.js`
4. `core-animation.js`
5. `profile.js`
6. `drive.js`
7. `settings.js`
8. `attachments.js`
9. `history.js`
10. `chat.js`
11. `app.js`
12. `files-window.js`

Do not reorder these scripts casually. Later scripts may depend on functions, constants or DOM references established by earlier scripts.

## 3. Stylesheet order

The stylesheets are loaded in this order:

1. `base.css`
2. `layout.css`
3. `chat.css`
4. `settings.css`
5. `files.css`
6. `responsive.css`

The order preserves the original stylesheet cascade. Keep it stable unless the cascade is deliberately reviewed.

## 4. External frontend libraries

The HTML entry point loads these browser libraries:

- Marked — Markdown parsing.
- DOMPurify — HTML sanitisation.
- Mermaid — diagram rendering.

Other libraries, including PDF.js and document-processing dependencies, are loaded where required by application functionality.

## 5. Backend communication

Frontend requests use the configured `WORKER_URL` in `config.js`.

The production Worker has an allowed-origin policy. A local Codespaces preview uses a different origin and may be rejected by CORS.

Do not change backend CORS settings merely to make a temporary preview work. Test production-origin behaviour separately.

## 6. Authentication

Authentication functions are located in `auth.js`.

The frontend relies on the WebAuthn browser APIs and the backend's passkey endpoints. Preserve the existing request and session flow when modifying authentication.

## 7. Safe modification procedure

Before changing script order or moving shared functions:

1. Identify all callers and global dependencies.
2. Check whether later scripts rely on the function or variable.
3. Preserve classic-script scope unless an explicit module migration is planned.
4. Run JavaScript syntax checks.
5. Check HTML asset and script references.
6. Test the affected functionality in the browser.
