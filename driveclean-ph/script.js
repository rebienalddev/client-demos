(function () {
  const SIZE_LABELS = {
    sedan: "sedan-class vehicles",
    crossover: "crossover and SUV-class vehicles",
    large: "large SUV and van-class vehicles"
  };

  const SIZE_MULTIPLIER = {
    sedan: 1,
    crossover: 1.22,
    large: 1.45
  };

  const SIZE_TO_VEHICLE = {
    sedan: "Sedan",
    crossover: "Crossover / SUV",
    large: "Large SUV / Van"
  };

  const navToggle = document.getElementById("nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const sizeButtons = document.querySelectorAll(".size-btn");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const packagePanels = document.querySelectorAll(".package-panel");
  const packageCards = document.querySelectorAll(".package-card");
  const sizeNote = document.getElementById("size-note");
  const compareStage = document.getElementById("compare-stage");
  const compareBeforeWrap = document.getElementById("compare-before-wrap");
  const compareBefore = document.querySelector(".compare-before");
  const compareHandle = document.getElementById("compare-handle");
  const compareRange = document.getElementById("compare-range");
  const form = document.getElementById("booking-form");
  const confirmCard = document.getElementById("confirm-card");
  const confirmSummary = document.getElementById("confirm-summary");
  const bookAnother = document.getElementById("book-another");
  const formError = document.getElementById("form-error");
  const dateInput = document.getElementById("preferred-date");
  const vehicleSelect = document.getElementById("vehicle-type");
  const tierSelect = document.getElementById("service-tier");

  let activeSize = "sedan";

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const minDate = yyyy + "-" + mm + "-" + dd;
  dateInput.min = minDate;

  function openDrawer() {
    drawer.hidden = false;
    backdrop.hidden = false;
    navToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-open");
  }

  function closeDrawer() {
    drawer.hidden = true;
    backdrop.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  }

  navToggle.addEventListener("click", function () {
    if (drawer.hidden) openDrawer();
    else closeDrawer();
  });
  drawerClose.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeDrawer);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !drawer.hidden) closeDrawer();
  });

  function formatPeso(value) {
    return "₱" + Math.round(value).toLocaleString("en-PH");
  }

  function updatePrices() {
    const multiplier = SIZE_MULTIPLIER[activeSize];
    packageCards.forEach(function (card) {
      const base = Number(card.getAttribute("data-base"));
      const priceNode = card.querySelector(".price-value");
      priceNode.textContent = formatPeso(base * multiplier);
    });
    sizeNote.textContent = "Showing sample rates for " + SIZE_LABELS[activeSize] + ".";
    if (!vehicleSelect.value) {
      vehicleSelect.value = SIZE_TO_VEHICLE[activeSize];
    }
  }

  sizeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeSize = button.getAttribute("data-size");
      sizeButtons.forEach(function (other) {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      vehicleSelect.value = SIZE_TO_VEHICLE[activeSize];
      updatePrices();
    });
  });

  tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const category = button.getAttribute("data-category");
      tabButtons.forEach(function (other) {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
      });
      packagePanels.forEach(function (panel) {
        const active = panel.getAttribute("data-category") === category;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
      });
    });
  });

  function prefillBooking(tier) {
    confirmCard.hidden = true;
    form.hidden = false;
    formError.hidden = true;
    if (tier) tierSelect.value = tier;
    vehicleSelect.value = SIZE_TO_VEHICLE[activeSize];
    document.getElementById("booking").scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("guest-name").focus();
  }

  document.querySelectorAll(".book-package").forEach(function (button) {
    button.addEventListener("click", function () {
      const card = button.closest(".package-card");
      prefillBooking(card.getAttribute("data-tier"));
    });
  });

  function syncCompareImageWidth() {
    if (!compareStage || !compareBefore) return;
    compareBefore.style.width = compareStage.clientWidth + "px";
  }

  function setCompare(value) {
    const split = Math.max(0, Math.min(100, Number(value)));
    compareBeforeWrap.style.width = split + "%";
    compareHandle.style.left = split + "%";
    compareRange.value = String(split);
    compareRange.setAttribute("aria-valuenow", String(Math.round(split)));
  }

  compareRange.addEventListener("input", function () {
    setCompare(compareRange.value);
  });
  window.addEventListener("resize", syncCompareImageWidth);
  syncCompareImageWidth();
  setCompare(compareRange.value);

  document.querySelectorAll(".craft-toggle").forEach(function (button) {
    button.addEventListener("click", function () {
      const card = button.closest(".craft-card");
      const before = card.querySelector(".craft-before");
      const after = card.querySelector(".craft-after");
      const showingAfter = button.getAttribute("aria-pressed") === "true";
      before.hidden = !showingAfter;
      after.hidden = showingAfter;
      button.setAttribute("aria-pressed", String(!showingAfter));
      button.textContent = showingAfter ? "Show after finish" : "Show before frame";
    });
  });

  document.querySelectorAll(".faq-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      document.querySelectorAll(".faq-btn").forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
        if (otherPanel) otherPanel.hidden = true;
      });
      if (!expanded) {
        button.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    });
  });

  function isSunday(value) {
    const date = new Date(value + "T00:00:00");
    return date.getDay() === 0;
  }

  function validContact(value) {
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const compact = value.replace(/[\s()-]/g, "");
    const mobile = /^(\+?63|0)?9\d{9}$/;
    return email.test(value) || mobile.test(compact);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("guest-contact").value.trim();
    const vehicle = vehicleSelect.value;
    const tier = tierSelect.value;
    const date = dateInput.value;
    const time = document.getElementById("preferred-time").value;
    const notes = document.getElementById("guest-notes").value.trim();

    let message = "";
    if (!name) message = "Please enter your full name.";
    else if (!validContact(contact)) message = "Please enter a valid mobile number or email address.";
    else if (!vehicle) message = "Please select a vehicle type.";
    else if (!tier) message = "Please select a service tier.";
    else if (!date) message = "Please choose a preferred date.";
    else if (date < minDate) message = "Please choose today or a future date.";
    else if (isSunday(date)) message = "The studio is closed on Sundays in this sample schedule. Please choose Monday to Saturday.";
    else if (!time) message = "Please choose a preferred time.";

    if (message) {
      formError.hidden = false;
      formError.textContent = message;
      return;
    }

    formError.hidden = true;
    const rows = [
      ["Name", name],
      ["Contact", contact],
      ["Vehicle", vehicle],
      ["Package", tier],
      ["Date", date],
      ["Time", time],
      ["Notes", notes || "None"]
    ];
    confirmSummary.innerHTML = rows.map(function (row) {
      return "<div><dt>" + escapeHtml(row[0]) + "</dt><dd>" + escapeHtml(row[1]) + "</dd></div>";
    }).join("");
    form.hidden = true;
    confirmCard.hidden = false;
    confirmCard.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  bookAnother.addEventListener("click", function () {
    form.reset();
    vehicleSelect.value = SIZE_TO_VEHICLE[activeSize];
    confirmCard.hidden = true;
    form.hidden = false;
    document.getElementById("guest-name").focus();
  });

  updatePrices();
})();
