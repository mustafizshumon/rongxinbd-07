/* Main content composition: all existing page sections and their order retained. */
(function () {
  "use strict";
  window.RongxinAppParts = window.RongxinAppParts || {};
  window.RongxinAppParts.main = function (ctx) {
    const {A}=ctx;
    return A("main",{id:"main-content"},
      RongxinModules.hero(ctx), RongxinModules.trust_strip(ctx), RongxinModules.about(ctx),
      RongxinModules.products(ctx), RongxinModules.services(ctx), RongxinModules.capabilities(ctx),
      RongxinModules.network(ctx), RongxinModules.quality(ctx), RongxinModules.markets(ctx),
      RongxinModules.sustainability(ctx), RongxinModules.resources(ctx), RongxinModules.faq(ctx),
      RongxinModules.why_us(ctx), RongxinModules.cta_section(ctx), RongxinModules.contact(ctx)
    );
  };
})();
