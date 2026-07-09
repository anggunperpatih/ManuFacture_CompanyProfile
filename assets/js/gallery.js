(() => {
  document.querySelectorAll("[data-lightbox]").forEach((button) => {
    button.addEventListener("click", () => {
      const box = document.createElement("div");
      box.className = "lightbox";
      box.innerHTML = '<button aria-label="Close lightbox">×</button><img src="' + button.dataset.lightbox + '" alt="">';
      box.addEventListener("click", (event) => { if (event.target === box || event.target.tagName === "BUTTON") box.remove(); });
      document.body.appendChild(box);
    });
  });
})();
