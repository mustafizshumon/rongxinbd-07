/* Inquiry modal and form. Existing labels, wording and mailto behavior retained. */
(function () {
  "use strict";
  window.RongxinAppParts = window.RongxinAppParts || {};
  window.RongxinAppParts.inquiry = function (ctx) {
    const {A,icon,Show,modal,setModal,form,update,submit}=ctx;
    return A(Show,{when:()=>modal()},A("div",{class:"modal-backdrop",onClick:e=>{if(e.target===e.currentTarget)setModal(false)}},
      A("div",{class:"inquiry-modal",role:"dialog","aria-modal":"true","aria-labelledby":"inquiry-title"},
        A("button",{class:"modal-close","aria-label":"Close inquiry form",onClick:()=>setModal(false)},icon("x","w-5 h-5")),
        A("div",{class:"eyebrow"},A("span",{class:"eyebrow-line"}),"START A PROJECT"),
        A("h2",{id:"inquiry-title"},"Business ",A("em",{},"Inquiry")),
        A("p",{},"Tell us a little about your requirement. Your email app will open with the details ready to send."),
        A("form",{onSubmit:submit,class:"inquiry-form"},
          A("label",{},"Your name",A("input",{required:true,value:form().name,onInput:e=>update("name",e.currentTarget.value),placeholder:"Full name"})),
          A("label",{},"Business email",A("input",{required:true,type:"email",value:form().email,onInput:e=>update("email",e.currentTarget.value),placeholder:"name@company.com"})),
          A("label",{},"Company",A("input",{value:form().company,onInput:e=>update("company",e.currentTarget.value),placeholder:"Company name"})),
          A("label",{},"Product / Category",A("input",{value:form().product,onInput:e=>update("product",e.currentTarget.value),placeholder:"e.g. Men's denim"})),
          A("label",{class:"full-field"},"Your requirement",A("textarea",{required:true,rows:4,value:form().message,onInput:e=>update("message",e.currentTarget.value),placeholder:"Product details, quantity, target market, timeline..."})),
          A("button",{class:"btn btn-primary full-field justify-center",type:"submit"},"Continue to Email",icon("send","w-4 h-4"))
        ),
        A("small",{class:"modal-footnote"},"No online data is stored by this demo form.")
      )
    ));
  };
})();
