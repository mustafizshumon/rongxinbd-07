# Changelog

## V5.4.3 — 2026-12-27
- Fixed image hydration timing: bootstrap now hydrates after Solid initial render.
- Added DOM MutationObserver + animation-frame retry for dynamically inserted image nodes.
- Maintains flat root folder, local bundled images, and existing page content/layout.

HANGELOG — Rongxin V5.4.1

- Replaced the Homepage Hero Main image with the latest corrected coordinated mannequin/sourcing image.
- Added a versioned image filename (`hero-main-v5.4.1.webp`) to avoid old browser/CDN cache reuse.
- Updated image registry, hero preload, Open Graph image and Twitter image references.
- Kept all existing site text, content, section order, styling, navigation, and other image assets unchanged.
- Root-only flat deployment; no subfolders, Vite, npm build, or server-side framework required.
- Ran static asset/path checks, JavaScript syntax checks, image decoding/dimension checks, and ZIP CRC verification.
- Remote live-browser rendering is not available from this offline packaging check; deploy and inspect in a browser once uploaded.

## V5.4.2 — Hero Image Hydration Fix
- Added image-loader.js to hydrate all `data-image-key` photo elements after modular render.
- Hero main/detail backgrounds now receive resolved WebP/SVG assets instead of remaining empty.
- Added native IMG source hydration and fallback behavior for image elements.
- Kept the flat root structure, existing content, copy, sections, and layout.
