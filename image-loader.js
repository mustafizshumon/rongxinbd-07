/* RONGXIN V5.4.2 — explicit image hydration for modular static app.
   Applies local photo assets to background-image blocks and native img elements.
   All files remain in the flat web root. */
(function () {
  "use strict";
  let active = false;
  let queued = false;
  async function hydrateImages() {
    if (!window.RongxinResolveImage || active) return;
    active = true;
    try {
      const nodes = document.querySelectorAll("[data-image-key]");
      await Promise.all(Array.from(nodes, async (node) => {
        const key = node.getAttribute("data-image-key");
        const url = await window.RongxinResolveImage(key);
        const fallback = window.RongxinImageFallbacks && window.RongxinImageFallbacks[key];
        if (node instanceof HTMLImageElement) {
          if (url) {
            node.src = url;
            node.onerror = function () {
              if (fallback && node.src !== new URL(fallback, document.baseURI).href) {
                node.onerror = null;
                node.src = fallback;
              }
            };
          } else if (fallback) {
            node.src = fallback;
          }
          node.classList.remove("image-loading");
        } else {
          node.style.backgroundImage = url ? `url("${url}")` : (fallback ? `url("${fallback}")` : "none");
          node.style.backgroundSize = "cover";
          node.style.backgroundPosition = "center";
          node.style.backgroundRepeat = "no-repeat";
          node.classList.remove("image-loading");
          if (!url && fallback) node.setAttribute("data-image-fallback", "true");
        }
      }));
    } finally {
      active = false;
    }
  }
  window.RongxinHydrateImages = hydrateImages;
  // Initial DOM may be empty because Solid renders later in boot.js.
  document.addEventListener("DOMContentLoaded", hydrateImages, { once: true });
  // Also hydrate when modules/components add image nodes after initial load.
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      hydrateImages();
    });
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
