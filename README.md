# Tokenmarkting frontend

Sub2API frontend with a bright warm theme, local branding, and public announcements.

- Upstream project: [Wei-Shaw/sub2api](https://github.com/Wei-Shaw/sub2api/tree/9494105c7e350937a61bd78b3f913a5a10867f58)
- Local source revision: \`8356c0cb4767beb520951c1b65b6671c35c238ad\`
- This repository contains the full editable frontend. A separate Sub2API backend is required; it is not deployed by this repository.
- No environment credentials or local databases are included.

## Run locally

Use Node.js and pnpm, then:

\`\`\`sh
cd frontend
pnpm install --frozen-lockfile
VITE_DEV_PROXY_TARGET=http://127.0.0.1:18080 VITE_DEV_TYPECHECK=0 pnpm dev -- --host 127.0.0.1
\`\`\`

In PowerShell, set \`$env:VITE_DEV_PROXY_TARGET\` and \`$env:VITE_DEV_TYPECHECK\` before running pnpm.
The target must be the URL of your own Sub2API backend. For production, build this frontend with the matching upstream backend or proxy requests to your existing backend.
