(function(){
  const $ = (s, r=document)=>r.querySelector(s);
  const $$ = (s, r=document)=>Array.from(r.querySelectorAll(s));

  const langEn = $("#lang-en");
  const langSq = $("#lang-sq");
  const menuToggle = $("#menuToggle");
  const menu = $("#menu");
  const year = $("#year");

  // Restore language
  let current = localStorage.getItem("lang") || "en";
  applyLang(current);

  // Toggle buttons
  langEn.addEventListener("click", ()=> setLang("en"));
  langSq.addEventListener("click", ()=> setLang("sq"));

  function setLang(code){
    localStorage.setItem("lang", code);
    applyLang(code);
  }

  function applyLang(code){
    const dict = I18N[code] || I18N.en;
    $$("[data-i18n]").forEach(el=>{
      const key = el.getAttribute("data-i18n");
      if(dict[key]) el.textContent = dict[key];
    });
    // Toggle aria-pressed
    if(code==="en"){ langEn.setAttribute("aria-pressed","true"); langSq.setAttribute("aria-pressed","false"); }
    else { langEn.setAttribute("aria-pressed","false"); langSq.setAttribute("aria-pressed","true"); }
    // Update document title if it had data-i18n=pageTitle
    // Note: we map page titles implicitly via heading content
    document.documentElement.lang = code === "sq" ? "sq" : "en";
  }

  // Mobile menu
  if(menuToggle){
    menuToggle.addEventListener("click", ()=>{
      const open = getComputedStyle(menu).display !== "none";
      if(open){ menu.style.display = "none"; }
      else { menu.style.display = "flex"; }
    });
  }

  // Year
  if(year){ year.textContent = new Date().getFullYear(); }
})();