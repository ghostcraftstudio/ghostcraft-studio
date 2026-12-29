const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
  navLinks?.classList.toggle("is-open", !isExpanded);
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Abrir menú");
    navLinks.classList.remove("is-open");
  });
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const parallaxElements = document.querySelectorAll("[data-parallax]");
if (parallaxElements.length && !reducedMotion.matches) {
  let scheduled = false;
  const updateParallax = () => {
    const scrollY = window.scrollY;
    parallaxElements.forEach((element) => {
      const speed = Number(element.dataset.parallax);
      element.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
    });
    scheduled = false;
  };
  window.addEventListener("scroll", () => {
    if (!scheduled) {
      window.requestAnimationFrame(updateParallax);
      scheduled = true;
    }
  }, { passive: true });
}

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelector("#contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const note = document.querySelector("#form-note");
  if (!form.reportValidity()) return;
  note.textContent = "Gracias por compartir tu idea. Para recibir mensajes, este formulario necesita conectarse a un servicio de envío.";
  note.classList.add("is-success");
});
