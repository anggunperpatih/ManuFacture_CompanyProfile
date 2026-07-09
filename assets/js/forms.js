(() => {
  document.querySelectorAll("[data-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector("[data-form-status]");
      if (status) status.textContent = "Thank you. This static demo captured the request UI successfully.";
      form.reset();
    });
  });
})();
