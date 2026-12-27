/* Application root: small orchestration layer, no legacy monolith. */
(function () {
  "use strict";
  function App(){
    const state=RongxinAppParts.createState();
    const ctx={A,icon,products,services,capabilities,shown:state.shown,openInquiry:state.openInquiry,go:state.go,
      menu:state.menu,setMenu:state.setMenu,modal:state.modal,setModal:state.setModal,
      form:state.form,update:state.update,submit:state.submit,Show};
    return A("div",{class:"min-h-screen overflow-hidden"},
      A("a",{class:"skip-link",href:"#main-content"},"Skip to main content"),
      RongxinAppParts.header(ctx), RongxinAppParts.main(ctx), RongxinAppParts.footer(ctx), RongxinAppParts.inquiry(ctx)
    );
  }
  window.RongxinApp=App;
})();
