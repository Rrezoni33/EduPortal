
document.addEventListener("DOMContentLoaded", function () {
  const epForm = document.getElementById("epContactForm");
  if (epForm) {
    epForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!epForm.checkValidity()) {
        event.stopPropagation();
        epForm.classList.add("was-validated");
        return;
      }
      const epMessage = document.getElementById("epFormMessage");
      epMessage.innerHTML = '<div class="alert alert-success" role="alert"><i class="bi bi-check-circle me-2"></i>Faleminderit! Formulari u validua me sukses. (Demonstrim – mesazhi nuk u dërgua në server.)</div>';
      epForm.reset();
      epForm.classList.remove("was-validated");
    });
  }

  // Shënon lidhjen aktive në navigim sipas faqes aktuale.
  const epCurrentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-nav .nav-link").forEach(function (epLink) {
    if (epLink.getAttribute("href") === epCurrentPage) {
      epLink.classList.add("active");
      epLink.setAttribute("aria-current", "page");
    }
  });
});
