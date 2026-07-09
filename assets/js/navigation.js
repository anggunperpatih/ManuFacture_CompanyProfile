(() => {
  const nav = document.querySelector("[data-nav]");
  const mega = document.querySelector("[data-mega]");
  document.querySelector("[data-nav-toggle]")?.addEventListener("click", () => {
    nav?.classList.toggle("is-open");
    document.body.classList.toggle("nav-open");
  });
  document.querySelector(".mega-trigger")?.addEventListener("click", () => mega?.classList.toggle("is-open"));
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".mega-trigger") && !event.target.closest("[data-mega]")) mega?.classList.remove("is-open");
  });
  const top = document.querySelector("[data-back-top]");
  window.addEventListener("scroll", () => top?.classList.toggle("is-visible", scrollY > 700), { passive: true });
  top?.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  const slider = document.querySelector("[data-hero-slider]");
  if (slider) {
    const slides = [...slider.querySelectorAll(".hero-slide")];
    const dots = [...slider.querySelectorAll("[data-slide-dot]")];
    let active = 0;
    const setSlide = (next) => {
      active = next;
      slides.forEach((slide, index) => slide.classList.toggle("is-active", index === active));
      dots.forEach((dot, index) => dot.classList.toggle("is-active", index === active));
    };
    dots.forEach((dot, index) => dot.addEventListener("click", () => setSlide(index)));
    setInterval(() => setSlide((active + 1) % slides.length), 5200);
  }
})();
