(function () {
  const navToggle = document.getElementById("nav-toggle");
  const navClose = document.getElementById("nav-close");
  const siteNav = document.getElementById("site-nav");
  const navBackdrop = document.getElementById("nav-backdrop");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const services = document.querySelectorAll(".service-card");
  const filterEmpty = document.getElementById("filter-empty");
  const form = document.getElementById("booking-form");
  const confirmCard = document.getElementById("confirm-card");
  const confirmSummary = document.getElementById("confirm-summary");
  const bookAnother = document.getElementById("book-another");
  const serviceSelect = document.getElementById("service");
  const dateInput = document.getElementById("date");

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const todayStamp = yyyy + "-" + mm + "-" + dd;
  dateInput.min = todayStamp;

  function setMenu(open) {
    siteNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navBackdrop.hidden = !open;
    document.body.classList.toggle("nav-open", open);
  }

  function closeMenu() {
    setMenu(false);
  }

  navToggle.addEventListener("click", function () {
    setMenu(!siteNav.classList.contains("is-open"));
  });

  navClose.addEventListener("click", closeMenu);
  navBackdrop.addEventListener("click", closeMenu);

  siteNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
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
      services.forEach(function (card) {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !match;
        if (match) visible += 1;
      });
      filterEmpty.hidden = visible !== 0;
    });
  });

  function setUrgency(value) {
    const input = form.querySelector('input[name="urgency"][value="' + value + '"]');
    if (input) input.checked = true;
  }

  function goToBooking(service, urgency) {
    serviceSelect.value = service;
    if (urgency) setUrgency(urgency);
    clearError("service");
    clearError("urgency");
    document.getElementById("appointment").scrollIntoView({ behavior: "smooth", block: "start" });
    serviceSelect.focus({ preventScroll: true });
  }

  document.querySelectorAll(".book-service").forEach(function (button) {
    button.addEventListener("click", function () {
      goToBooking(button.getAttribute("data-service"), button.getAttribute("data-urgency"));
    });
  });

  document.querySelectorAll(".faq-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".faq-btn").forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        const panel = document.getElementById(other.getAttribute("aria-controls"));
        if (panel) panel.hidden = true;
      });
      if (!expanded) {
        button.setAttribute("aria-expanded", "true");
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        if (panel) panel.hidden = false;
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

  function isValidMobile(value) {
    const digits = value.replace(/[^\d+]/g, "");
    return /^(09\d{9}|\+639\d{9}|639\d{9})$/.test(digits);
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validate() {
    let valid = true;
    const service = form.service.value;
    const species = form.querySelector('input[name="species"]:checked');
    const petName = form.petName.value.trim();
    const petAge = form.petAge.value.trim();
    const date = form.date.value;
    const time = form.querySelector('input[name="time"]:checked');
    const urgency = form.querySelector('input[name="urgency"]:checked');
    const ownerName = form.ownerName.value.trim();
    const contact = form.contact.value.trim();

    if (!service) {
      setError("service", "Please choose a service.");
      valid = false;
    } else {
      clearError("service");
    }

    if (!species) {
      setError("species", "Please choose a pet species.");
      valid = false;
    } else {
      clearError("species");
    }

    if (petName.length < 1) {
      setError("petName", "Please enter your pet’s name.");
      valid = false;
    } else {
      clearError("petName");
    }

    if (petAge.length < 1) {
      setError("petAge", "Please enter your pet’s age.");
      valid = false;
    } else {
      clearError("petAge");
    }

    if (!date) {
      setError("date", "Please choose a preferred date.");
      valid = false;
    } else if (date < dateInput.min) {
      setError("date", "Please choose today or a future date.");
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

    if (!urgency) {
      setError("urgency", "Please choose an urgency level.");
      valid = false;
    } else {
      clearError("urgency");
    }

    if (ownerName.length < 2) {
      setError("ownerName", "Please enter the owner’s name.");
      valid = false;
    } else {
      clearError("ownerName");
    }

    if (!isValidMobile(contact) && !isValidEmail(contact)) {
      setError("contact", "Enter a Philippine mobile number or a valid email address.");
      valid = false;
    } else {
      clearError("contact");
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

    const species = form.querySelector('input[name="species"]:checked').value;
    const time = form.querySelector('input[name="time"]:checked').value;
    const urgency = form.querySelector('input[name="urgency"]:checked').value;
    const notes = form.notes.value.trim();

    confirmSummary.innerHTML = "";
    addSummaryRow("Service", form.service.value);
    addSummaryRow("Pet", form.petName.value.trim() + " · " + species);
    addSummaryRow("Pet age", form.petAge.value.trim());
    addSummaryRow("Preferred date", formatDate(form.date.value));
    addSummaryRow("Time slot", time);
    addSummaryRow("Urgency", urgency);
    addSummaryRow("Owner", form.ownerName.value.trim());
    addSummaryRow("Contact", form.contact.value.trim());
    addSummaryRow("Notes", notes || "None provided");

    form.hidden = true;
    confirmCard.hidden = false;
    confirmCard.focus();
    confirmCard.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  bookAnother.addEventListener("click", function () {
    form.reset();
    form.hidden = false;
    confirmCard.hidden = true;
    dateInput.min = todayStamp;
    serviceSelect.focus();
  });

  ["service", "date", "petName", "petAge", "ownerName", "contact"].forEach(function (id) {
    const field = document.getElementById(id);
    field.addEventListener("input", function () {
      clearError(id);
    });
    field.addEventListener("change", function () {
      clearError(id);
    });
  });

  ["species", "time", "urgency"].forEach(function (name) {
    form.querySelectorAll('input[name="' + name + '"]').forEach(function (input) {
      input.addEventListener("change", function () {
        clearError(name);
      });
    });
  });
})();
