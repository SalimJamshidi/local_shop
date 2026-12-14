// Keep the mobile menu's visual state and accessible button label in sync.
const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const enquiryForm = document.querySelector("#enquiry-form");
const currentYear = document.querySelector("#current-year");
const alcoholCard = document.querySelector("#alcohol-card");
const alcoholCardToggle = document.querySelector("#alcohol-card-toggle");
const alcoholInfoPanel = document.querySelector("#alcohol-info-panel");

// Add brief click feedback to the brand and navigation links.
for (const brandLink of document.querySelectorAll(".brand, .primary-navigation a")) {
  let activationTimer = 0;

  brandLink.addEventListener("click", () => {
    brandLink.classList.add("is-activated");
    window.clearTimeout(activationTimer);
    activationTimer = window.setTimeout(() => {
      brandLink.classList.remove("is-activated");
    }, 360);
  });
}

if (menuToggle instanceof HTMLButtonElement && primaryNavigation instanceof HTMLElement) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    primaryNavigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute(
      "aria-label",
      isExpanded ? "Open navigation menu" : "Close navigation menu",
    );
    primaryNavigation.classList.toggle("is-open", !isExpanded);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

// Validate enquiries locally; this form does not transmit or store submissions.
if (enquiryForm instanceof HTMLFormElement) {
  const formStatus = document.querySelector("#form-status");
  const fields = [
    { element: enquiryForm.elements.namedItem("firstName"), label: "First name" },
    { element: enquiryForm.elements.namedItem("surname"), label: "Surname" },
    { element: enquiryForm.elements.namedItem("phone"), label: "Phone number" },
  ];
  const requiredFields = fields.filter(
    (field) => field.element instanceof HTMLInputElement,
  );
  const hasAllRequiredFields = requiredFields.length === fields.length;
  const phoneField = requiredFields.find((field) => field.element.name === "phone");

  enquiryForm.noValidate = true;

  if (!hasAllRequiredFields) {
    console.error("The enquiry form is missing one or more required fields.");
    if (formStatus instanceof HTMLElement) {
      formStatus.textContent =
        "The enquiry form is temporarily unavailable. Please try again later.";
    }
  }

  const getFieldError = (field) => {
    const value = field.element.value.trim();

    if (!value) {
      return `${field.label} is required.`;
    }

    if (field === phoneField) {
      const digits = value.replace(/\D/g, "");
      const validCharacters = /^\+?[\d\s().-]+$/.test(value);

      if (!validCharacters || digits.length < 7 || digits.length > 15) {
        return "Enter a valid phone number using 7 to 15 digits.";
      }
    }

    return "";
  };

  // Remove both the visual error and the associated accessibility state.
  const clearFieldError = (field) => {
    const input = field.element;

    document.getElementById(`${input.id}-error`)?.remove();
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
    input.closest(".form-field")?.classList.remove("has-error");
  };

  const updateFieldError = (field) => {
    const input = field.element;
    const error = getFieldError(field);
    const errorId = `${input.id}-error`;
    let errorMessage = document.getElementById(errorId);

    if (error) {
      if (!(errorMessage instanceof HTMLElement)) {
        errorMessage = document.createElement("p");
        errorMessage.className = "field-error";
        errorMessage.id = errorId;
        errorMessage.setAttribute("role", "alert");
        input.closest(".form-field")?.append(errorMessage);
      }

      errorMessage.textContent = error;
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", errorId);
      input.closest(".form-field")?.classList.add("has-error");
      return false;
    }

    clearFieldError(field);
    return true;
  };

  for (const field of requiredFields) {
    field.element.addEventListener("input", () => {
      updateFieldError(field);
      if (formStatus instanceof HTMLElement) {
        formStatus.classList.remove("is-success");
        formStatus.textContent = "";
      }
    });
  }

  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!hasAllRequiredFields) {
      return;
    }

    const invalidFields = requiredFields.filter((field) => !updateFieldError(field));

    if (invalidFields.length > 0) {
      if (formStatus instanceof HTMLElement) {
        formStatus.classList.remove("is-success");
        formStatus.textContent = "Please correct the highlighted fields and try again.";
      }
      invalidFields[0].element.focus();
      return;
    }

    enquiryForm.reset();
    for (const field of requiredFields) {
      clearFieldError(field);
    }
    if (formStatus instanceof HTMLElement) {
      formStatus.classList.add("is-success");
      formStatus.textContent =
        "Thanks! This front-end demonstration has not sent your details to CastleLocal.";
    }
  });
}

// Keep the copyright year current on both pages.
if (currentYear instanceof HTMLElement) {
  currentYear.textContent = String(new Date().getFullYear());
}

// Expand the alcohol age notice and expose its state to assistive technology.
if (
  alcoholCard instanceof HTMLElement &&
  alcoholCardToggle instanceof HTMLButtonElement &&
  alcoholInfoPanel instanceof HTMLElement
) {
  alcoholCardToggle.addEventListener("click", () => {
    const isExpanded = alcoholCardToggle.getAttribute("aria-expanded") === "true";
    const shouldExpand = !isExpanded;

    alcoholCardToggle.setAttribute("aria-expanded", String(shouldExpand));
    alcoholCard.classList.toggle("is-open", shouldExpand);
    alcoholInfoPanel.setAttribute("aria-hidden", String(!shouldExpand));
  });
}

