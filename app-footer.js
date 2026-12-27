/* Footer and site-wide closing information. */
(function () {
  "use strict";
  window.RongxinAppParts = window.RongxinAppParts || {};
  window.RongxinAppParts.footer = function (ctx) {
    const {A}=ctx;
    return A("footer",{class:"footer"},A("div",{class:"container-wide footer-main"},
      A("a",{href:"#home",class:"brand footer-brand"},A("img",{src:"./rongxin-mark.png",alt:"Rongxin emblem",class:"brand-mark"}),A("span",{class:"brand-name"},A("strong",{},"RONGXIN INTERNATIONAL TRADING COMPANY LIMITED"))),
      A("p",{},"Connecting buyers, products and responsible sourcing opportunities."),
      A("div",{class:"footer-links"},A("a",{href:"#about","data-nav-key":"about"},"About"),A("a",{href:"#products","data-nav-key":"products"},"Products"),A("a",{href:"#services","data-nav-key":"services"},"Services"),A("a",{href:"#network","data-nav-key":"network"},"Network"),A("a",{href:"#quality","data-nav-key":"quality"},"Quality"),A("a",{href:"#resources","data-nav-key":"resources"},"Resources"),A("a",{href:"#contact","data-nav-key":"contact"},"Contact"))
    ),A("div",{class:"container-wide footer-bottom"},A("span",{},"© "+new Date().getFullYear()+" Rongxin International Trading Company Limited. All rights reserved."),A("span",{},"Bangladesh · Global Trade")));
  };
})();
