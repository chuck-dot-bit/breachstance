(() => {
  "use strict";

  const cfg = window.BREACHSTANCE_CHECKOUT;
  if (!cfg || !cfg.plans) return;

  const CANADIAN_TZ = /^(America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Whitehorse|Yellowknife|Iqaluit|Moncton|Goose_Bay|Glace_Bay|Blanc-Sablon|Dawson|Creston|Fort_Nelson|Cambridge_Bay|Rankin_Inlet|Resolute|Inuvik|Dawson_Creek)|Canada\/)/;
  const EUROPEAN_LANG = /^(en-gb|en-ie|de|fr|es|it|nl|pt|pl|sv|da|fi|nb|nn|el|cs|hu|ro|sk|sl|hr|bg|lt|lv|et|mt|ga)/;

  function detectCurrency() {
    const lang = (navigator.language || "").toLowerCase();
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (lang.endsWith("-ca") || lang === "fr-ca" || CANADIAN_TZ.test(tz)) return "CAD";
    if (EUROPEAN_LANG.test(lang) || /^Europe\//.test(tz)) return "EUR";
    return "USD";
  }

  function readCurrency() {
    try {
      const saved = localStorage.getItem(cfg.storageKey || "breachstance-currency-v1");
      if (saved && cfg.plans[saved]) return saved;
    } catch (e) {}
    return detectCurrency();
  }

  let currency = readCurrency();

  function planFor(code) {
    return cfg.plans[code] || cfg.plans.USD;
  }

  function applyCurrency(code) {
    if (!cfg.plans[code]) return;
    currency = code;
    try {
      localStorage.setItem(cfg.storageKey || "breachstance-currency-v1", code);
    } catch (e) {}
    const plan = planFor(code);

    document.querySelectorAll("[data-checkout]").forEach((link) => {
      link.href = plan.url;
      link.rel = "noopener noreferrer";
      if (link.hasAttribute("data-checkout-label")) {
        link.textContent = "Subscribe — " + plan.display;
      }
    });

    document.querySelectorAll("[data-price-display]").forEach((el) => {
      el.innerHTML = "";
      el.append(document.createTextNode(plan.amount));
      const span = document.createElement("span");
      span.textContent = " " + plan.period;
      el.append(span);
    });

    document.querySelectorAll("[data-price-alt]").forEach((el) => {
      el.textContent = plan.alt;
    });

    document.querySelectorAll("[data-price-line]").forEach((el) => {
      el.textContent = plan.display;
    });

    document.querySelectorAll("[data-currency]").forEach((btn) => {
      const on = btn.getAttribute("data-currency") === code;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  function setupCurrencyControls() {
    document.querySelectorAll("[data-currency]").forEach((btn) => {
      btn.addEventListener("click", () => applyCurrency(btn.getAttribute("data-currency")));
    });
  }

  function cleanWelcomeQuery() {
    const url = new URL(location.href);
    if (!url.searchParams.has("welcome")) return;
    url.searchParams.delete("welcome");
    const search = url.searchParams.toString();
    history.replaceState(null, "", url.pathname + (search ? "?" + search : "") + url.hash);
  }

  function setupWelcomeBanner() {
    const banner = document.getElementById("welcomeBanner");
    if (!banner) return;
    const params = new URLSearchParams(location.search);
    if (params.get("welcome") !== "1") {
      banner.hidden = true;
      return;
    }
    banner.hidden = false;
    const dismiss = banner.querySelector("[data-dismiss-welcome]");
    if (dismiss) {
      dismiss.addEventListener("click", () => {
        banner.hidden = true;
        cleanWelcomeQuery();
      });
    }
    banner.querySelectorAll("[data-welcome-jump]").forEach((link) => {
      link.addEventListener("click", () => {
        banner.hidden = true;
        cleanWelcomeQuery();
      });
    });
  }

  window.BREACHSTANCE_CHECKOUT_API = {
    detectCurrency,
    getCurrency: () => currency,
    applyCurrency,
    planFor
  };

  setupCurrencyControls();
  applyCurrency(currency);
  setupWelcomeBanner();
})();
