(function () {
  const PACKAGES = {
    "garden-ceremony": {
      name: "English Garden Ceremony",
      eventType: "Wedding",
      rate: 85000,
      includedGuests: 80,
      maxGuests: 120,
      extraGuest: 650,
      staycation: false,
    },
    "garden-maison": {
      name: "Garden & Le Grande Maison",
      eventType: "Wedding",
      rate: 165000,
      includedGuests: 120,
      maxGuests: 160,
      extraGuest: 750,
      staycation: false,
    },
    "estate-wedding": {
      name: "Full Estate Wedding",
      eventType: "Wedding",
      rate: 245000,
      includedGuests: 180,
      maxGuests: 200,
      extraGuest: 850,
      staycation: false,
    },
    "garden-debut": {
      name: "Garden Debut",
      eventType: "Debut",
      rate: 72000,
      includedGuests: 70,
      maxGuests: 100,
      extraGuest: 550,
      staycation: false,
    },
    "milestone-reception": {
      name: "Milestone Reception",
      eventType: "Debut",
      rate: 118000,
      includedGuests: 120,
      maxGuests: 150,
      extraGuest: 650,
      staycation: false,
    },
    "birthday-garden": {
      name: "Birthday Garden Gathering",
      eventType: "Birthday",
      rate: 58000,
      includedGuests: 60,
      maxGuests: 90,
      extraGuest: 500,
      staycation: false,
    },
    "day-retreat": {
      name: "Garden Day Retreat",
      eventType: "Corporate",
      rate: 48000,
      includedGuests: 40,
      maxGuests: 60,
      extraGuest: 450,
      staycation: false,
    },
    "estate-offsite": {
      name: "Estate Offsite",
      eventType: "Corporate",
      rate: 96000,
      includedGuests: 80,
      maxGuests: 120,
      extraGuest: 550,
      staycation: false,
    },
    "retreat-villa": {
      name: "Retreat with Villa Night",
      eventType: "Corporate",
      rate: 138000,
      includedGuests: 40,
      maxGuests: 50,
      extraGuest: 700,
      staycation: true,
    },
    "weekday-villa": {
      name: "Weekday Villa Night",
      eventType: "Overnight Staycation",
      rate: 14500,
      includedGuests: 10,
      maxGuests: 14,
      extraGuest: 800,
      staycation: true,
    },
    "weekend-villa": {
      name: "Weekend Villa Night",
      eventType: "Overnight Staycation",
      rate: 18800,
      includedGuests: 12,
      maxGuests: 16,
      extraGuest: 900,
      staycation: true,
    },
    "estate-overnight": {
      name: "Full Estate Overnight",
      eventType: "Overnight Staycation",
      rate: 32000,
      includedGuests: 20,
      maxGuests: 28,
      extraGuest: 1000,
      staycation: true,
    },
  };

  const VILLA_ADDON = 12500;

  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=2000&q=80",
      alt: "Illustrative garden pavilion ceremony",
      caption: "Garden pavilion — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative floral banquet table",
      caption: "Floral banquet — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative formal garden path",
      caption: "English garden path — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative celebration table with florals",
      caption: "Celebration table — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative resort villa and pool",
      caption: "Pool villa — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative poolside wedding gathering",
      caption: "Poolside gathering — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative lawn ceremony chairs",
      caption: "Lawn ceremony — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative villa suite",
      caption: "Villa suite — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative garden portrait",
      caption: "Garden portrait — illustrative concept photography",
    },
  ];

  const peso = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  });

  const navToggle = document.querySelector(".nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.querySelector(".drawer-backdrop");
  const drawerClose = document.querySelector(".drawer-close");

  function setDrawer(open) {
    drawer.hidden = !open;
    backdrop.hidden = !open;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  navToggle.addEventListener("click", function () {
    setDrawer(drawer.hidden);
  });
  drawerClose.addEventListener("click", function () {
    setDrawer(false);
  });
  backdrop.addEventListener("click", function () {
    setDrawer(false);
  });
  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setDrawer(false);
    });
  });

  const tabs = document.querySelectorAll("[data-package-tab]");
  const panels = document.querySelectorAll("[data-package-panel]");

  function activateTab(name) {
    tabs.forEach(function (tab) {
      const active = tab.dataset.packageTab === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    panels.forEach(function (panel) {
      const active = panel.dataset.packagePanel === name;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activateTab(tab.dataset.packageTab);
    });
  });

  const eventType = document.getElementById("event-type");
  const packageSelect = document.getElementById("package-select");
  const eventDate = document.getElementById("event-date");
  const guestCount = document.getElementById("guest-count");
  const villaAddon = document.getElementById("villa-addon");
  const estimatePackage = document.getElementById("estimate-package");
  const estimateTotal = document.getElementById("estimate-total");
  const estimateNote = document.getElementById("estimate-note");
  const form = document.getElementById("inquiry-form");
  const formError = document.getElementById("form-error");
  const confirmCard = document.getElementById("confirm-card");
  const confirmDetails = document.getElementById("confirm-details");
  const resetForm = document.getElementById("reset-form");

  function isoDate(date) {
    const offset = date.getTimezoneOffset();
    const local = new Date(date.getTime() - offset * 60000);
    return local.toISOString().slice(0, 10);
  }

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  eventDate.min = isoDate(tomorrow);

  function selectedPackage() {
    return PACKAGES[packageSelect.value] || null;
  }

  function guestNumber() {
    return Number(guestCount.value);
  }

  function computeEstimate() {
    const pack = selectedPackage();
    const guests = guestNumber();
    if (!pack || !guests || guests < 1) return null;

    const extraGuests = Math.max(0, guests - pack.includedGuests);
    const extraCost = extraGuests * pack.extraGuest;
    const villaCost = !pack.staycation && villaAddon.checked ? VILLA_ADDON : 0;
    return {
      pack: pack,
      guests: guests,
      extraGuests: extraGuests,
      extraCost: extraCost,
      villaCost: villaCost,
      total: pack.rate + extraCost + villaCost,
    };
  }

  function updateEstimate() {
    const pack = selectedPackage();
    villaAddon.disabled = Boolean(pack && pack.staycation);
    if (pack && pack.staycation) villaAddon.checked = false;

    if (pack) {
      guestCount.max = String(pack.maxGuests);
    }

    const estimate = computeEstimate();
    if (!estimate) {
      estimatePackage.textContent = pack ? pack.name : "Choose a package";
      estimateTotal.textContent = "PHP sample pending";
      estimateNote.textContent = "Guest count, extra-guest samples, and the villa add-on update this figure. Rates are illustrative only.";
      return;
    }

    estimatePackage.textContent = estimate.pack.name;
    estimateTotal.textContent = peso.format(estimate.total);

    const notes = [
      "Base sample " + peso.format(estimate.pack.rate),
    ];
    if (estimate.extraGuests) {
      notes.push(estimate.extraGuests + " extra guests × " + peso.format(estimate.pack.extraGuest));
    }
    if (estimate.villaCost) {
      notes.push("Overnight villa add-on " + peso.format(estimate.villaCost));
    }
    notes.push("Illustrative only.");
    estimateNote.textContent = notes.join(" · ");
  }

  function syncTypeFromPackage() {
    const pack = selectedPackage();
    if (pack) eventType.value = pack.eventType;
    updateEstimate();
  }

  ["change", "input"].forEach(function (eventName) {
    packageSelect.addEventListener(eventName, syncTypeFromPackage);
    guestCount.addEventListener(eventName, updateEstimate);
    villaAddon.addEventListener(eventName, updateEstimate);
    eventType.addEventListener(eventName, updateEstimate);
  });

  document.querySelectorAll(".select-package").forEach(function (button) {
    button.addEventListener("click", function () {
      const pack = PACKAGES[button.dataset.package];
      if (!pack) return;
      packageSelect.value = button.dataset.package;
      eventType.value = pack.eventType;
      guestCount.value = String(pack.includedGuests);
      updateEstimate();
      document.getElementById("inquire").scrollIntoView({ behavior: "smooth", block: "start" });
      packageSelect.focus();
    });
  });

  function showError(message) {
    formError.hidden = false;
    formError.textContent = message;
  }

  function isContactValid(value) {
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phone = /^[+\d][\d\s()-]{7,}$/;
    return email.test(value) || phone.test(value);
  }

  function isFutureDate(value) {
    if (!value) return false;
    return value >= isoDate(tomorrow);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;

    const pack = selectedPackage();
    const guests = guestNumber();
    const name = document.getElementById("client-name").value.trim();
    const contact = document.getElementById("client-contact").value.trim();
    const notes = document.getElementById("event-notes").value.trim();
    const estimate = computeEstimate();

    if (!eventType.value) {
      showError("Please choose an event or stay type.");
      eventType.focus();
      return;
    }
    if (!pack) {
      showError("Please choose a package.");
      packageSelect.focus();
      return;
    }
    if (!isFutureDate(eventDate.value)) {
      showError("Please choose a preferred date after today.");
      eventDate.focus();
      return;
    }
    if (!guests || guests < 1) {
      showError("Please enter an estimated guest count.");
      guestCount.focus();
      return;
    }
    if (guests > pack.maxGuests) {
      showError(pack.name + " hosts up to " + pack.maxGuests + " guests in this sample catalog.");
      guestCount.focus();
      return;
    }
    if (!name) {
      showError("Please enter the client name.");
      document.getElementById("client-name").focus();
      return;
    }
    if (!isContactValid(contact)) {
      showError("Please enter a valid mobile number or email address.");
      document.getElementById("client-contact").focus();
      return;
    }

    const reference = "SEP-" + isoDate(new Date()).replace(/-/g, "") + "-" + String(Math.floor(Math.random() * 9000) + 1000);
    const rows = [
      ["Reference", reference],
      ["Type", eventType.value],
      ["Package", pack.name],
      ["Preferred date", eventDate.value],
      ["Guests", String(guests)],
      ["Overnight villa", pack.staycation ? "Included in staycation" : villaAddon.checked ? "Sample add-on selected" : "Not selected"],
      ["Name", name],
      ["Contact", contact],
      ["Sample estimate", peso.format(estimate.total)],
    ];
    if (notes) rows.push(["Notes", notes]);

    confirmDetails.innerHTML = rows
      .map(function (row) {
        return "<div><dt>" + escapeHtml(row[0]) + "</dt><dd>" + escapeHtml(row[1]) + "</dd></div>";
      })
      .join("");

    form.hidden = true;
    confirmCard.hidden = false;
    confirmCard.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  resetForm.addEventListener("click", function () {
    form.reset();
    form.hidden = false;
    confirmCard.hidden = true;
    formError.hidden = true;
    guestCount.value = "80";
    eventDate.min = isoDate(tomorrow);
    updateEstimate();
  });

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.querySelectorAll(".faq-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".faq-btn").forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        document.getElementById(other.getAttribute("aria-controls")).hidden = true;
      });
      if (!expanded) {
        button.setAttribute("aria-expanded", "true");
        document.getElementById(button.getAttribute("aria-controls")).hidden = false;
      }
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  let galleryIndex = 0;
  let lastFocus = null;

  function renderLightbox() {
    const item = galleryItems[galleryIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  }

  function openLightbox(index) {
    galleryIndex = index;
    lastFocus = document.activeElement;
    renderLightbox();
    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }
  }

  function closeLightbox() {
    if (typeof lightbox.close === "function") {
      lightbox.close();
    } else {
      lightbox.removeAttribute("open");
    }
    if (lastFocus) lastFocus.focus();
  }

  function stepLightbox(delta) {
    galleryIndex = (galleryIndex + delta + galleryItems.length) % galleryItems.length;
    renderLightbox();
  }

  document.querySelectorAll(".gallery-item").forEach(function (button) {
    button.addEventListener("click", function () {
      openLightbox(Number(button.dataset.index));
    });
  });

  document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  document.querySelector(".lightbox-prev").addEventListener("click", function () {
    stepLightbox(-1);
  });
  document.querySelector(".lightbox-next").addEventListener("click", function () {
    stepLightbox(1);
  });

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", function (event) {
    if (drawer && !drawer.hidden && event.key === "Escape") {
      setDrawer(false);
    }
    if (!lightbox.open) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox();
    }
    if (event.key === "ArrowRight") stepLightbox(1);
    if (event.key === "ArrowLeft") stepLightbox(-1);
  });

  updateEstimate();
})();
