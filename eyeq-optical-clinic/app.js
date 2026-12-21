(function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.querySelector(".drawer-close");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const frames = document.querySelectorAll(".frame-card");
  const filterEmpty = document.getElementById("filter-empty");
  const form = document.getElementById("booking-form");
  const confirmCard = document.getElementById("confirm-card");
  const confirmSummary = document.getElementById("confirm-summary");
  const bookAnother = document.getElementById("book-another");
  const serviceSelect = document.getElementById("service");
  const collectionSelect = document.getElementById("collection");
  const dateInput = document.getElementById("date");
  const frameHint = document.getElementById("frame-hint");

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const yyyy = tomorrow.getFullYear();
  const mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const dd = String(tomorrow.getDate()).padStart(2, "0");
  const minDate = yyyy + "-" + mm + "-" + dd;
  dateInput.min = minDate;

  let reservedFrame = "";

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

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !drawer.hidden) {
      closeDrawer();
      menuToggle.focus();
    }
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
      frames.forEach(function (card) {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !match;
        if (match) visible += 1;
      });
      filterEmpty.hidden = visible !== 0;
    });
  });

  document.querySelectorAll(".reserve-frame").forEach(function (button) {
    button.addEventListener("click", function () {
      const collection = button.getAttribute("data-collection");
      reservedFrame = button.getAttribute("data-frame") || "";
      serviceSelect.value = "Frame + Lens Package";
      collectionSelect.value = collection;
      clearError("service");
      clearError("collection");
      frameHint.textContent = reservedFrame
        ? "Reserved sample frame: " + reservedFrame + ". Collection is synced from the catalog."
        : "Optional frame note appears here after you reserve from the catalog.";
      document.getElementById("appointment").scrollIntoView({ behavior: "smooth", block: "start" });
      collectionSelect.focus({ preventScroll: true });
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
    const collection = form.collection.value;
    const date = form.date.value;
    const time = form.time.value;

    if (!service) {
      setError("service", "Please choose a service.");
      valid = false;
    } else {
      clearError("service");
    }

    if (!collection) {
      setError("collection", "Please choose a preferred frame collection.");
      valid = false;
    } else {
      clearError("collection");
    }

    if (!date) {
      setError("date", "Please choose a preferred date.");
      valid = false;
    } else if (date < minDate) {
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
      setError("name", "Please enter the patient’s name.");
      valid = false;
    } else {
      clearError("name");
    }

    const mobileOk = mobile ? isValidMobile(mobile) : false;
    const emailOk = email ? isValidEmail(email) : false;

    if (mobile && !mobileOk) {
      setError("mobile", "Enter a Philippine mobile number, such as 09171234567.");
      valid = false;
    } else {
      clearError("mobile");
    }

    if (email && !emailOk) {
      setError("email", "Please enter a valid email address.");
      valid = false;
    } else {
      clearError("email");
    }

    if (!mobile && !email) {
      setError("contact", "Enter a mobile number, an email, or both.");
      valid = false;
    } else if ((mobile && !mobileOk) || (email && !emailOk)) {
      setError("contact", "Please correct the contact details above.");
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

    const wearer = form.querySelector('input[name="wearer"]:checked').value;
    const notes = form.notes.value.trim();
    const contactBits = [];
    if (form.mobile.value.trim()) contactBits.push(form.mobile.value.trim());
    if (form.email.value.trim()) contactBits.push(form.email.value.trim());

    confirmSummary.innerHTML = "";
    addSummaryRow("Patient", form.name.value.trim());
    addSummaryRow("Service", form.service.value);
    addSummaryRow("Frame collection", form.collection.value);
    if (reservedFrame) addSummaryRow("Reserved frame", reservedFrame);
    addSummaryRow("Preferred date", formatDate(form.date.value));
    addSummaryRow("Time slot", form.time.value);
    addSummaryRow("Glasses wearer", wearer);
    addSummaryRow("Contact", contactBits.join(" · "));
    addSummaryRow("Notes", notes || "None provided");
    addSummaryRow("Status", "Concept demo — no real submission");

    form.hidden = true;
    document.querySelector(".booking-aside").hidden = true;
    confirmCard.hidden = false;
    confirmCard.focus();
  });

  bookAnother.addEventListener("click", function () {
    form.reset();
    reservedFrame = "";
    frameHint.textContent = "Optional frame note appears here after you reserve from the catalog.";
    form.hidden = false;
    document.querySelector(".booking-aside").hidden = false;
    confirmCard.hidden = true;
    dateInput.min = minDate;
    serviceSelect.focus();
  });

  ["service", "collection", "date", "time", "name", "mobile", "email"].forEach(function (id) {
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
})();
