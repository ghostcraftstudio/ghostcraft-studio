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

const serviceToggles = document.querySelectorAll(".service-toggle");
serviceToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const shouldExpand = toggle.getAttribute("aria-expanded") !== "true";
    serviceToggles.forEach((otherToggle) => {
      otherToggle.setAttribute("aria-expanded", "false");
      document.getElementById(otherToggle.getAttribute("aria-controls")).hidden = true;
    });
    toggle.setAttribute("aria-expanded", String(shouldExpand));
    document.getElementById(toggle.getAttribute("aria-controls")).hidden = !shouldExpand;
  });
});

const serviceSelect = document.querySelector("#service");
document.querySelectorAll(".service-contact[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    serviceSelect.value = link.dataset.service;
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
      element.style.setProperty("--parallax-offset", `${scrollY * speed}px`);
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

const heroArt = document.querySelector(".hero-art");
const artCore = document.querySelector(".art-core");
if (heroArt && artCore && !reducedMotion.matches && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  heroArt.addEventListener("pointermove", (event) => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    artCore.style.setProperty("--pointer-x", `${x * 16}px`);
    artCore.style.setProperty("--pointer-y", `${y * 16}px`);
  });
  heroArt.addEventListener("pointerleave", () => {
    artCore.style.setProperty("--pointer-x", "0px");
    artCore.style.setProperty("--pointer-y", "0px");
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelector("#contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const note = document.querySelector("#form-note");
  if (!form.reportValidity()) return;
  const formData = new FormData(form);
  const service = formData.get("service");
  const draft = [
    "Hola, Ghostcraft Studio:",
    "",
    `Soy ${formData.get("name")} (${formData.get("email")}).`,
    ...(service ? [`Me interesa: ${service}.`] : []),
    "",
    formData.get("project")
  ].join("\n");
  document.querySelector("#message-draft").value = draft;
  document.querySelector("#draft-panel").hidden = false;
  note.textContent = "Listo: revisa tu mensaje y cópialo para compartirlo por tu canal preferido.";
  note.classList.add("is-success");
});

document.querySelector("#copy-draft")?.addEventListener("click", async () => {
  const draft = document.querySelector("#message-draft");
  const note = document.querySelector("#form-note");
  try {
    await navigator.clipboard.writeText(draft.value);
    note.textContent = "Mensaje copiado. Pégalo donde prefieras para compartirlo.";
  } catch {
    draft.focus();
    draft.select();
    note.textContent = "No se pudo copiar automáticamente. Selecciona el mensaje para copiarlo manualmente.";
  }
});
