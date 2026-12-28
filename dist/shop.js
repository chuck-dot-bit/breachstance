(() => {
  "use strict";
  const buttons = document.querySelectorAll("[data-shop-filter]");
  const cards = document.querySelectorAll(".shop-grid [data-category]");
  if (!buttons.length) return;
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-shop-filter");
      buttons.forEach((other) => other.classList.toggle("is-on", other === btn));
      cards.forEach((card) => {
        const show = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !show;
      });
    });
  });
})();
