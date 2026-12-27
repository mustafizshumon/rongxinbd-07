/* Root-level static app bootstrap: run after all ordered deferred modules load. */
(function () {
  "use strict";
  function startRongxin() {
    const root = document.getElementById("solid-root");
    if (!root) return;
    if (typeof window.render !== "function" || typeof window.RongxinApp !== "function") {
      root.innerHTML = '<div class="runtime-error" role="alert">Rongxin could not start. Please check the local project files and refresh.</div>';
      console.error("Rongxin bootstrap: runtime or app module missing.");
      return;
    }
    try { window.render(window.RongxinApp, root);
      // Solid's first render creates the data-image-key nodes. Hydrate only
      // after those nodes exist (DOMContentLoaded can run before this render).
      if (typeof window.RongxinHydrateImages === "function") {
        window.RongxinHydrateImages();
        requestAnimationFrame(() => window.RongxinHydrateImages());
      } }
    catch (error) {
      console.error("Rongxin bootstrap error:", error);
      root.innerHTML = '<div class="runtime-error" role="alert">Rongxin failed to initialize. Check the browser console for details.</div>';
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startRongxin, { once: true });
  else startRongxin();
})();
