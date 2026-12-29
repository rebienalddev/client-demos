(function () {
  const PACKAGES = {
    "wreck-circuit": { name: "Coron Wreck Circuit", rate: 7000, minCert: "open-water" },
    "deep-wreck": { name: "Deeper Wreck Day", rate: 8500, minCert: "advanced" },
    "wreck-specialty": { name: "PADI Wreck Specialty", rate: 22000, minCert: "advanced" },
    "barracuda-lake": { name: "Barracuda Lake & Twin Peaks", rate: 7000, minCert: "open-water" },
    "siete-pecados": { name: "Siete Pecados Reef Day", rate: 6500, minCert: "open-water" },
    "cathedral-reef": { name: "Cathedral Cave & Reef Circuit", rate: 8000, minCert: "advanced" },
    "open-water": { name: "PADI Open Water Diver", rate: 27000, minCert: "non-diver" },
    "advanced-ow": { name: "PADI Advanced Open Water", rate: 24000, minCert: "open-water" },
    rescue: { name: "PADI Rescue Diver", rate: 25000, minCert: "advanced" },
    "discover-scuba": { name: "PADI Discover Scuba Diving", rate: 7000, minCert: "non-diver" },
    refresher: { name: "Scuba Refresher & Fun Dives", rate: 8000, minCert: "open-water" }
  };

  const COURSES = {
    "discover-scuba": { name: "PADI Discover Scuba Diving", copy: "A sample first-breath day for guests without a certification, with a pool or confined briefing and two shallow open-water dives." },
    "open-water": { name: "PADI Open Water Diver", copy: "A sample 2–3 day course for first certification, with confined-water skills and open-water training dives around Coron." },
    "advanced-ow": { name: "PADI Advanced Open Water", copy: "A sample two-day course for certified Open Water divers who want deeper profiles and adventure dives, including a wreck option." },
    rescue: { name: "PADI Rescue Diver", copy: "A sample two-day rescue course covering self-rescue, diver assistance, and emergency management." },
    "wreck-specialty": { name: "PADI Wreck Specialty", copy: "A two-day sample specialty for certified advanced divers who want structured wreck procedures and mapping practice." }
  };

  const CERT_RANK = { "non-diver": 0, "open-water": 1, advanced: 2, rescue: 3 };
  const GEAR_RATE = 800;

  const navToggle = document.querySelector(".nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.querySelector(".drawer-close");
  const packageSelect = document.getElementById("package-select");
  const certSelect = document.getElementById("cert-select");
  const diversInput = document.getElementById("divers");
  const gearRental = document.getElementById("gear-rental");
  const dateInput = document.getElementById("dive-date");
  const form = document.getElementById("booking-form");
  const formError = document.getElementById("form-error");
  const certNote = document.getElementById("cert-note");
  const confirmCard = document.getElementById("confirm-card");
  let courseKey = "discover-scuba";

  function peso(value) {
    return "₱" + Math.round(value).toLocaleString("en-PH");
  }

  function tomorrowISO() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().slice(0, 10);
  }

  function openDrawer() {
    drawer.hidden = false;
    backdrop.hidden = false;
    navToggle.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    drawer.hidden = true;
    backdrop.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
  }

  function refreshCourse() {
    const course = COURSES[courseKey];
    const divers = Math.max(1, Number(document.getElementById("course-divers").value) || 1);
    const gear = document.getElementById("course-gear").checked ? GEAR_RATE * divers : 0;
    const total = PACKAGES[courseKey].rate * divers + gear;
    document.getElementById("course-name").textContent = course.name;
    document.getElementById("course-copy").textContent = course.copy;
    document.getElementById("course-total").textContent = peso(total);
    document.getElementById("course-note").textContent = divers + " divers · sample course rate" + (gear ? " plus rental" : "");
    document.getElementById("course-select").dataset.package = courseKey;
  }

  function refreshEstimate() {
    const pkg = PACKAGES[packageSelect.value];
    const divers = Math.max(1, Number(diversInput.value) || 1);
    document.getElementById("divers-line").textContent = String(divers);
    if (!pkg) {
      document.getElementById("package-line").textContent = "Select a sample package";
      document.getElementById("subtotal-line").textContent = "—";
      document.getElementById("total-value").textContent = "Select a package";
      return;
    }
    const subtotal = pkg.rate * divers;
    const gear = gearRental.checked ? GEAR_RATE * divers : 0;
    document.getElementById("package-line").textContent = pkg.name;
    document.getElementById("subtotal-line").textContent = peso(subtotal);
    document.getElementById("gear-line").textContent = gear ? peso(gear) + " sample" : "No rental";
    document.getElementById("total-value").textContent = peso(subtotal + gear) + " sample";
    if (certSelect.value && CERT_RANK[certSelect.value] < CERT_RANK[pkg.minCert]) {
      certNote.hidden = false;
      certNote.textContent = "This sample package asks for a higher certification. The shop would confirm eligibility in person.";
    } else {
      certNote.hidden = true;
    }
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

  document.querySelectorAll(".step").forEach(function (btn) {
    btn.addEventListener("click", function () {
      courseKey = btn.dataset.course;
      document.querySelectorAll(".step").forEach(function (other) {
        other.classList.toggle("is-active", other === btn);
      });
      refreshCourse();
    });
  });
  document.getElementById("course-divers").addEventListener("input", refreshCourse);
  document.getElementById("course-gear").addEventListener("change", refreshCourse);

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach(function (other) {
        const on = other === btn;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-pressed", on ? "true" : "false");
      });
      document.querySelectorAll(".package-card").forEach(function (card) {
        card.hidden = filter !== "all" && card.dataset.category.indexOf(filter) === -1;
      });
    });
  });

  document.querySelectorAll(".select-dive").forEach(function (btn) {
    btn.addEventListener("click", function () {
      packageSelect.value = btn.dataset.package;
      refreshEstimate();
      document.getElementById("book").scrollIntoView({ behavior: "smooth" });
    });
  });

  [packageSelect, certSelect, diversInput, gearRental].forEach(function (el) {
    el.addEventListener("input", refreshEstimate);
    el.addEventListener("change", refreshEstimate);
  });

  dateInput.min = tomorrowISO();

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;
    const pkg = PACKAGES[packageSelect.value];
    const name = document.getElementById("diver-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    if (!pkg || !certSelect.value || !dateInput.value || !name || !contact) {
      formError.hidden = false;
      formError.textContent = "Please complete the package, certification, date, name, and contact.";
      return;
    }
    if (dateInput.value < tomorrowISO()) {
      formError.hidden = false;
      formError.textContent = "Please choose a future dive date.";
      return;
    }
    document.getElementById("confirm-details").innerHTML =
      "<div><dt>Package</dt><dd>" + pkg.name + "</dd></div>" +
      "<div><dt>Divers</dt><dd>" + diversInput.value + "</dd></div>" +
      "<div><dt>Date</dt><dd>" + dateInput.value + "</dd></div>" +
      "<div><dt>Sample total</dt><dd>" + document.getElementById("total-value").textContent + "</dd></div>";
    form.parentElement.hidden = true;
    confirmCard.hidden = false;
  });

  document.getElementById("reset-form").addEventListener("click", function () {
    form.reset();
    form.parentElement.hidden = false;
    confirmCard.hidden = true;
    refreshEstimate();
  });

  refreshCourse();
  refreshEstimate();
})();
