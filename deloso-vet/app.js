(function () {
  const navToggle = document.getElementById("nav-toggle");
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

  const catalog = {
    vet: [
      "Consultations & Checkups",
      "Core Vaccinations & Deworming",
      "Spay/Neuter & Soft-Tissue Surgery",
      "Lab Diagnostics & Ultrasound",
      "Dental Care"
    ],
    grooming: ["Full-Service Pet Grooming"]
  };

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  dateInput.min = yyyy + "-" + mm + "-" + dd;

  function currentVisitKey() {
    const selected = form.querySelector('input[name="visitType"]:checked');
    return selected && selected.value === "Pet Grooming" ? "grooming" : "vet";
  }

  function fillServices(preferred) {
    const key = currentVisitKey();
    const options = catalog[key];
    const keep = preferred && options.indexOf(preferred) !== -1 ? preferred : "";
    serviceSelect.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = key === "grooming" ? "Select a grooming service" : "Select a veterinary service";
    serviceSelect.appendChild(placeholder);
    options.forEach(function (name) {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      serviceSelect.appendChild(option);
    });
    serviceSelect.value = keep;
  }

  fillServices();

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

  function setVisitType(visit) {
    const value = visit === "grooming" ? "Pet Grooming" : "Veterinary Visit";
    const input = form.querySelector('input[name="visitType"][value="' + value + '"]');
    if (input) input.checked = true;
  }

  function goToBooking(service, visit) {
    setVisitType(visit);
    fillServices(service);
    clearError("service");
    document.getElementById("appointment").scrollIntoView({ behavior: "smooth", block: "start" });
    serviceSelect.focus({ preventScroll: true });
  }

  document.querySelectorAll(".book-service").forEach(function (button) {
    button.addEventListener("click", function () {
      goToBooking(button.getAttribute("data-service"), button.getAttribute("data-visit"));
    });
  });

  form.querySelectorAll('input[name="visitType"]').forEach(function (input) {
    input.addEventListener("change", function () {
      fillServices();
      clearError("service");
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

  function validate() {
    let valid = true;
    const service = form.service.value;
    const petType = form.querySelector('input[name="petType"]:checked');
    const petName = form.petName.value.trim();
    const breedAge = form.breedAge.value.trim();
    const date = form.date.value;
    const time = form.querySelector('input[name="time"]:checked');
    const ownerName = form.ownerName.value.trim();
    const mobile = form.mobile.value.trim();

    if (!service) {
      setError("service", "Please choose a service.");
      valid = false;
    } else {
      clearError("service");
    }

    if (!petType) {
      setError("petType", "Please choose a pet type.");
      valid = false;
    } else {
      clearError("petType");
    }

    if (petName.length < 1) {
      setError("petName", "Please enter your pet’s name.");
      valid = false;
    } else {
      clearError("petName");
    }

    if (breedAge.length < 2) {
      setError("breedAge", "Please enter breed and age.");
      valid = false;
    } else {
      clearError("breedAge");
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

    if (ownerName.length < 2) {
      setError("ownerName", "Please enter the owner’s name.");
      valid = false;
    } else {
      clearError("ownerName");
    }

    if (!isValidMobile(mobile)) {
      setError("mobile", "Enter a Philippine mobile number, such as 09171234567.");
      valid = false;
    } else {
      clearError("mobile");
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

    const visitType = form.querySelector('input[name="visitType"]:checked').value;
    const petType = form.querySelector('input[name="petType"]:checked').value;
    const time = form.querySelector('input[name="time"]:checked').value;
    const notes = form.notes.value.trim();

    confirmSummary.innerHTML = "";
    addSummaryRow("Visit type", visitType);
    addSummaryRow("Service", form.service.value);
    addSummaryRow("Pet", form.petName.value.trim() + " · " + petType);
    addSummaryRow("Breed / age", form.breedAge.value.trim());
    addSummaryRow("Preferred date", formatDate(form.date.value));
    addSummaryRow("Time slot", time);
    addSummaryRow("Owner", form.ownerName.value.trim());
    addSummaryRow("Mobile", form.mobile.value.trim());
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
    dateInput.min = yyyy + "-" + mm + "-" + dd;
    fillServices();
    serviceSelect.focus();
  });

  ["service", "date", "petName", "breedAge", "ownerName", "mobile"].forEach(function (id) {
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

  form.querySelectorAll('input[name="petType"]').forEach(function (input) {
    input.addEventListener("change", function () {
      clearError("petType");
    });
  });
})();
