document.addEventListener("DOMContentLoaded", () => {
  const tooltipTriggerList = document.querySelectorAll("[data-bs-toggle='tooltip']");
  [...tooltipTriggerList].forEach((tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl));

  const toastElement = document.getElementById("siteToast");
  const toast = toastElement ? new bootstrap.Toast(toastElement) : null;
  const toastText = document.getElementById("toastText");

  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.show();
  }

  document.querySelectorAll("[data-plan]").forEach((button) => {
    button.addEventListener("click", () => {
      const planName = button.getAttribute("data-plan");
      const planInput = document.getElementById("planElegido");
      if (planInput) planInput.value = planName;
      showToast(`Seleccionaste el plan ${planName}. Te esperamos en FitGym.`);
    });
  });

  document.querySelectorAll("[data-clase]").forEach((button) => {
    button.addEventListener("click", () => {
      const className = button.getAttribute("data-clase");
      showToast(`Reserva registrada para ${className}.`);
    });
  });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }
      contactForm.reset();
      contactForm.classList.remove("was-validated");
      showToast("Consulta enviada correctamente. Nos comunicaremos a la brevedad.");
    });
  }
});
