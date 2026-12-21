(function () {
  const PACKAGE_OPTIONS = {
    Wedding: [
      "Wedding · 50 pax",
      "Wedding · 100 pax",
      "Wedding · 150 pax"
    ],
    Debut: [
      "Debut · 50 pax",
      "Debut · 100 pax",
      "Debut · 150 pax"
    ],
    "Kiddie Party": [
      "Kiddie & Family · 50 pax",
      "Kiddie & Family · 100 pax",
      "Kiddie & Family · 150 pax"
    ],
    Corporate: [
      "Venue-Only · up to 100 pax",
      "Corporate · 50 pax",
      "Corporate · 100 pax",
      "Corporate · 150 pax"
    ],
    Other: [
      "Custom celebration · 50 pax",
      "Custom celebration · 100 pax",
      "Custom celebration · 150 pax"
    ]
  };

  const BASE_RATES = {
    Wedding: { 50: 58000, 100: 98000, 150: 138000 },
    Debut: { 50: 48000, 100: 82000, 150: 115000 },
    "Kiddie Party": { 50: 32000, 100: 54000, 150: 76000 },
    Corporate: { 50: 28000, 100: 48000, 150: 68000 },
    Other: { 50: 36000, 100: 62000, 150: 88000 }
  };

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.querySelector(".drawer-close");
  const eventType = document.getElementById("event-type");
  const packageSelect = document.getElementById("package-select");
  const eventDate = document.getElementById("event-date");
  const guestCount = document.getElementById("guest-count");
  const estimateValue = document.getElementById("estimate-value");
  const estimateNote = document.getElementById("estimate-note");
  const form = document.getElementById("inquiry-form");
  const formError = document.getElementById("form-error");
  const confirmPanel = document.getElementById("confirm-panel");
  const confirmDetails = document.getElementById("confirm-details");
  const resetInquiry = document.getElementById("reset-inquiry");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  let galleryIndex = 0;
  let lastFocus = null;

  function peso(value) {
    return "₱" + Math.round(value).toLocaleString("en-PH");
  }

  function tomorrowISO() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().slice(0, 10);
  }

  function interpolateRate(type, guests) {
    const table = BASE_RATES[type] || BASE_RATES.Other;
    const points = [50, 100, 150];
    if (guests <= 50) {
      return table[50] * (guests / 50);
    }
    if (guests >= 150) {
      const extra = guests - 150;
      const perGuest = (table[150] - table[100]) / 50;
      return table[150] + extra * perGuest;
    }
    const lower = guests <= 100 ? 50 : 100;
    const upper = guests <= 100 ? 100 : 150;
    const ratio = (guests - lower) / (upper - lower);
    return table[lower] + (table[upper] - table[lower]) * ratio;
  }

  function currentVenue() {
    const selected = form.querySelector('input[name="venue"]:checked');
    return selected ? selected.value : "Lariosa's Events Place";
  }

  function updateEstimate() {
    const type = eventType.value || "Wedding";
    const guests = Math.min(300, Math.max(30, Number(guestCount.value) || 100));
    const venue = currentVenue();
    const selectedPackage = packageSelect.value;
    let total = interpolateRate(type, guests);
    let note = "Sample figure in PHP for concept planning only.";

    if (selectedPackage.indexOf("Venue-Only") === 0) {
      total = 5000;
      note = "Sample venue-only rate for up to 100 guests. Illustrative only.";
    } else if (venue === "Off-site Catering") {
      total += 4500;
      note = "Includes a sample off-site setup allowance. Illustrative only.";
    } else if (guests > 100) {
      note = "The events place is described as holding up to 100 guests, so this sample treats larger counts as off-site catering.";
      total += 4500;
    }

    estimateValue.textContent = peso(total);
    estimateNote.textContent = note;
  }

  function fillPackages(preferred) {
    const type = eventType.value;
    const options = PACKAGE_OPTIONS[type] || [];
    packageSelect.innerHTML = '<option value="">Select a package</option>';
    options.forEach(function (label) {
      const option = document.createElement("option");
      option.value = label;
      option.textContent = label;
      packageSelect.appendChild(option);
    });
    if (preferred && options.indexOf(preferred) !== -1) {
      packageSelect.value = preferred;
    } else if (options.length) {
      packageSelect.value = options[Math.min(1, options.length - 1)];
    }
    updateEstimate();
  }

  function setActiveTab(buttons, panels, attr, value) {
    buttons.forEach(function (button) {
      const active = button.getAttribute(attr) === value;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });
    panels.forEach(function (panel) {
      const active = panel.getAttribute(attr.replace("-tab", "-panel")) === value;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  }

  function openDrawer() {
    drawer.hidden = false;
    backdrop.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    drawer.hidden = true;
    backdrop.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function openLightbox(index) {
    galleryIndex = index;
    const item = galleryItems[galleryIndex];
    const img = item.querySelector("img");
    lastFocus = document.activeElement;
    lightbox.hidden = false;
    lightboxImage.src = img.src.replace("w=1000", "w=1600");
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = item.querySelector("span").textContent;
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  function stepLightbox(delta) {
    const next = (galleryIndex + delta + galleryItems.length) % galleryItems.length;
    openLightbox(next);
  }

  document.querySelectorAll("[data-package-tab]").forEach(function (button) {
    button.addEventListener("click", function () {
      setActiveTab(
        document.querySelectorAll("[data-package-tab]"),
        document.querySelectorAll("[data-package-panel]"),
        "data-package-tab",
        button.getAttribute("data-package-tab")
      );
    });
  });

  document.querySelectorAll("[data-menu-tab]").forEach(function (button) {
    button.addEventListener("click", function () {
      setActiveTab(
        document.querySelectorAll("[data-menu-tab]"),
        document.querySelectorAll("[data-menu-panel]"),
        "data-menu-tab",
        button.getAttribute("data-menu-tab")
      );
    });
  });

  document.querySelectorAll(".select-package").forEach(function (button) {
    button.addEventListener("click", function () {
      const type = button.getAttribute("data-event-type");
      const pack = button.getAttribute("data-package");
      const guests = button.getAttribute("data-guests");
      eventType.value = type;
      fillPackages(pack);
      guestCount.value = guests;
      if (pack.indexOf("Venue-Only") === 0) {
        form.querySelector('input[value="Lariosa\'s Events Place"]').checked = true;
      }
      updateEstimate();
      document.getElementById("inquire").scrollIntoView({ behavior: "smooth" });
      eventDate.focus();
    });
  });

  menuToggle.addEventListener("click", openDrawer);
  drawerClose.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeDrawer);
  });

  eventDate.min = tomorrowISO();
  eventType.value = "Wedding";
  fillPackages("Wedding · 100 pax");

  eventType.addEventListener("change", function () {
    fillPackages();
  });
  packageSelect.addEventListener("change", updateEstimate);
  guestCount.addEventListener("input", updateEstimate);
  form.querySelectorAll('input[name="venue"]').forEach(function (input) {
    input.addEventListener("change", updateEstimate);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;
    const name = document.getElementById("client-name").value.trim();
    const contact = document.getElementById("client-contact").value.trim();
    const dateValue = eventDate.value;
    const guests = Number(guestCount.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!eventType.value || !packageSelect.value || !dateValue || !name || !contact) {
      formError.textContent = "Please complete event type, package, date, name, and contact details.";
      formError.hidden = false;
      return;
    }

    const chosen = new Date(dateValue + "T00:00:00");
    if (!(chosen > today)) {
      formError.textContent = "Please choose a future event date.";
      formError.hidden = false;
      return;
    }

    if (guests < 30 || guests > 300) {
      formError.textContent = "Guest count should be between 30 and 300 for this sample estimator.";
      formError.hidden = false;
      return;
    }

    const rows = [
      ["Event type", eventType.value],
      ["Package", packageSelect.value],
      ["Preferred date", dateValue],
      ["Guest count", String(guests)],
      ["Venue preference", currentVenue()],
      ["Client name", name],
      ["Contact", contact],
      ["Notes", document.getElementById("notes").value.trim() || "None"],
      ["Illustrative estimate", estimateValue.textContent]
    ];

    confirmDetails.innerHTML = rows.map(function (row) {
      return "<div><dt>" + row[0] + "</dt><dd>" + row[1] + "</dd></div>";
    }).join("");

    form.hidden = true;
    confirmPanel.hidden = false;
    confirmPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  resetInquiry.addEventListener("click", function () {
    form.reset();
    form.hidden = false;
    confirmPanel.hidden = true;
    eventDate.min = tomorrowISO();
    guestCount.value = 100;
    fillPackages();
  });

  galleryItems.forEach(function (item) {
    item.addEventListener("click", function () {
      openLightbox(Number(item.getAttribute("data-index")));
    });
  });

  document.getElementById("lightbox-prev").addEventListener("click", function () {
    stepLightbox(-1);
  });
  document.getElementById("lightbox-next").addEventListener("click", function () {
    stepLightbox(1);
  });
  lightbox.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", function (event) {
    if (!lightbox.hidden) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") stepLightbox(1);
      if (event.key === "ArrowLeft") stepLightbox(-1);
    } else if (!drawer.hidden && event.key === "Escape") {
      closeDrawer();
    }
  });

  document.querySelectorAll(".faq-toggle").forEach(function (button) {
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".faq-toggle").forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        other.nextElementSibling.hidden = true;
      });
      if (!expanded) {
        button.setAttribute("aria-expanded", "true");
        button.nextElementSibling.hidden = false;
      }
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const id = link.getAttribute("href");
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          event.preventDefault();
          const offset = header.offsetHeight + 12;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: top, behavior: "smooth" });
        }
      }
    });
  });
})();
