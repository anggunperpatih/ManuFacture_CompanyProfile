(() => {
  const root = document.documentElement;
  const stored = localStorage.getItem("mp-theme");
  if (stored) root.dataset.theme = stored;
  document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("mp-theme", root.dataset.theme);
  });
  window.addEventListener("load", () => setTimeout(() => document.querySelector("[data-loader]")?.classList.add("is-hidden"), 350));
})();
