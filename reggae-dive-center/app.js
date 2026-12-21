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
    refresher: { name: "Scuba Refresher & Fun Dives", rate: 8000, minCert: "open-water" },
  };

  const CERT_RANK = {
    "non-diver": 0,
    "open-water": 1,
    advanced: 2,
    rescue: 3,
  };

  const CERT_LABEL = {
    "non-diver": "Non-Diver",
    "open-water": "Open Water",
    advanced: "Advanced",
    rescue: "Rescue+",
  };

  const GEAR_RATE = 800;

  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative scuba divers beside a reef overhang and schooling fish",
      caption: "Wreck-side divers — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative limestone cliffs around a turquoise lagoon",
      caption: "Limestone lagoon — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative coral garden with tropical fish",
      caption: "Coral garden — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative aerial view of boats on clear tropical water",
      caption: "Dive boats — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative coral wall with orange reef fish",
      caption: "Reef wall — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative school of silver fish underwater",
      caption: "Schooling fish — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative sea turtle in blue water",
      caption: "Sea turtle — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative limestone islands in turquoise water",
      caption: "Limestone islands — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1544551763-92ab472cad5d?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative scuba diver beside coral and anemone",
      caption: "Reef diver — illustrative concept photography",
    },
  ];

  const peso = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  });

  const navToggle = document.querySelector(".nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.querySelector(".drawer-close");

  function setDrawer(open) {
    drawer.hidden = !open;
    backdrop.hidden = !open;
    drawer.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("nav-open", open);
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

  const filterButtons = document.querySelectorAll(".filter-btn");
  const packageCards = document.querySelectorAll(".package-card");
  const filterEmpty = document.getElementById("filter-empty");

  function applyFilter(filter) {
    filterButtons.forEach(function (item) {
      const active = item.dataset.filter === filter;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    let visible = 0;
    packageCards.forEach(function (card) {
      const categories = (card.dataset.category || "").split(/\s+/);
      const match = filter === "all" || categories.indexOf(filter) !== -1;
      card.hidden = !match;
      if (match) visible += 1;
    });
    filterEmpty.hidden = visible !== 0;
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.dataset.filter);
    });
  });

  document.querySelectorAll('a[href="#courses"]').forEach(function (link) {
    link.addEventListener("click", function () {
      applyFilter("padi");
    });
  });

  document.querySelectorAll('a[href="#dives"]').forEach(function (link) {
    link.addEventListener("click", function () {
      applyFilter("all");
    });
  });

  const galleryGrid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  let galleryIndex = 0;
  let lastFocus = null;

  function showGallery(index) {
    galleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[galleryIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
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

  galleryGrid.addEventListener("click", function (event) {
    const item = event.target.closest(".gallery-item");
    if (!item) return;
    openLightbox(Number(item.dataset.index));
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector("[data-close-lightbox]").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", function () {
    showGallery(galleryIndex - 1);
  });
  lightbox.querySelector(".lightbox-next").addEventListener("click", function () {
    showGallery(galleryIndex + 1);
  });

  document.addEventListener("keydown", function (event) {
    if (!drawer.hidden && event.key === "Escape") {
      setDrawer(false);
    }
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showGallery(galleryIndex - 1);
    if (event.key === "ArrowRight") showGallery(galleryIndex + 1);
  });

  document.querySelectorAll(".faq-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      button.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });

  const packageSelect = document.getElementById("package-select");
  const certSelect = document.getElementById("cert-select");
  const diversInput = document.getElementById("divers");
  const diveDate = document.getElementById("dive-date");
  const gearRental = document.getElementById("gear-rental");
  const packageLine = document.getElementById("package-line");
  const diversLine = document.getElementById("divers-line");
  const subtotalLine = document.getElementById("subtotal-line");
  const gearLine = document.getElementById("gear-line");
  const totalValue = document.getElementById("total-value");
  const form = document.getElementById("booking-form");
  const formError = document.getElementById("form-error");
  const certNote = document.getElementById("cert-note");
  const confirmCard = document.getElementById("confirm-card");
  const confirmDetails = document.getElementById("confirm-details");
  const resetForm = document.getElementById("reset-form");
  const estimateCard = document.querySelector(".estimate-card");

  function isoDate(date) {
    const offset = date.getTimezoneOffset();
    const local = new Date(date.getTime() - offset * 60000);
    return local.toISOString().slice(0, 10);
  }

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  diveDate.min = isoDate(tomorrow);

  function parseDate(value) {
    if (!value) return null;
    const parts = value.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function isFutureDate(value) {
    const selected = parseDate(value);
    if (!selected) return false;
    const start = parseDate(isoDate(new Date()));
    return selected > start;
  }

  function diverCount() {
    return Math.max(Number(diversInput.value) || 1, 1);
  }

  function gearTotal(count) {
    return gearRental.checked ? GEAR_RATE * count : 0;
  }

  function updateCertNote() {
    const selected = PACKAGES[packageSelect.value];
    const cert = certSelect.value;
    if (!selected || !cert) {
      certNote.hidden = true;
      certNote.textContent = "";
      return;
    }
    if (CERT_RANK[cert] < CERT_RANK[selected.minCert]) {
      certNote.hidden = false;
      certNote.textContent =
        selected.name +
        " is listed for " +
        CERT_LABEL[selected.minCert] +
        " or higher in this sample catalog. You can still send the concept inquiry.";
      return;
    }
    certNote.hidden = true;
    certNote.textContent = "";
  }

  function updateEstimate() {
    const selected = PACKAGES[packageSelect.value];
    const count = diverCount();
    diversLine.textContent = String(count);
    gearLine.textContent = gearRental.checked
      ? peso.format(gearTotal(count)) + " sample rental"
      : "Not added";

    if (!selected) {
      packageLine.textContent = "Select a sample package";
      subtotalLine.textContent = "—";
      totalValue.textContent = "Select a package";
      updateCertNote();
      return;
    }

    const subtotal = selected.rate * count;
    packageLine.textContent = selected.name + " · " + peso.format(selected.rate) + " / diver";
    subtotalLine.textContent = peso.format(subtotal);
    totalValue.textContent = peso.format(subtotal + gearTotal(count));
    updateCertNote();
  }

  ["change", "input"].forEach(function (eventName) {
    packageSelect.addEventListener(eventName, updateEstimate);
    certSelect.addEventListener(eventName, updateEstimate);
    diversInput.addEventListener(eventName, updateEstimate);
    diveDate.addEventListener(eventName, updateEstimate);
    gearRental.addEventListener(eventName, updateEstimate);
  });

  function scrollToBooking() {
    document.getElementById("book").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.querySelectorAll(".select-dive").forEach(function (button) {
    button.addEventListener("click", function () {
      packageSelect.value = button.dataset.package;
      updateEstimate();
      scrollToBooking();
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

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;

    const selected = PACKAGES[packageSelect.value];
    const cert = certSelect.value;
    const count = Number(diversInput.value);
    const name = document.getElementById("diver-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const notes = document.getElementById("notes").value.trim();

    if (!selected) {
      showError("Please choose a sample dive package or course.");
      packageSelect.focus();
      return;
    }
    if (!cert) {
      showError("Please choose a certification level.");
      certSelect.focus();
      return;
    }
    if (!count || count < 1) {
      showError("Please enter the number of divers.");
      diversInput.focus();
      return;
    }
    if (!diveDate.value) {
      showError("Please choose a preferred dive date.");
      diveDate.focus();
      return;
    }
    if (!isFutureDate(diveDate.value)) {
      showError("Please choose a future dive date.");
      diveDate.focus();
      return;
    }
    if (!name) {
      showError("Please enter the diver name.");
      document.getElementById("diver-name").focus();
      return;
    }
    if (!isContactValid(contact)) {
      showError("Please enter a valid email address or WhatsApp number.");
      document.getElementById("contact").focus();
      return;
    }

    const total = selected.rate * count + gearTotal(count);
    const reference =
      "RDC-" + isoDate(new Date()).replace(/-/g, "") + "-" + String(Math.floor(Math.random() * 9000) + 1000);
    const rows = [
      ["Reference", reference],
      ["Package", selected.name],
      ["Certification", CERT_LABEL[cert]],
      ["Divers", String(count)],
      ["Preferred date", diveDate.value],
      ["Gear rental", gearRental.checked ? "Requested" : "Not requested"],
      ["Name", name],
      ["Contact", contact],
      ["Illustrative total", peso.format(total)],
    ];
    if (notes) rows.push(["Notes", notes]);

    confirmDetails.innerHTML = rows
      .map(function (row) {
        return "<div><dt>" + escapeHtml(row[0]) + "</dt><dd>" + escapeHtml(row[1]) + "</dd></div>";
      })
      .join("");

    form.hidden = true;
    estimateCard.hidden = true;
    confirmCard.hidden = false;
    confirmCard.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  resetForm.addEventListener("click", function () {
    form.reset();
    diversInput.value = "2";
    gearRental.checked = true;
    form.hidden = false;
    estimateCard.hidden = false;
    confirmCard.hidden = true;
    formError.hidden = true;
    updateEstimate();
    packageSelect.focus();
  });

  updateEstimate();
})();
