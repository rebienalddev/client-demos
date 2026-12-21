(function () {
  const TOURS = {
    "tour-a": {
      name: "Tour A — Lagoons",
      joiner: 1500,
      private: 10000,
      joinerCap: 20,
      privateCap: 10,
      privateOnly: false,
      lagoonFee: true,
    },
    "tour-b": {
      name: "Tour B — Caves & Sandbars",
      joiner: 1600,
      private: 10500,
      joinerCap: 20,
      privateCap: 10,
      privateOnly: false,
      lagoonFee: false,
    },
    "tour-c": {
      name: "Tour C — Hidden Beaches",
      joiner: 1700,
      private: 11000,
      joinerCap: 20,
      privateCap: 10,
      privateOnly: false,
      lagoonFee: false,
    },
    "tour-d": {
      name: "Tour D — Calm Coves",
      joiner: 1500,
      private: 10500,
      joinerCap: 20,
      privateCap: 10,
      privateOnly: false,
      lagoonFee: true,
    },
    "private-highlights": {
      name: "Private Highlights Tour",
      joiner: 14000,
      private: 14000,
      joinerCap: 10,
      privateCap: 10,
      privateOnly: true,
      lagoonFee: true,
    },
    "multiday-ac": {
      name: "Private Tour A + C Weekend",
      joiner: 22000,
      private: 22000,
      joinerCap: 10,
      privateCap: 10,
      privateOnly: true,
      lagoonFee: true,
    },
    "speedboat-combo": {
      name: "Speedboat Combo A + C",
      joiner: 20000,
      private: 20000,
      joinerCap: 8,
      privateCap: 8,
      privateOnly: true,
      lagoonFee: true,
    },
  };

  const ADDONS = {
    "clear-kayak": { name: "Clear Kayak Rental", price: 450 },
    "snorkel-shoes": { name: "Snorkel & Aqua Shoes", price: 250 },
    "van-transfer": { name: "Puerto Princesa / Lio Van Transfer", price: 1800 },
  };

  const PICKUPS = {
    town: "El Nido town proper",
    corong: "Corong-Corong",
    "las-cabanas": "Las Cabañas",
    lio: "Lio / airport area",
    nacpan: "Nacpan / inland north",
    meet: "Meet at the town beach jump-off",
  };

  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1583685173048-342a162bb888?auto=format&fit=crop&w=2000&q=80",
      alt: "Illustrative aerial El Nido lagoons with tour boats",
      caption: "Lagoon aerial — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1714707839215-23b307338d1a?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative bangka below limestone cliffs",
      caption: "Cliffside bangka — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative white-sand tropical beach cove",
      caption: "Hidden cove — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1504619679259-7db48eb87a0b?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative kayaking in crystal lagoon water",
      caption: "Lagoon kayak — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1760548759043-44de2ad650c5?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative sandbar with island-hopping boats",
      caption: "Sandbar stop — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1531761535209-180857e963b9?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative El Nido town bay from above",
      caption: "Town bay — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1758782552293-bbc834452bf3?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative aerial Bacuit Bay lagoons",
      caption: "Bacuit lagoons — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1764100521012-8610e9877ed3?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative outrigger boat on clear water",
      caption: "Outrigger boat — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1521650559166-6b588715bc62?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative bangka beside a pale Palawan sandbar",
      caption: "Sandbar bangka — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1489710020360-66e504159b43?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative Filipino beach lunch laid on banana leaves",
      caption: "Beach lunch — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1538132787915-ff0a2f7e3c4a?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative palm-lined white-sand Palawan beach",
      caption: "Palm beach — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1505370632420-d1e987d5c75c?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative limestone overhang above clear turquoise water",
      caption: "Clear shallows — illustrative concept photography",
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
  const filterButtons = document.querySelectorAll(".filter-btn");
  const catalogModeButtons = document.querySelectorAll(".mode-toggle:not(.form-mode) .mode-btn");
  const formModeButtons = document.querySelectorAll("[data-form-mode]");
  const tourCards = document.querySelectorAll(".tour-card");
  const filterEmpty = document.getElementById("filter-empty");
  const tourSelect = document.getElementById("tour-select");
  const dateInput = document.getElementById("tour-date");
  const guestsInput = document.getElementById("guests");
  const pickupSelect = document.getElementById("pickup");
  const form = document.getElementById("booking-form");
  const formError = document.getElementById("form-error");
  const guestCountValue = document.getElementById("guest-count-value");
  const totalValue = document.getElementById("total-value");
  const feeNote = document.getElementById("fee-note");
  const boatTypeHelp = document.getElementById("boat-type-help");
  const confirmCard = document.getElementById("confirm-card");
  const confirmDetails = document.getElementById("confirm-details");
  const resetForm = document.getElementById("reset-form");
  const galleryButtons = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const faqButtons = document.querySelectorAll(".faq-btn");

  let catalogMode = "joiner";
  let formMode = "joiner";
  let activeFilter = "all";
  let lightboxIndex = 0;
  let lastFocus = null;

  const today = startOfDay(new Date());

  function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  function toISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function parseISO(value) {
    if (!value) return null;
    const parts = value.split("-").map(Number);
    if (parts.length !== 3) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function isPrivateOnly(tourKey) {
    return Boolean(TOURS[tourKey] && TOURS[tourKey].privateOnly);
  }

  function effectiveMode(tourKey, mode) {
    if (isPrivateOnly(tourKey)) return "private";
    return mode === "private" ? "private" : "joiner";
  }

  function tourRate(tourKey, mode) {
    const tour = TOURS[tourKey];
    if (!tour) return 0;
    return effectiveMode(tourKey, mode) === "private" ? tour.private : tour.joiner;
  }

  function tourCap(tourKey, mode) {
    const tour = TOURS[tourKey];
    if (!tour) return 20;
    return effectiveMode(tourKey, mode) === "private" ? tour.privateCap : tour.joinerCap;
  }

  function rateUnit(tourKey, mode) {
    return effectiveMode(tourKey, mode) === "private" ? "/ boat · sample" : "/ pax · sample";
  }

  function setDrawer(open) {
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    drawer.hidden = !open;
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    backdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) drawerClose.focus();
    else navToggle.focus();
  }

  function applyCatalogMode(mode) {
    catalogMode = mode === "private" ? "private" : "joiner";
    catalogModeButtons.forEach(function (button) {
      const active = button.dataset.mode === catalogMode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    tourCards.forEach(function (card) {
      const key = card.dataset.tour;
      const rateEl = card.querySelector("[data-rate]");
      const unitEl = card.querySelector("[data-rate-unit]");
      rateEl.textContent = peso.format(tourRate(key, catalogMode));
      unitEl.textContent = rateUnit(key, catalogMode);
    });
    applyFilter(activeFilter);
  }

  function applyFormMode(mode) {
    const tourKey = tourSelect.value;
    formMode = isPrivateOnly(tourKey) ? "private" : mode === "private" ? "private" : "joiner";
    formModeButtons.forEach(function (button) {
      const active = button.dataset.formMode === formMode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.disabled = isPrivateOnly(tourKey) && button.dataset.formMode === "joiner";
    });
    boatTypeHelp.textContent = isPrivateOnly(tourKey)
      ? "This package is a private boat. Sample rate is per boat."
      : "Joiner sample rates are per person. Private A–D rates are per boat.";
    syncGuestCap();
    updateEstimate();
  }

  function applyFilter(filter) {
    activeFilter = filter;
    let visible = 0;
    filterButtons.forEach(function (button) {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    tourCards.forEach(function (card) {
      const category = card.dataset.category;
      const privateOnly = card.dataset.privateOnly === "true";
      let show = false;
      if (filter === "all") {
        show = catalogMode === "private" ? true : !privateOnly;
      } else if (filter === "private") {
        show = privateOnly || catalogMode === "private";
      } else {
        show = category === filter;
      }
      if (filter !== "all" && filter !== "private" && catalogMode === "joiner" && privateOnly) {
        show = false;
      }
      card.hidden = !show;
      if (show) visible += 1;
    });
    filterEmpty.hidden = visible !== 0;
  }

  function selectedAddons() {
    return Array.prototype.map.call(form.querySelectorAll('input[name="addon"]:checked'), function (input) {
      return input.value;
    });
  }

  function addonTotal(guests) {
    return selectedAddons().reduce(function (sum, key) {
      const addon = ADDONS[key];
      return addon ? sum + addon.price * guests : sum;
    }, 0);
  }

  function tourSubtotal(tourKey, guests, mode) {
    const rate = tourRate(tourKey, mode);
    return effectiveMode(tourKey, mode) === "private" ? rate : rate * guests;
  }

  function feeCopy(tourKey, guests) {
    const tour = TOURS[tourKey];
    if (!tour) {
      return "Eco-Tourism Development Fee and lagoon fees are noted after a tour is selected. They are not included in the sample total.";
    }
    const etdf = 400 * guests;
    if (tour.lagoonFee) {
      const lagoon = 200 * guests;
      return (
        "Illustrative eco fees not included: ETDF about " +
        peso.format(etdf) +
        " and lagoon environmental fee about " +
        peso.format(lagoon) +
        " for " +
        guests +
        " guest" +
        (guests === 1 ? "" : "s") +
        ". Confirm current amounts locally."
      );
    }
    return (
      "Illustrative Eco-Tourism Development Fee not included: about " +
      peso.format(etdf) +
      " for " +
      guests +
      " guest" +
      (guests === 1 ? "" : "s") +
      ". Confirm current amounts locally."
    );
  }

  function syncGuestCap() {
    const cap = tourCap(tourSelect.value, formMode);
    guestsInput.max = String(cap);
    if (Number(guestsInput.value) > cap) guestsInput.value = String(cap);
  }

  function updateEstimate() {
    const tourKey = tourSelect.value;
    const guests = Number(guestsInput.value) || 0;
    guestCountValue.textContent = guests ? String(guests) : "—";

    Array.prototype.forEach.call(tourSelect.options, function (option) {
      if (!option.value) return;
      const mode = effectiveMode(option.value, formMode);
      option.textContent =
        TOURS[option.value].name +
        " — " +
        peso.format(tourRate(option.value, mode)) +
        (mode === "private" ? " sample / boat" : " sample / pax");
    });

    if (!tourKey || !TOURS[tourKey] || guests < 1) {
      totalValue.textContent = "Select a tour";
      feeNote.textContent = feeCopy("", guests);
      return;
    }

    const total = tourSubtotal(tourKey, guests, formMode) + addonTotal(guests);
    totalValue.textContent = peso.format(total);
    feeNote.textContent = feeCopy(tourKey, guests);
  }

  function showError(message) {
    formError.hidden = !message;
    formError.textContent = message || "";
  }

  function selectTour(tourKey) {
    tourSelect.value = tourKey;
    const nextMode = isPrivateOnly(tourKey) ? "private" : catalogMode;
    applyFormMode(nextMode);
    document.getElementById("book").scrollIntoView({ behavior: "smooth", block: "start" });
    tourSelect.focus();
  }

  function openLightbox(index) {
    lightboxIndex = index;
    const item = galleryItems[index];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lastFocus = document.activeElement;
    lightbox.hidden = false;
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  function stepLightbox(delta) {
    const next = (lightboxIndex + delta + galleryItems.length) % galleryItems.length;
    openLightbox(next);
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

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.dataset.filter);
    });
  });

  document.querySelectorAll("[data-filter-link]").forEach(function (link) {
    link.addEventListener("click", function () {
      applyCatalogMode("private");
      applyFilter(link.getAttribute("data-filter-link"));
    });
  });

  catalogModeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyCatalogMode(button.dataset.mode);
      applyFormMode(button.dataset.mode);
    });
  });

  formModeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFormMode(button.dataset.formMode);
      applyCatalogMode(formMode);
    });
  });

  document.querySelectorAll(".select-tour").forEach(function (button) {
    button.addEventListener("click", function () {
      selectTour(button.dataset.tour);
    });
  });

  tourSelect.addEventListener("change", function () {
    applyFormMode(isPrivateOnly(tourSelect.value) ? "private" : formMode);
  });

  dateInput.min = toISO(today);
  dateInput.addEventListener("change", updateEstimate);
  guestsInput.addEventListener("input", updateEstimate);
  form.querySelectorAll('input[name="addon"]').forEach(function (input) {
    input.addEventListener("change", updateEstimate);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    showError("");

    const tourKey = tourSelect.value;
    const tour = TOURS[tourKey];
    const date = parseISO(dateInput.value);
    const guests = Number(guestsInput.value);
    const pickup = pickupSelect.value;
    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const notes = document.getElementById("notes").value.trim();
    const mode = effectiveMode(tourKey, formMode);
    const cap = tourCap(tourKey, mode);

    if (!tour) {
      showError("Select a tour to continue.");
      tourSelect.focus();
      return;
    }
    if (!date) {
      showError("Choose a preferred tour date.");
      dateInput.focus();
      return;
    }
    if (date < today) {
      showError("Preferred tour date must be today or later.");
      dateInput.focus();
      return;
    }
    if (!guests || guests < 1 || guests > cap) {
      showError("Guest count must be between 1 and " + cap + " for this boat type.");
      guestsInput.focus();
      return;
    }
    if (!pickup) {
      showError("Select a hotel pick-up area.");
      pickupSelect.focus();
      return;
    }
    if (!name) {
      showError("Enter the traveler name.");
      document.getElementById("guest-name").focus();
      return;
    }
    if (!contact) {
      showError("Enter an email or WhatsApp number.");
      document.getElementById("contact").focus();
      return;
    }

    const addons = selectedAddons().map(function (key) {
      return ADDONS[key].name;
    });
    const total = tourSubtotal(tourKey, guests, mode) + addonTotal(guests);

    confirmDetails.innerHTML = "";
    [
      ["Tour", tour.name],
      ["Boat type", mode === "private" ? "Private boat" : "Joiner"],
      ["Preferred date", dateInput.value],
      ["Guests", String(guests)],
      ["Pick-up", PICKUPS[pickup]],
      ["Add-ons", addons.length ? addons.join(", ") : "None"],
      ["Traveler", name],
      ["Contact", contact],
      ["Notes", notes || "None"],
      ["Illustrative total", peso.format(total)],
      ["Eco fees", feeCopy(tourKey, guests)],
    ].forEach(function (row) {
      const wrap = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = row[0];
      dd.textContent = row[1];
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      confirmDetails.appendChild(wrap);
    });

    form.hidden = true;
    confirmCard.hidden = false;
    confirmCard.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  resetForm.addEventListener("click", function () {
    form.reset();
    form.hidden = false;
    confirmCard.hidden = true;
    guestsInput.max = "20";
    showError("");
    applyFormMode("joiner");
    applyCatalogMode("joiner");
    updateEstimate();
  });

  galleryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      openLightbox(Number(button.dataset.index));
    });
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", function () {
    stepLightbox(-1);
  });
  lightbox.querySelector(".lightbox-next").addEventListener("click", function () {
    stepLightbox(1);
  });
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      faqButtons.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        document.getElementById(other.getAttribute("aria-controls")).hidden = true;
      });
      if (!expanded) {
        button.setAttribute("aria-expanded", "true");
        document.getElementById(button.getAttribute("aria-controls")).hidden = false;
      }
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !drawer.hidden) {
      setDrawer(false);
    }
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") stepLightbox(1);
    if (event.key === "ArrowLeft") stepLightbox(-1);
  });

  applyCatalogMode("joiner");
  applyFormMode("joiner");
  applyFilter("all");
  updateEstimate();
})();
