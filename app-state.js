/* Application state and shared actions — extracted from the former monolithic legacy-app.js. */
(function () {
  "use strict";
  window.RongxinAppParts = window.RongxinAppParts || {};
  window.RongxinAppParts.createState = function () {
    const [menu, setMenu] = createSignal(false);
    const [enabledCategories, setEnabledCategories] = createSignal({DENIM:true,WOVEN:true,SHIRTS:true,KNIT:true,LADIES:true,KIDS:true});
    const [modal, setModal] = createSignal(false);
    const [sent, setSent] = createSignal(false);
    const [form, setForm] = createSignal({name:"",email:"",company:"",product:"",message:""});
    const shown = () => products.filter(p => enabledCategories()[p.tag] !== false);
    const update = (key,value) => setForm(v => ({...v,[key]:value}));
    const go = (id) => { document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); setMenu(false); };
    const openInquiry = (product="") => { update("product",product); setSent(false); setModal(true); };
    const submit = (e) => {
      e.preventDefault();
      if (!COMPANY_EMAIL) { alert("The inquiry email is not configured. Please contact info@rongxinbd.com."); return; }
      const f=form();
      const body=encodeURIComponent(`Name: ${f.name}\nCompany: ${f.company}\nEmail: ${f.email}\nProduct: ${f.product}\n\n${f.message}`);
      window.location.href=`mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent("Business Inquiry — Rongxin International")}&body=${body}`;
      setSent(true);
    };
    onMount(() => {
      if (window.RongxinHydrateImages) window.RongxinHydrateImages();
      if(window.lucide) window.lucide.createIcons();
      fetch("./product-categories.json", {cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("Category settings unavailable");return r.json();}).then(data=>{
        if(data && data.schemaVersion===1 && data.categories && typeof data.categories==="object"){
          const next={...enabledCategories()};
          for(const key of Object.keys(next)) if(typeof data.categories[key]==="boolean") next[key]=data.categories[key];
          setEnabledCategories(next);
        }
      }).catch(()=>{/* Safe fallback: all product categories remain visible. */});
    });
    return {menu,setMenu,enabledCategories,setEnabledCategories,modal,setModal,sent,setSent,form,setForm,shown,update,go,openInquiry,submit};
  };
})();
