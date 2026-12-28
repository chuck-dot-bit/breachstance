(() => {
  "use strict";
  const buttons = document.querySelectorAll("[data-blog-filter]");
  const cards = document.querySelectorAll("[data-track]");
  if (!buttons.length) return;
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-blog-filter");
      buttons.forEach((other) => other.classList.toggle("is-on", other === btn));
      cards.forEach((card) => {
        const show = filter === "all" || card.getAttribute("data-track") === filter;
        card.hidden = !show;
      });
    });
  });
})();