// Provide an accessible modal gallery with keyboard and button navigation.
const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
const galleryDialog = document.querySelector("#gallery-lightbox");
const galleryLightboxTitle = document.querySelector("#gallery-lightbox-title");
const galleryLightboxArt = document.querySelector("#gallery-lightbox-art");
const galleryLightboxCount = document.querySelector("#gallery-lightbox-count");
const galleryLightboxClose = document.querySelector("#gallery-lightbox-close");
const galleryLightboxPrevious = document.querySelector("#gallery-lightbox-previous");
const galleryLightboxNext = document.querySelector("#gallery-lightbox-next");

if (
  galleryItems.length > 0 &&
  galleryDialog instanceof HTMLDialogElement &&
  galleryLightboxTitle instanceof HTMLElement &&
  galleryLightboxArt instanceof HTMLElement &&
  galleryLightboxCount instanceof HTMLElement &&
  galleryLightboxClose instanceof HTMLButtonElement &&
  galleryLightboxPrevious instanceof HTMLButtonElement &&
  galleryLightboxNext instanceof HTMLButtonElement
) {
  let activeGalleryIndex = 0;
  let activeGalleryTrigger = null;
  let closeTimer = 0;
  const reduceGalleryMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderGalleryItem = () => {
    const activeItem = galleryItems[activeGalleryIndex];
    const galleryArt = activeItem.querySelector(".gallery-media");

    galleryLightboxTitle.textContent =
      activeItem.dataset.galleryTitle || "CastleLocal photo";
    galleryLightboxCount.textContent =
      `Photo ${activeGalleryIndex + 1} of ${galleryItems.length}`;

    if (galleryArt instanceof HTMLElement) {
      const preview = galleryArt.cloneNode(true);
      preview.classList.add("gallery-lightbox-preview");
      galleryLightboxArt.replaceChildren(preview);
    }
  };

  const moveGallery = (step) => {
    activeGalleryIndex =
      (activeGalleryIndex + step + galleryItems.length) % galleryItems.length;
    renderGalleryItem();
  };

  const closeGallery = () => {
    if (!galleryDialog.open || galleryDialog.classList.contains("is-closing")) {
      return;
    }

    galleryDialog.classList.add("is-closing");
    closeTimer = window.setTimeout(() => {
      galleryDialog.close();
      galleryDialog.classList.remove("is-closing");
    }, reduceGalleryMotion ? 0 : 220);
  };

  for (const [index, item] of galleryItems.entries()) {
    item.addEventListener("click", () => {
      if (typeof galleryDialog.showModal !== "function") {
        console.error("The browser does not support the gallery dialog.");
        return;
      }

      activeGalleryIndex = index;
      activeGalleryTrigger = item;
      renderGalleryItem();
      galleryDialog.showModal();
      galleryLightboxClose.focus();
    });
  }

  galleryLightboxClose.addEventListener("click", closeGallery);
  galleryLightboxPrevious.addEventListener("click", () => moveGallery(-1));
  galleryLightboxNext.addEventListener("click", () => moveGallery(1));

  galleryDialog.addEventListener("click", (event) => {
    if (event.target === galleryDialog) {
      closeGallery();
    }
  });

  galleryDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeGallery();
  });

  galleryDialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveGallery(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveGallery(1);
    }
  });

  galleryDialog.addEventListener("close", () => {
    window.clearTimeout(closeTimer);
    galleryDialog.classList.remove("is-closing");
    activeGalleryTrigger?.focus();
  });
}

// Reveal page sections as they enter the viewport, unless motion is reduced.
const revealSections = document.querySelectorAll("main > section");
const prefersReducedMotion =
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const sectionObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
  );

  for (const section of revealSections) {
    section.classList.add("reveal-section");
    sectionObserver.observe(section);
  }
}

// Let the hero's ambient light follow a fine pointer; CSS keeps a static glow without JavaScript.
const heroSection = document.querySelector(".hero");

if (
  heroSection instanceof HTMLElement &&
  !prefersReducedMotion &&
  typeof window.requestAnimationFrame === "function" &&
  typeof window.cancelAnimationFrame === "function"
) {
  let pendingGlowFrame = 0;
  let pointerX = 0;
  let pointerY = 0;

  heroSection.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") {
      return;
    }

    const bounds = heroSection.getBoundingClientRect();

    if (bounds.width === 0 || bounds.height === 0) {
      return;
    }

    pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 24;
    pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 16;

    if (pendingGlowFrame !== 0) {
      return;
    }

    pendingGlowFrame = window.requestAnimationFrame(() => {
      heroSection.style.setProperty("--hero-glow-x", `${pointerX.toFixed(1)}px`);
      heroSection.style.setProperty("--hero-glow-y", `${pointerY.toFixed(1)}px`);
      pendingGlowFrame = 0;
    });
  });

  heroSection.addEventListener("pointerleave", () => {
    if (pendingGlowFrame !== 0) {
      window.cancelAnimationFrame(pendingGlowFrame);
      pendingGlowFrame = 0;
    }

    heroSection.style.removeProperty("--hero-glow-x");
    heroSection.style.removeProperty("--hero-glow-y");
  });
}