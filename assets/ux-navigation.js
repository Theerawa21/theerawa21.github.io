/* A single, progressive-enhancement navigation layer used across portfolio pages. */
(() => {
  "use strict";
  const ready = () => {
    const path = window.location.pathname.split("/").pop() || "index.html";
    const lang = document.documentElement.lang.toLowerCase().startsWith("en") ? "en" : "th";
    const en = lang === "en";
    const prefix = en ? "en-" : "";
    const home = en ? "en.html" : "index.html";
    const page = (base) => prefix + base + ".html";
    const standard = [
      {name: en ? "Home" : "หน้าแรก", href:home},
      {name: en ? "About" : "ประวัติ", href:page("about")},
      {name: en ? "Projects" : "ผลงาน", href:page("projects")},
      {name: en ? "Awards & Research" : "รางวัลและงานวิจัย", href:page("publications")},
      {name: en ? "Contact" : "ติดต่อ", href:page("contact")}
    ];
    const base = path.replace(/^en-/, "");
    const getCategory = () => {
      if (/^(index|en)\.html$/.test(path)) return 0;
      if (/^(about|expertise|kanjaporn-saekhow)\.html$/.test(base)) return 1;
      if (/^(projects|green-business-market-2026|worth-learning-model|impact-2021-2024)\.html$/.test(base)) return 2;
      if (/^(contact)\.html$/.test(base)) return 4;
      return 3;
    };
    const category = getCategory();
    const header = document.querySelector("header");
    const main = document.querySelector("main");
    const make = (tag,klass,txt) => {
      const n = document.createElement(tag);if(klass)n.className=klass;if(txt)n.textContent=txt;return n;
    };
    const elementLink = (label,href) => {
      const a=make("a","",label);a.href=href;return a;
    };
    // Existing portfolio pages have full desktop/mobile menus. For standalone
    // articles the shared menu is authored in HTML, including with JS disabled.
    for (const nav of document.querySelectorAll(".ux-main-nav a")) {
      const href=nav.getAttribute("href");
      if (href===standard[category].href) nav.setAttribute("aria-current","location");
    }
    // Detail pages show a compact location trail; existing breadcrumbs remain.
    const isHome = category===0 && (path==="index.html"||path==="en.html");
    if(!isHome && main && header && !document.querySelector("nav.breadcrumb, nav.ux-breadcrumb")) {
      const bar=make("div","ux-breadcrumb-bar");
      const bc=make("nav","ux-breadcrumb");
      bc.setAttribute("aria-label",en?"Breadcrumb":"เส้นทางหน้าเว็บ");
      bc.appendChild(elementLink(standard[0].name,home));
      bc.appendChild(make("span","ux-sep","/"));
      if(!standard.some(item=>item.href===path)){
        bc.appendChild(elementLink(standard[category].name,standard[category].href));
        bc.appendChild(make("span","ux-sep","/"));
      }
      const h1=main.querySelector("h1");
      let pageName=(h1?.textContent || document.title.split("|")[0] || path).replace(/\s+/g," ").trim();
      if(pageName.length>75)pageName=pageName.slice(0,72)+"…";
      const current=make("span","ux-current",pageName);
      current.setAttribute("aria-current","page");bc.appendChild(current);
      bar.appendChild(bc);
      const standaloneNav=document.querySelector("nav.ux-main-nav");
      (standaloneNav || header).insertAdjacentElement("afterend",bar);
    }
    // On long reading pages, a collapsed in-page contents list avoids scrolling
    // blindly and does not duplicate a page's existing jump navigation.
    const isLanding = /^(index|en|about|expertise|projects|publications|contact)\.html$/.test(path) || /^(en-(about|expertise|projects|publications|contact))\.html$/.test(path);
    if(main && !isLanding && !document.querySelector(".gbm-quicklinks,.impact-jump,.portfolio-jumps,.quick,.jumps,.ux-toc")) {
      const headings=[...main.querySelectorAll("h2")].filter(h=>h.textContent.trim().length>3 && !h.closest("footer,nav"));
      if(headings.length>=4){
        const toc=make("details","ux-toc");
        const summary=make("summary","",en?"Contents of this page":"สารบัญหัวข้อในหน้านี้");toc.appendChild(summary);
        const links=make("nav","");
        links.setAttribute("aria-label",en?"Sections":"หัวข้อย่อย");
        headings.slice(0,10).forEach((h,i)=>{
          if(!h.id)h.id="ux-section-"+(i+1);
          const text=h.textContent.replace(/\s+/g," ").trim().slice(0,105);
          links.appendChild(elementLink(text,"#"+h.id));
          h.style.scrollMarginTop="120px";
        });
        toc.appendChild(links);
        const lead=[...main.querySelectorAll("p.lead")].find(p=>p.parentElement===main);
        if(lead){lead.insertAdjacentElement("afterend",toc);}
        else {
          const first=main.firstElementChild;
          if(first && (first.matches(".hero,.worth-hero,.page-banner,.gbm-hero") || first.tagName==="SECTION"))first.insertAdjacentElement("afterend",toc);
          else main.insertAdjacentElement("afterbegin",toc);
        }
      }
    }
    // A consistent exit route only where no separate end-of-page navigation exists.
    if(main && !isHome && !main.querySelector(".page-switcher,.impact-bottom,nav.more,.cd-related-actions,.ux-page-end")){
      const end=make("nav","ux-page-end");
      end.setAttribute("aria-label",en?"Continue browsing":"ดูหน้าที่เกี่ยวข้อง");
      const items=[
        [en?"← Home":"← หน้าแรก",home],
        [en?"Projects & innovation":"ผลงานและนวัตกรรม",standard[2].href],
        [en?"Awards & research":"รางวัลและงานวิจัย",standard[3].href]
      ];
      items.forEach(([label,href])=>{if(href!==path)end.appendChild(elementLink(label,href));});
      main.appendChild(end);
    }
    // A compact back-to-top control for standalone articles that lack one.
    if(main && document.body.classList.contains("ux-standalone") && !document.querySelector(".floating-top")){
      const top=make("button","ux-return-top",en?"↑ Top":"↑ ด้านบน");
      top.type="button";top.setAttribute("aria-label",en?"Back to top":"กลับขึ้นด้านบน");
      top.addEventListener("click",()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}));
      document.body.appendChild(top);
      const toggle=()=>top.classList.toggle("ux-visible",window.scrollY>650);
      window.addEventListener("scroll",toggle,{passive:true});toggle();
    }
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready,{once:true});
  else ready();
})();