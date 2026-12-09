// Cute Pets Site - Zero-tracking language switcher (FR / EN) & screenshot lightbox
(function () {
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang");
  const browserLang = (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
  let initial = (queryLang === "fr" || queryLang === "en") ? queryLang : browserLang;

  function applyLang(lang) {
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-set-lang") === lang);
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
    // Update localized screenshot sources if present
    document.querySelectorAll("img[data-shot]").forEach((img) => {
      const id = img.getAttribute("data-shot");
      const prefix = img.getAttribute("data-prefix") || "assets/shots/";
      img.src = prefix + lang + "-" + id + ".jpg";
    });
  }

  applyLang(initial);

  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest("[data-set-lang]");
    if (langBtn) {
      applyLang(langBtn.getAttribute("data-set-lang"));
      return;
    }
    const shotCard = e.target.closest("[data-lightbox]");
    if (shotCard) {
      const img = shotCard.querySelector("img");
      const box = document.getElementById("lightbox");
      const target = document.getElementById("lightbox-img");
      if (img && box && target) {
        target.src = img.src;
        target.alt = img.alt || "";
        box.classList.add("open");
      }
      return;
    }
    if (e.target.id === "lightbox" || e.target.id === "lightbox-img") {
      const box = document.getElementById("lightbox");
      if (box) box.classList.remove("open");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const box = document.getElementById("lightbox");
      if (box) box.classList.remove("open");
    }
  });
})();
