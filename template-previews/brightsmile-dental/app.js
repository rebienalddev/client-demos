(function () {
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const services = document.querySelectorAll(".service");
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
  dateInput.min = yyyy + "-" + mm + "-" + dd;

  function closeMenu() {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  navToggle.addEventListener("click", function () {
    const open = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  siteNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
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

  document.querySelectorAll(".book-service").forEach(function (button) {
    button.addEventListener("click", function () {
      const service = button.getAttribute("data-service");
      serviceSelect.value = service;
      clearError("service");
      document.getElementById("appointment").scrollIntoView({ behavior: "smooth", block: "start" });
      serviceSelect.focus({ preventScroll: true });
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
    const service = form.service.value;
    const date = form.date.value;
    const time = form.querySelector('input[name="time"]:checked');

    if (!service) {
      setError("service", "Please choose a specialty.");
      valid = false;
    } else {
      clearError("service");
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

    if (name.length < 2) {
      setError("name", "Please enter the patient’s name.");
      valid = false;
    } else {
      clearError("name");
    }

    if (!isValidMobile(mobile)) {
      setError("mobile", "Enter a Philippine mobile number, such as 09XX XXX XXXX.");
      valid = false;
    } else {
      clearError("mobile");
    }

    if (!isValidEmail(email)) {
      setError("email", "Please enter a valid email address.");
      valid = false;
    } else {
      clearError("email");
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

    const time = form.querySelector('input[name="time"]:checked').value;
    const patientType = form.querySelector('input[name="patientType"]:checked').value;
    const notes = form.notes.value.trim();

    confirmSummary.innerHTML = "";
    addSummaryRow("Patient", form.name.value.trim());
    addSummaryRow("Patient type", patientType);
    addSummaryRow("Specialty", form.service.value);
    addSummaryRow("Preferred date", formatDate(form.date.value));
    addSummaryRow("Time slot", time);
    addSummaryRow("Mobile", form.mobile.value.trim());
    addSummaryRow("Email", form.email.value.trim());
    addSummaryRow("Notes", notes || "None provided");

    form.hidden = true;
    confirmCard.hidden = false;
    confirmCard.focus();
  });

  bookAnother.addEventListener("click", function () {
    form.reset();
    form.hidden = false;
    confirmCard.hidden = true;
    dateInput.min = yyyy + "-" + mm + "-" + dd;
    serviceSelect.focus();
  });

  ["service", "date", "name", "mobile", "email"].forEach(function (id) {
    const field = document.getElementById(id);
    field.addEventListener("input", function () {
      clearError(id);
    });
    field.addEventListener("change", function () {
      clearError(id);
    });
  });

  form.querySelectorAll('input[name="time"]').forEach(function (input) {
    input.addEventListener("change", function () {
      clearError("time");
    });
  });
})();
