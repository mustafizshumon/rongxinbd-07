# Rongxin V5.3.5 — Flat Root, Static Local Server

All files are in one root directory. No subfolders.

Upload/extract every file together into the local server document root (or public_html), then open index.html through HTTP. Do not open as file:// because category settings use same-origin fetch.

No Vite, Node.js, npm, bundler, CDN, or build step is needed to serve this static package. `runtime.js` is a local compatibility renderer used by the existing modular UI. `App.jsx` and `main.jsx` remain source/reference files but are not browser-executed uncompiled JSX.

V5.3.1 had literal backslash-n text between script tags, missing stylesheet reference, no runtime mount call, and broken `/src/main.jsx` reference after flattening. V5.3.2 fixes these.

QA: Run `node qa-check.mjs` in the project root. Static checks passed for this release. Browser visual/interaction and live-hosting tests were not run; smoke-test navigation, mobile menu, inquiry form and PDF after deployment.

## Favicon deployment note
Upload `index.html` and all favicon files together to the same document-root folder. After upload, open the live homepage and test `/favicon.ico?v=5.3.5` directly. If the old globe remains, clear the browser site cache or test in a private window; verify the host is serving the new index.html and icon file, not an older deployment/cache.
