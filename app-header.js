/* Responsive utility strip and navigation header. */
(function () {
  "use strict";
  window.RongxinAppParts = window.RongxinAppParts || {};
  window.RongxinAppParts.header = function (ctx) {
    const {A,icon,menu,setMenu,go,openInquiry}=ctx;
    return A("div",{},
      A("div",{class:"topline"},A("div",{class:"container-wide utility-wrap"},
        A("a",{href:"#home",class:"utility-brand",onClick:e=>{e.preventDefault();go("home")}},
          A("img",{src:"./rongxin-mark.png",alt:"Rongxin emblem",class:"utility-mark"}),
          A("span",{},"RONGXIN INTERNATIONAL TRADING COMPANY LIMITED")
        ),
        A("div",{class:"utility-meta"},
          A("span",{class:"utility-location"},icon("map-pin","w-3.5 h-3.5"),"Uttara, Dhaka, Bangladesh"),
          A("a",{href:`mailto:${COMPANY_EMAIL}`} ,"info@rongxinbd.com"),
          A("span",{class:"utility-tagline"},"Global Apparel Sourcing")
        )
      )),
      A("header",{class:"site-header sticky top-0 z-40 bg-white/95 backdrop-blur-xl"},
        A("div",{class:"container-wide nav-wrap"},
          A("nav",{class:()=>`desktop-nav ${menu()?"is-open":""}`,"aria-label":"Main navigation","id":"primary-navigation"},
            A("div",{class:"nav-row nav-row-main"},...[ ["Home","home"],["About Us","about"],["Products","products"],["Services","services"],["Capabilities","capabilities"],["Network","network"],["Quality","quality"],["Markets","markets"],["Sustainability","sustainability"],["Resources","resources"],["FAQ","faq"],["Why Us","why-us"],["Contact","contact"] ].map(([n,id],i)=>A("a",{href:"#"+id,"data-nav-key":id,class:i===0?"active":"",onClick:e=>{e.preventDefault();go(id)}},n)))
          ),
          A("div",{class:"nav-actions"},A("button",{class:"btn btn-primary nav-cta",onClick:()=>openInquiry()},icon("mail","w-4 h-4")," Inquiry / RFQ"),A("button",{class:"menu-toggle","aria-controls":"primary-navigation","aria-expanded":()=>menu()?"true":"false","aria-label":()=>menu()?"Close navigation":"Open navigation",onClick:()=>setMenu(!menu())},icon(menu()?"x":"menu","w-6 h-6")))
        )
      )
    );
  };
})();
