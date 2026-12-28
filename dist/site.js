(() => {
  "use strict";

  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Menu";
    }));
  }

  const path = location.pathname.replace(/\/+$/, "") || "/";
  document.querySelectorAll("#siteNav a").forEach((a) => {
    const href = a.getAttribute("href") || "";
    const clean = href.split("#")[0].replace(/\/+$/, "") || "/";
    const hash = href.includes("#") ? href.slice(href.indexOf("#")) : "";
    let current = false;
    if (hash && (path === "/" || path === "/index.html")) current = location.hash === hash;
    else if (!hash && clean !== "/") current = path === clean || path.startsWith(clean + "/");
    else if (!hash && clean === "/") current = path === "/" || path === "/index.html";
    if (current) a.setAttribute("aria-current", "page");
  });

  const cfg = window.BREACHSTANCE_AFFILIATES;
  if (cfg) {
    const tag = cfg.amazonTag || "breachstance-20";
    const host = cfg.amazonHost || "https://www.amazon.com";
    document.querySelectorAll("[data-amazon]").forEach((a) => {
      const query = a.getAttribute("data-amazon") || "";
      a.href = host + "/s?k=" + encodeURIComponent(query) + "&tag=" + encodeURIComponent(tag);
      a.rel = "sponsored noopener noreferrer";
      a.target = "_blank";
    });
    document.querySelectorAll("[data-partner]").forEach((a) => {
      const key = a.getAttribute("data-partner");
      const url = cfg.partners && cfg.partners[key];
      if (url) {
        a.href = url;
        a.rel = "sponsored noopener noreferrer";
        a.target = "_blank";
      }
    });
  }
})();
