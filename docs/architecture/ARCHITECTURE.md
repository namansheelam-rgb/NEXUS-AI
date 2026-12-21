# NEXUS AI — System Architecture

## 1. Repository structure

```text
NEXUS-AI/
├── assets/
│   └── images/
│       ├── nexus-logo.png
│       └── nexus-avatar.gif
├── backend/
│   └── worker.js
├── frontend/
│   ├── scripts/
│   │   ├── config.js
│   │   ├── auth.js
│   │   ├── services.js
│   │   ├── core-animation.js
│   │   ├── profile.js
│   │   ├── drive.js
│   │   ├── settings.js
│   │   ├── attachments.js
│   │   ├── history.js
│   │   ├── chat.js
│   │   ├── app.js
│   │   └── files-window.js
│   └── styles/
│       ├── base.css
│       ├── layout.css
│       ├── chat.css
│       ├── settings.css
│       ├── files.css
│       └── responsive.css
├── docs/
│   └── architecture/
├── index.html
├── package.json
├── package-lock.json
└── wrangler.jsonc
```

## 2. Frontend responsibilities

### Stylesheets

| File | Responsibility |
|---|---|
| base.css | Theme variables and foundational styling |
| layout.css | Sidebar and main interface layout |
| chat.css | Chat messages and composer |
| settings.css | Profile and settings interface |
| files.css | Files workspace and Drive presentation |
| responsive.css | Responsive layouts and window behaviour |

### JavaScript

| File | Responsibility |
|---|---|
| config.js | Configuration and constants |
| auth.js | Passkey authentication and session handling |
| services.js | Worker requests, uploads and document extraction |
| core-animation.js | LiquidCore animation |
| profile.js | DOM references and profile functionality |
| drive.js | Google Drive file operations |
| settings.js | Google account connection, memories and settings navigation |
| attachments.js | Attachment selection and previews |
| history.js | Conversation storage and history rendering |
| chat.js | Markdown rendering, messages and streaming |
| app.js | Event listeners and application initialisation |
| files-window.js | Files window controls, dragging and resizing |

## 3. Backend

`backend/worker.js` contains the Cloudflare Worker backend.

It handles backend requests, authentication, Google integration, AI operations and persistent data.

Keep frontend presentation concerns separate from backend business logic.

## 4. Assets

Store shared visual assets under `assets/`.

Use relative paths when referencing local assets. Avoid depending on files hosted on a separate branch or repository URL when a local copy is available.

## 5. Maintenance rules

- Preserve the established script loading order.
- Do not convert classic scripts to ES modules without a deliberate migration.
- Keep shared global dependencies in mind when moving functions.
- Preserve existing DOM IDs unless all references are updated.
- Avoid changing backend behaviour during frontend-only refactors.
- Keep CSS responsibilities separated.
- Do not introduce UI changes as part of structural maintenance.
- Test syntax, paths and application functionality after significant changes.

## 6. Current architecture status

The frontend has been separated into individual CSS and JavaScript files. Temporary source backups were retained locally during validation and were not committed to the repository.

The React migration prototype is separate and is not part of this architecture.
