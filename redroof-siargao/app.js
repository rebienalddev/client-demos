(function () {
  const VILLAS = {
    "palm-garden": { name: "Palm Garden Room", capacity: 2, low: 3800, peak: 4900 },
    "coconut-shade": { name: "Coconut Shade Bungalow", capacity: 3, low: 4600, peak: 5800 },
    "redroof-pool": { name: "Redroof Pool Villa", capacity: 4, low: 7400, peak: 9200 },
    "terrace-pool": { name: "Terrace Pool Suite", capacity: 3, low: 6200, peak: 7800 },
    "family-wing": { name: "Family Wing", capacity: 8, low: 12500, peak: 15800 },
    "entire-villa": { name: "Entire Redroof Villa", capacity: 16, low: 28000, peak: 36500 },
  };

  const ADDONS = {
    "airport-van": { name: "Sayak Airport Van Transfer", price: 1800, unit: "flat" },
    motorbike: { name: "Motorbike Rental", price: 450, unit: "night" },
    "surf-lesson": { name: "Surf Lesson", price: 1500, unit: "guest" },
  };

  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2000&q=80",
      alt: "Illustrative oceanfront infinity pool with palms",
      caption: "Palm pool and ocean — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative tropical pool and pavilion roofs",
      caption: "Poolside villas — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative sunlit wooden island bedroom",
      caption: "Sunlit bedroom — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative wooden suite interior",
      caption: "Garden suite — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative dusk pool with cabanas and palms",
      caption: "Pool at dusk — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative island pavilion with a red roof",
      caption: "Red-roof pavilion — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1565565978731-f9e8cd35a317?auto=format&fit=crop&w=1800&q=80",
      alt: "Aerial view of a palm-lined road on Siargao",
      caption: "Siargao palm road — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1530870110042-98b2cb110834?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative surfer riding a tropical wave",
      caption: "Island surf — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative palm trees on a pale tropical beach",
      caption: "Beach palms — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative aerial view of boats in clear island water",
      caption: "Island boats — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative wooden deck beside a tropical pool",
      caption: "Pool deck — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative tropical shoreline with palm fronds",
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
  const seasonButtons = document.querySelectorAll(".season-btn");
  const villaCards = document.querySelectorAll(".villa-card");
  const filterEmpty = document.getElementById("filter-empty");
  const villaSelect = document.getElementById("villa-select");
  const seasonSelect = document.getElementById("season-select");
  const checkInInput = document.getElementById("check-in");
  const checkOutInput = document.getElementById("check-out");
  const guestsInput = document.getElementById("guests");
  const form = document.getElementById("booking-form");
  const formError = document.getElementById("form-error");
  const nightsValue = document.getElementById("nights-value");
  const totalValue = document.getElementById("total-value");
  const savingsValue = document.getElementById("savings-value");
  const confirmCard = document.getElementById("confirm-card");
  const confirmDetails = document.getElementById("confirm-details");
  const resetForm = document.getElementById("reset-form");
  const galleryButtons = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const faqButtons = document.querySelectorAll(".faq-btn");

  let catalogSeason = "peak";
  let seasonManual = false;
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

  function nightsBetween(start, end) {
    return Math.round((end - start) / 86400000);
  }

  function seasonFromDate(value) {
    const date = parseISO(value);
    if (!date) return catalogSeason;
    const month = date.getMonth() + 1;
    return month >= 6 && month <= 11 ? "low" : "peak";
  }

  function villaRate(villaKey, season) {
    const villa = VILLAS[villaKey];
    if (!villa) return 0;
    return season === "low" ? villa.low : villa.peak;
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

  function applyCatalogSeason(season) {
    catalogSeason = season;
    seasonButtons.forEach(function (button) {
      const active = button.dataset.season === season;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    villaCards.forEach(function (card) {
      const rateEl = card.querySelector("[data-rate]");
      rateEl.textContent = peso.format(villaRate(card.dataset.villa, season));
    });
    Array.prototype.forEach.call(villaSelect.options, function (option) {
      if (!option.value) return;
      option.textContent = VILLAS[option.value].name + " — " + peso.format(villaRate(option.value, seasonSelect.value || season)) + " sample / night";
    });
  }

  function applyFilter(filter) {
    let visible = 0;
    filterButtons.forEach(function (button) {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    villaCards.forEach(function (card) {
      const show = filter === "all" || card.dataset.category === filter;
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

  function addonTotal(nights, guests) {
    return selectedAddons().reduce(function (sum, key) {
      const addon = ADDONS[key];
      if (!addon) return sum;
      if (addon.unit === "night") return sum + addon.price * nights;
      if (addon.unit === "guest") return sum + addon.price * guests;
      return sum + addon.price;
    }, 0);
  }

  function updateEstimate() {
    const villaKey = villaSelect.value;
    const season = seasonSelect.value;
    const start = parseISO(checkInInput.value);
    const end = parseISO(checkOutInput.value);
    const guests = Number(guestsInput.value) || 0;

    Array.prototype.forEach.call(villaSelect.options, function (option) {
      if (!option.value) return;
      option.textContent = VILLAS[option.value].name + " — " + peso.format(villaRate(option.value, season)) + " sample / night";
    });

    if (!villaKey || !start || !end || end <= start) {
      nightsValue.textContent = "—";
      totalValue.textContent = "Select dates and a villa";
      savingsValue.textContent = "Direct-booking savings appear after a villa and dates are set.";
      return;
    }

    const nights = nightsBetween(start, end);
    const stay = villaRate(villaKey, season) * nights;
    const extras = addonTotal(nights, guests);
    const total = stay + extras;
    const savings = Math.round(stay * 0.12);

    nightsValue.textContent = String(nights);
    totalValue.textContent = peso.format(total);
    savingsValue.textContent = "Illustrative direct-booking savings: " + peso.format(savings) + " on the villa stay, skipping typical Airbnb guest service fees.";
  }

  function showError(message) {
    formError.hidden = !message;
    formError.textContent = message || "";
  }

  function selectVilla(villaKey) {
    villaSelect.value = villaKey;
    const villa = VILLAS[villaKey];
    if (villa) {
      guestsInput.max = String(villa.capacity);
      if (Number(guestsInput.value) > villa.capacity) guestsInput.value = String(villa.capacity);
    }
    seasonSelect.value = catalogSeason;
    seasonManual = false;
    updateEstimate();
    document.getElementById("book").scrollIntoView({ behavior: "smooth", block: "start" });
    villaSelect.focus();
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

  seasonButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyCatalogSeason(button.dataset.season);
      if (!seasonManual) seasonSelect.value = button.dataset.season;
      updateEstimate();
    });
  });

  document.querySelectorAll(".select-villa").forEach(function (button) {
    button.addEventListener("click", function () {
      selectVilla(button.dataset.villa);
    });
  });

  villaSelect.addEventListener("change", function () {
    const villa = VILLAS[villaSelect.value];
    guestsInput.max = villa ? String(villa.capacity) : "16";
    updateEstimate();
  });

  seasonSelect.addEventListener("change", function () {
    seasonManual = true;
    updateEstimate();
  });

  checkInInput.min = toISO(today);
  checkOutInput.min = toISO(today);

  checkInInput.addEventListener("change", function () {
    if (!seasonManual && checkInInput.value) {
      seasonSelect.value = seasonFromDate(checkInInput.value);
    }
    if (checkInInput.value) {
      const nextDay = parseISO(checkInInput.value);
      nextDay.setDate(nextDay.getDate() + 1);
      checkOutInput.min = toISO(nextDay);
    }
    updateEstimate();
  });

  checkOutInput.addEventListener("change", updateEstimate);
  guestsInput.addEventListener("input", updateEstimate);
  form.querySelectorAll('input[name="addon"]').forEach(function (input) {
    input.addEventListener("change", updateEstimate);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    showError("");

    const villaKey = villaSelect.value;
    const villa = VILLAS[villaKey];
    const start = parseISO(checkInInput.value);
    const end = parseISO(checkOutInput.value);
    const guests = Number(guestsInput.value);
    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const notes = document.getElementById("notes").value.trim();

    if (!villa) {
      showError("Select a villa to continue.");
      villaSelect.focus();
      return;
    }
    if (!start || !end) {
      showError("Choose both a check-in and a check-out date.");
      return;
    }
    if (start < today) {
      showError("Check-in cannot be in the past.");
      checkInInput.focus();
      return;
    }
    if (end <= start) {
      showError("Check-out must be after check-in.");
      checkOutInput.focus();
      return;
    }
    if (!guests || guests < 1 || guests > villa.capacity) {
      showError("Guest count must fit the selected villa, up to " + villa.capacity + ".");
      guestsInput.focus();
      return;
    }
    if (!name) {
      showError("Enter the guest name.");
      document.getElementById("guest-name").focus();
      return;
    }
    if (!contact) {
      showError("Enter an email or WhatsApp number.");
      document.getElementById("contact").focus();
      return;
    }

    const nights = nightsBetween(start, end);
    const season = seasonSelect.value;
    const stay = villaRate(villaKey, season) * nights;
    const extras = addonTotal(nights, guests);
    const addons = selectedAddons().map(function (key) {
      return ADDONS[key].name;
    });

    confirmDetails.innerHTML = "";
    [
      ["Villa", villa.name],
      ["Season", season === "low" ? "Low Season sample rates" : "Peak Season sample rates"],
      ["Check-in", checkInInput.value],
      ["Check-out", checkOutInput.value],
      ["Nights", String(nights)],
      ["Guests", String(guests)],
      ["Add-ons", addons.length ? addons.join(", ") : "None"],
      ["Guest", name],
      ["Contact", contact],
      ["Notes", notes || "None"],
      ["Illustrative total", peso.format(stay + extras)],
      ["Direct-booking savings", peso.format(Math.round(stay * 0.12)) + " illustrative"],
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
    seasonManual = false;
    seasonSelect.value = catalogSeason;
    guestsInput.max = "16";
    showError("");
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

  applyCatalogSeason("peak");
  applyFilter("all");
  seasonSelect.value = seasonFromDate(toISO(today));
  catalogSeason = seasonSelect.value;
  applyCatalogSeason(catalogSeason);
  updateEstimate();
})();
