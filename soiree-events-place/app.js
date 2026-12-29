(function () {
  const PACKAGES = {
    "garden-ceremony": { name: "English Garden Ceremony", eventType: "Wedding", rate: 85000, includedGuests: 80, maxGuests: 120, extraGuest: 650, staycation: false },
    "garden-maison": { name: "Garden & Le Grande Maison", eventType: "Wedding", rate: 165000, includedGuests: 120, maxGuests: 160, extraGuest: 750, staycation: false },
    "estate-wedding": { name: "Full Estate Wedding", eventType: "Wedding", rate: 245000, includedGuests: 180, maxGuests: 200, extraGuest: 850, staycation: false },
    "garden-debut": { name: "Garden Debut", eventType: "Debut", rate: 72000, includedGuests: 70, maxGuests: 100, extraGuest: 550, staycation: false },
    "milestone-reception": { name: "Milestone Reception", eventType: "Debut", rate: 118000, includedGuests: 120, maxGuests: 150, extraGuest: 650, staycation: false },
    "birthday-garden": { name: "Birthday Garden Gathering", eventType: "Birthday", rate: 58000, includedGuests: 60, maxGuests: 90, extraGuest: 500, staycation: false },
    "day-retreat": { name: "Garden Day Retreat", eventType: "Corporate", rate: 48000, includedGuests: 40, maxGuests: 60, extraGuest: 450, staycation: false },
    "estate-offsite": { name: "Estate Offsite", eventType: "Corporate", rate: 96000, includedGuests: 80, maxGuests: 120, extraGuest: 550, staycation: false },
    "retreat-villa": { name: "Retreat with Villa Night", eventType: "Corporate", rate: 138000, includedGuests: 40, maxGuests: 50, extraGuest: 700, staycation: true },
    "weekday-villa": { name: "Weekday Villa Night", eventType: "Overnight Staycation", rate: 14500, includedGuests: 10, maxGuests: 14, extraGuest: 800, staycation: true },
    "weekend-villa": { name: "Weekend Villa Night", eventType: "Overnight Staycation", rate: 18800, includedGuests: 12, maxGuests: 16, extraGuest: 900, staycation: true },
    "estate-overnight": { name: "Full Estate Overnight", eventType: "Overnight Staycation", rate: 32000, includedGuests: 20, maxGuests: 28, extraGuest: 1000, staycation: true },
  };

  const LAYOUTS = {
    banquet: {
      kicker: "Banquet",
      name: "Seated dinner",
      cap: "160",
      copy: "Round tables of eight with a centre aisle, a head table facing the room, and space for a first dance after dinner.",
      best: "Weddings and plated receptions",
      flow: "Ceremony lawn, then indoor dinner",
      tab: "tab-banquet",
    },
    cocktail: {
      kicker: "Cocktail",
      name: "Standing reception",
      cap: "200",
      copy: "High tables along the walls, an open floor for mingling, and a grazing line near the garden doors.",
      best: "Cocktail hours and milestone toasts",
      flow: "Le Jardin hour, then indoor standing service",
      tab: "tab-cocktail",
    },
    theatre: {
      kicker: "Theatre",
      name: "Program seating",
      cap: "180",
      copy: "Rows facing the stage for a ceremony indoors, a corporate talk, or a program that needs every guest looking forward.",
      best: "Indoor ceremonies and retreats",
      flow: "Rows for the program, then a reset to banquet",
      tab: "tab-theatre",
    },
  };

  const VILLA_ADDON = 12500;
  const galleryItems = [
    { src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative garden pavilion ceremony", caption: "Garden pavilion — illustrative concept photography" },
    { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative floral banquet table", caption: "Floral banquet — illustrative concept photography" },
    { src: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative formal garden path", caption: "English garden path — illustrative concept photography" },
    { src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative celebration table with florals", caption: "Celebration table — illustrative concept photography" },
    { src: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative white resort villa facing a pool at dusk", caption: "Pool villa — illustrative concept photography" },
    { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative poolside wedding celebration", caption: "Poolside gathering — illustrative concept photography" },
  ];

  const navToggle = document.querySelector(".nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.querySelector(".drawer-backdrop");
  const drawerClose = document.querySelector(".drawer-close");
  const furniture = document.getElementById("floor-furniture");
  const layoutPanel = document.getElementById("layout-panel");
  const form = document.getElementById("inquiry-form");
  const packageSelect = document.getElementById("package-select");
  const eventType = document.getElementById("event-type");
  const guestCount = document.getElementById("guest-count");
  const villaAddon = document.getElementById("villa-addon");
  const eventDate = document.getElementById("event-date");
  const estimatePackage = document.getElementById("estimate-package");
  const estimateTotal = document.getElementById("estimate-total");
  const formError = document.getElementById("form-error");
  const confirmCard = document.getElementById("confirm-card");
  const confirmDetails = document.getElementById("confirm-details");
  const resetForm = document.getElementById("reset-form");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  let galleryIndex = 0;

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
    drawerClose.focus();
  }

  function closeDrawer() {
    drawer.hidden = true;
    backdrop.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
  }

  function drawBanquet() {
    const tables = [];
    const positions = [
      [90, 110], [230, 110], [370, 110], [510, 110],
      [90, 230], [230, 230], [370, 230], [510, 230],
      [160, 330], [320, 330], [480, 330],
    ];
    positions.forEach(function (pos) {
      tables.push('<circle cx="' + pos[0] + '" cy="' + pos[1] + '" r="28" fill="#1c1916" stroke="#d4b483"/>');
      tables.push('<circle cx="' + pos[0] + '" cy="' + pos[1] + '" r="8" fill="#d4b483"/>');
    });
    furniture.innerHTML = tables.join("");
  }

  function drawCocktail() {
    const bits = [];
    for (let i = 0; i < 8; i += 1) {
      const x = 70 + (i % 4) * 140;
      const y = 130 + Math.floor(i / 4) * 120;
      bits.push('<rect x="' + x + '" y="' + y + '" width="36" height="36" rx="18" fill="#1c1916" stroke="#d4b483"/>');
    }
    bits.push('<rect x="80" y="300" width="480" height="28" rx="4" fill="#1c1916" stroke="#d4b483"/>');
    bits.push('<text x="320" y="319" text-anchor="middle" fill="#d4b483" font-size="12" font-family="Jost, sans-serif">Grazing line</text>');
    furniture.innerHTML = bits.join("");
  }

  function drawTheatre() {
    const bits = [];
    for (let row = 0; row < 6; row += 1) {
      for (let col = 0; col < 10; col += 1) {
        const x = 70 + col * 52;
        const y = 100 + row * 42;
        bits.push('<rect x="' + x + '" y="' + y + '" width="28" height="22" rx="3" fill="#1c1916" stroke="#d4b483"/>');
      }
    }
    furniture.innerHTML = bits.join("");
  }

  function setLayout(key) {
    const data = LAYOUTS[key];
    document.querySelectorAll(".layout-btn").forEach(function (btn) {
      const on = btn.dataset.layout === key;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    layoutPanel.setAttribute("aria-labelledby", data.tab);
    document.getElementById("layout-kicker").textContent = data.kicker;
    document.getElementById("layout-name").textContent = data.name;
    document.getElementById("layout-cap").textContent = data.cap;
    document.getElementById("layout-copy").textContent = data.copy;
    document.getElementById("layout-best").textContent = data.best;
    document.getElementById("layout-flow").textContent = data.flow;
    document.getElementById("floor-desc").textContent = "Illustrative " + data.kicker.toLowerCase() + " layout for Le Grande Maison.";
    if (key === "cocktail") drawCocktail();
    else if (key === "theatre") drawTheatre();
    else drawBanquet();
  }

  function currentEstimate() {
    const pkg = PACKAGES[packageSelect.value];
    if (!pkg) return null;
    const guests = Math.max(1, Number(guestCount.value) || 1);
    const extra = Math.max(0, guests - pkg.includedGuests);
    let total = pkg.rate + extra * pkg.extraGuest;
    if (villaAddon.checked && !pkg.staycation) total += VILLA_ADDON;
    return { pkg: pkg, guests: guests, total: total };
  }

  function refreshEstimate() {
    const result = currentEstimate();
    if (!result) {
      estimatePackage.textContent = "Choose a package";
      estimateTotal.textContent = "PHP sample pending";
      return;
    }
    estimatePackage.textContent = result.pkg.name;
    estimateTotal.textContent = peso(result.total) + " sample";
    villaAddon.disabled = result.pkg.staycation;
    if (result.pkg.staycation) villaAddon.checked = false;
  }

  function showGallery(index) {
    galleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[galleryIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    if (!lightbox.open) lightbox.showModal();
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

  document.querySelectorAll(".layout-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLayout(btn.dataset.layout);
    });
  });

  document.querySelectorAll("[data-package-tab]").forEach(function (tab) {
    tab.addEventListener("click", function () {
      const key = tab.dataset.packageTab;
      document.querySelectorAll("[data-package-tab]").forEach(function (other) {
        const on = other === tab;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-selected", on ? "true" : "false");
      });
      document.querySelectorAll("[data-package-panel]").forEach(function (panel) {
        panel.hidden = panel.dataset.packagePanel !== key;
        panel.classList.toggle("is-active", panel.dataset.packagePanel === key);
      });
    });
  });

  document.querySelectorAll(".select-package").forEach(function (btn) {
    btn.addEventListener("click", function () {
      packageSelect.value = btn.dataset.package;
      const pkg = PACKAGES[btn.dataset.package];
      if (pkg) eventType.value = pkg.eventType;
      refreshEstimate();
      document.getElementById("inquire").scrollIntoView({ behavior: "smooth" });
    });
  });

  [packageSelect, guestCount, villaAddon].forEach(function (el) {
    el.addEventListener("input", refreshEstimate);
    el.addEventListener("change", refreshEstimate);
  });

  eventDate.min = tomorrowISO();

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;
    const name = document.getElementById("client-name").value.trim();
    const contact = document.getElementById("client-contact").value.trim();
    const result = currentEstimate();
    if (!eventType.value || !result || !eventDate.value || !name || !contact) {
      formError.hidden = false;
      formError.textContent = "Please complete the event type, package, future date, guest count, name, and contact.";
      return;
    }
    if (eventDate.value < tomorrowISO()) {
      formError.hidden = false;
      formError.textContent = "Please choose a future date.";
      return;
    }
    if (result.guests > result.pkg.maxGuests) {
      formError.hidden = false;
      formError.textContent = "This sample package allows up to " + result.pkg.maxGuests + " guests.";
      return;
    }
    confirmDetails.innerHTML =
      "<div><dt>Name</dt><dd>" + name + "</dd></div>" +
      "<div><dt>Contact</dt><dd>" + contact + "</dd></div>" +
      "<div><dt>Type</dt><dd>" + eventType.value + "</dd></div>" +
      "<div><dt>Package</dt><dd>" + result.pkg.name + "</dd></div>" +
      "<div><dt>Date</dt><dd>" + eventDate.value + "</dd></div>" +
      "<div><dt>Guests</dt><dd>" + result.guests + "</dd></div>" +
      "<div><dt>Sample estimate</dt><dd>" + peso(result.total) + "</dd></div>";
    form.hidden = true;
    confirmCard.hidden = false;
  });

  resetForm.addEventListener("click", function () {
    form.reset();
    form.hidden = false;
    confirmCard.hidden = true;
    refreshEstimate();
  });

  document.querySelectorAll(".gallery-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      showGallery(Number(btn.dataset.index));
    });
  });
  document.querySelector(".lightbox-close").addEventListener("click", function () {
    lightbox.close();
  });
  document.querySelector(".lightbox-prev").addEventListener("click", function () {
    showGallery(galleryIndex - 1);
  });
  document.querySelector(".lightbox-next").addEventListener("click", function () {
    showGallery(galleryIndex + 1);
  });
  lightbox.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") showGallery(galleryIndex + 1);
    if (event.key === "ArrowLeft") showGallery(galleryIndex - 1);
  });

  setLayout("banquet");
  refreshEstimate();
})();
