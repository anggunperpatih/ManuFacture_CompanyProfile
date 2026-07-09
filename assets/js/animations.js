(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("is-visible", entry.isIntersecting));
  }, { threshold: .16 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  const counters = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.counter || 0);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 45));
      const tick = () => {
        current = Math.min(target, current + step);
        el.textContent = current.toLocaleString();
        if (current < target) requestAnimationFrame(tick);
      };
      tick();
      obs.unobserve(el);
    });
  }, { threshold: .7 });
  document.querySelectorAll("[data-counter]").forEach((el) => counters.observe(el));
})();
