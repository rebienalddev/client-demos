(function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.querySelector(".drawer-close");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const treatments = document.querySelectorAll(".treatment-card");
  const filterEmpty = document.getElementById("filter-empty");
  const form = document.getElementById("booking-form");
  const confirmCard = document.getElementById("confirm-card");
  const confirmSummary = document.getElementById("confirm-summary");
  const bookAnother = document.getElementById("book-another");
  const treatmentSelect = document.getElementById("treatment");
  const dateInput = document.getElementById("date");
  const journeyTabs = document.querySelectorAll(".journey-tab");
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");

  let galleryIndex = 0;
  let lastFocus = null;

  function isoDate(date) {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return yyyy + "-" + mm + "-" + dd;
  }

  function tomorrowISO() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return isoDate(date);
  }

  dateInput.min = tomorrowISO();

  function openDrawer() {
    drawer.hidden = false;
    backdrop.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-open");
    drawerClose.focus();
  }

  function closeDrawer() {
    drawer.hidden = true;
    backdrop.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  }

  menuToggle.addEventListener("click", function () {
    if (drawer.hidden) openDrawer();
    else closeDrawer();
  });

  drawerClose.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeDrawer);
  });

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter");
      filterButtons.forEach(function (other) {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });

      let visible = 0;
      treatments.forEach(function (card) {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !match;
        if (match) visible += 1;
      });
      filterEmpty.hidden = visible !== 0;
    });
  });

  document.querySelectorAll(".book-treatment").forEach(function (button) {
    button.addEventListener("click", function () {
      const treatment = button.getAttribute("data-treatment");
      treatmentSelect.value = treatment;
      clearError("treatment");
      document.getElementById("booking").scrollIntoView({ behavior: "smooth", block: "start" });
      treatmentSelect.focus({ preventScroll: true });
    });
  });

  journeyTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      journeyTabs.forEach(function (other) {
        const active = other === tab;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
        const panel = document.getElementById(other.getAttribute("aria-controls"));
        panel.hidden = !active;
      });
    });
  });

  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      faqTriggers.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        document.getElementById(other.getAttribute("aria-controls")).hidden = true;
      });
      if (!expanded) {
        trigger.setAttribute("aria-expanded", "true");
        document.getElementById(trigger.getAttribute("aria-controls")).hidden = false;
      }
    });
  });

  function setError(field, message) {
    const error = document.getElementById("error-" + field);
    if (!error) return;
    error.hidden = !message;
    error.textContent = message || "";
  }

  function clearError(field) {
    setError(field, "");
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isValidMobile(value) {
    const digits = value.replace(/[^\d+]/g, "");
    return /^(09\d{9}|\+639\d{9}|639\d{9})$/.test(digits);
  }

  function validate() {
    let valid = true;
    const name = form.name.value.trim();
    const mobile = form.mobile.value.trim();
    const email = form.email.value.trim();
    const treatment = form.treatment.value;
    const date = form.date.value;
    const time = form.time.value;

    if (!treatment) {
      setError("treatment", "Please choose a treatment.");
      valid = false;
    } else {
      clearError("treatment");
    }

    if (!date) {
      setError("date", "Please choose a future date.");
      valid = false;
    } else if (date < dateInput.min) {
      setError("date", "Please choose a future date.");
      valid = false;
    } else {
      clearError("date");
    }

    if (!time) {
      setError("time", "Please choose a time slot.");
      valid = false;
    } else {
      clearError("time");
    }

    if (name.length < 2) {
      setError("name", "Please enter the client name.");
      valid = false;
    } else {
      clearError("name");
    }

    if (!mobile && !email) {
      setError("contact", "Please share a mobile number or an email address.");
      setError("mobile", "");
      setError("email", "");
      valid = false;
    } else {
      clearError("contact");
      if (mobile && !isValidMobile(mobile)) {
        setError("mobile", "Enter a Philippine mobile number, such as 09171234567.");
        valid = false;
      } else {
        clearError("mobile");
      }
      if (email && !isValidEmail(email)) {
        setError("email", "Please enter a valid email address.");
        valid = false;
      } else {
        clearError("email");
      }
    }

    return valid;
  }

  function formatDate(value) {
    const parts = value.split("-");
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return date.toLocaleDateString("en-PH", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  function addSummaryRow(label, value) {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    row.appendChild(dt);
    row.appendChild(dd);
    confirmSummary.appendChild(row);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!validate()) {
      const firstError = form.querySelector(".field-error:not([hidden])");
      if (firstError) firstError.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const clientType = form.querySelector('input[name="clientType"]:checked').value;
    const notes = form.notes.value.trim();
    const consult = form.consult.checked ? "Yes, include a free skin consultation" : "No additional consultation requested";

    confirmSummary.innerHTML = "";
    addSummaryRow("Client", form.name.value.trim());
    addSummaryRow("Client type", clientType);
    addSummaryRow("Treatment", form.treatment.value);
    addSummaryRow("Preferred date", formatDate(form.date.value));
    addSummaryRow("Time slot", form.time.value);
    addSummaryRow("Consultation", consult);
    addSummaryRow("Mobile", form.mobile.value.trim() || "Not provided");
    addSummaryRow("Email", form.email.value.trim() || "Not provided");
    addSummaryRow("Skin goals", notes || "None provided");

    form.hidden = true;
    confirmCard.hidden = false;
    confirmCard.focus();
  });

  bookAnother.addEventListener("click", function () {
    form.reset();
    form.hidden = false;
    confirmCard.hidden = true;
    dateInput.min = tomorrowISO();
    treatmentSelect.focus();
  });

  ["treatment", "date", "time", "name", "mobile", "email"].forEach(function (id) {
    const field = document.getElementById(id);
    field.addEventListener("input", function () {
      clearError(id);
      if (id === "mobile" || id === "email") clearError("contact");
    });
    field.addEventListener("change", function () {
      clearError(id);
      if (id === "mobile" || id === "email") clearError("contact");
    });
  });

  function showGallery(index) {
    galleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[galleryIndex];
    const img = item.querySelector("img");
    lightboxImage.src = img.src.replace("w=1000", "w=1600");
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = item.getAttribute("data-caption");
  }

  function openLightbox(index) {
    lastFocus = document.activeElement;
    showGallery(index);
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightbox.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lastFocus) lastFocus.focus();
  }

  galleryItems.forEach(function (item, index) {
    item.addEventListener("click", function () {
      openLightbox(index);
    });
  });

  document.getElementById("lightbox-prev").addEventListener("click", function () {
    showGallery(galleryIndex - 1);
  });

  document.getElementById("lightbox-next").addEventListener("click", function () {
    showGallery(galleryIndex + 1);
  });

  lightbox.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (!lightbox.hidden) closeLightbox();
      else if (!drawer.hidden) closeDrawer();
    }
    if (!lightbox.hidden && event.key === "ArrowRight") showGallery(galleryIndex + 1);
    if (!lightbox.hidden && event.key === "ArrowLeft") showGallery(galleryIndex - 1);
  });
})();
