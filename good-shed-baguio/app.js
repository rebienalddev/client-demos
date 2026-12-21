(function () {
  const STAYS = {
    "garden-dome": {
      name: "Garden Dome",
      guests: 4,
      weekday: 6800,
      weekend: 8400,
    },
    "sky-dome": {
      name: "Sky Dome",
      guests: 4,
      weekday: 7200,
      weekend: 8800,
    },
    "good-shed": {
      name: "Good Shed",
      guests: 7,
      weekday: 9800,
      weekend: 12400,
    },
    "twin-domes": {
      name: "Twin Domes",
      guests: 8,
      weekday: 13600,
      weekend: 16800,
    },
  };

  const ADDONS = {
    bonfire: { name: "Bonfire & S’mores Bundle", price: 850 },
    breakfast: { name: "Baguio Breakfast Basket", price: 1200 },
    stars: { name: "Private Stargazing Setup", price: 1500 },
  };

  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1774013710036-982f187dfe38?auto=format&fit=crop&w=2000&q=80",
      alt: "Illustrative geodesic domes among tall pines",
      caption: "Domes in the pines — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative fog moving through a pine mountain forest",
      caption: "Foggy pine morning — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1783696521772-e3ba2c4ef0b5?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative illuminated geodesic dome at night",
      caption: "Dome after dusk — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative sunlight through a tall pine forest",
      caption: "Pine light — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative timber cabin among pines at dusk",
      caption: "Shed at dusk — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1641375712569-055e70fa571d?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative dome interior with fog beyond the panels",
      caption: "Canvas morning — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative campfire gathering outdoors",
      caption: "Campfire hour — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative mist in a dense evergreen forest",
      caption: "Mist in the forest — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1698918160268-34254701cfed?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative white glamping dome on a timber deck among trees",
      caption: "Deck among trees — illustrative concept photography",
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
  const filterButtons = document.querySelectorAll(".filter-btn");
  const rateButtons = document.querySelectorAll(".rate-btn");
  const stayCards = document.querySelectorAll(".stay-card");
  const filterEmpty = document.getElementById("filter-empty");
  const tierNote = document.getElementById("tier-note");
  const staySelect = document.getElementById("stay-select");
  const checkInInput = document.getElementById("check-in");
  const checkOutInput = document.getElementById("check-out");
  const guestsInput = document.getElementById("guests");
  const form = document.getElementById("reserve-form");
  const formError = document.getElementById("form-error");
  const nightsValue = document.getElementById("nights-value");
  const totalValue = document.getElementById("total-value");
  const estimateBreakdown = document.getElementById("estimate-breakdown");
  const confirmCard = document.getElementById("confirm-card");
  const confirmDetails = document.getElementById("confirm-details");
  const resetFormBtn = document.getElementById("reset-form");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const galleryButtons = document.querySelectorAll(".gallery-item");
  const faqButtons = document.querySelectorAll(".faq-btn");

  let currentTier = "weekday";
  let currentGallery = 0;
  let lastFocus = null;

  function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  function toISODate(date) {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
  }

  function parseISODate(value) {
    if (!value) return null;
    const parts = value.split("-").map(Number);
    if (parts.length !== 3) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function isWeekendNight(date) {
    const day = date.getDay();
    return day === 5 || day === 6;
  }

  function formatDisplayDate(value) {
    const date = parseISODate(value);
    if (!date) return value;
    return date.toLocaleDateString("en-PH", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function openDrawer() {
    drawer.hidden = false;
    backdrop.hidden = false;
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    drawerClose.focus();
  }

  function closeDrawer() {
    drawer.hidden = true;
    backdrop.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    navToggle.focus();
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

  function applyFilter(filter) {
    let visible = 0;
    stayCards.forEach(function (card) {
      const match = filter === "all" || card.dataset.category === filter;
      card.hidden = !match;
      if (match) visible += 1;
    });
    filterEmpty.hidden = visible > 0;
    filterButtons.forEach(function (button) {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.dataset.filter);
    });
  });

  function applyTier(tier) {
    currentTier = tier;
    stayCards.forEach(function (card) {
      const stay = STAYS[card.dataset.stay];
      const rateEl = card.querySelector("[data-rate]");
      if (stay && rateEl) rateEl.textContent = peso.format(stay[tier]);
    });
    rateButtons.forEach(function (button) {
      const active = button.dataset.tier === tier;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    tierNote.textContent =
      tier === "weekend"
        ? "Showing sample Weekend & Peak night rates. Friday and Saturday nights, plus illustrative holiday peaks, use this tier."
        : "Showing sample weekday night rates. Weekend & Peak covers Friday and Saturday nights, plus illustrative holiday peaks.";
    updateEstimate();
  }

  rateButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyTier(button.dataset.tier);
    });
  });

  function selectedAddons() {
    const chosen = [];
    if (document.getElementById("addon-bonfire").checked) chosen.push(ADDONS.bonfire);
    if (document.getElementById("addon-breakfast").checked) chosen.push(ADDONS.breakfast);
    if (document.getElementById("addon-stars").checked) chosen.push(ADDONS.stars);
    return chosen;
  }

  function nightBreakdown(checkIn, checkOut) {
    const nights = [];
    const cursor = new Date(checkIn);
    while (cursor < checkOut) {
      nights.push({
        date: new Date(cursor),
        weekend: isWeekendNight(cursor),
      });
      cursor.setDate(cursor.getDate() + 1);
    }
    return nights;
  }

  function updateEstimate() {
    const stay = STAYS[staySelect.value];
    const checkIn = parseISODate(checkInInput.value);
    const checkOut = parseISODate(checkOutInput.value);

    if (!stay || !checkIn || !checkOut || checkOut <= checkIn) {
      nightsValue.textContent = "—";
      totalValue.textContent = "Select dates and a stay";
      estimateBreakdown.textContent =
        "PHP figures are sample rates for this concept preview, not a live quotation.";
      return null;
    }

    const nights = nightBreakdown(checkIn, checkOut);
    let lodging = 0;
    let weekdayNights = 0;
    let weekendNights = 0;
    nights.forEach(function (night) {
      if (night.weekend) {
        lodging += stay.weekend;
        weekendNights += 1;
      } else {
        lodging += stay.weekday;
        weekdayNights += 1;
      }
    });

    const addons = selectedAddons();
    const addonTotal = addons.reduce(function (sum, addon) {
      return sum + addon.price;
    }, 0);
    const total = lodging + addonTotal;

    nightsValue.textContent = String(nights.length);
    totalValue.textContent = peso.format(total);
    estimateBreakdown.textContent =
      weekdayNights +
      " weekday night" +
      (weekdayNights === 1 ? "" : "s") +
      " · " +
      weekendNights +
      " weekend/peak night" +
      (weekendNights === 1 ? "" : "s") +
      (addons.length ? " · add-ons " + peso.format(addonTotal) : "") +
      ". Illustrative sample total only.";

    return {
      stay: stay,
      nights: nights.length,
      weekdayNights: weekdayNights,
      weekendNights: weekendNights,
      lodging: lodging,
      addons: addons,
      addonTotal: addonTotal,
      total: total,
    };
  }

  function syncGuestLimit() {
    const stay = STAYS[staySelect.value];
    const max = stay ? stay.guests : 8;
    guestsInput.max = String(max);
    if (Number(guestsInput.value) > max) guestsInput.value = String(max);
  }

  document.querySelectorAll(".select-stay").forEach(function (button) {
    button.addEventListener("click", function () {
      staySelect.value = button.dataset.stay;
      syncGuestLimit();
      updateEstimate();
      document.getElementById("reserve").scrollIntoView({ behavior: "smooth", block: "start" });
      staySelect.focus();
    });
  });

  const today = startOfDay(new Date());
  checkInInput.min = toISODate(today);
  checkOutInput.min = toISODate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1));

  ["change", "input"].forEach(function (eventName) {
    staySelect.addEventListener(eventName, function () {
      syncGuestLimit();
      updateEstimate();
    });
    checkInInput.addEventListener(eventName, function () {
      const checkIn = parseISODate(checkInInput.value);
      if (checkIn) {
        const nextDay = new Date(checkIn);
        nextDay.setDate(nextDay.getDate() + 1);
        checkOutInput.min = toISODate(nextDay);
      }
      updateEstimate();
    });
    checkOutInput.addEventListener(eventName, updateEstimate);
    guestsInput.addEventListener(eventName, updateEstimate);
    form.querySelectorAll('input[type="checkbox"]').forEach(function (box) {
      box.addEventListener(eventName, updateEstimate);
    });
  });

  function showError(message) {
    formError.hidden = false;
    formError.textContent = message;
  }

  function clearError() {
    formError.hidden = true;
    formError.textContent = "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearError();

    const stay = STAYS[staySelect.value];
    const checkIn = parseISODate(checkInInput.value);
    const checkOut = parseISODate(checkOutInput.value);
    const guests = Number(guestsInput.value);
    const guestName = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const notes = document.getElementById("notes").value.trim();

    if (!stay) {
      showError("Select a dome or shed before sending the inquiry.");
      staySelect.focus();
      return;
    }
    if (!checkIn || !checkOut) {
      showError("Choose both a check-in and a check-out date.");
      return;
    }
    if (checkOut <= checkIn) {
      showError("Check-out must be after check-in.");
      checkOutInput.focus();
      return;
    }
    if (!guests || guests < 1) {
      showError("Enter at least one guest.");
      guestsInput.focus();
      return;
    }
    if (guests > stay.guests) {
      showError(stay.name + " sleeps up to " + stay.guests + " guests in this sample catalog.");
      guestsInput.focus();
      return;
    }
    if (!guestName) {
      showError("Enter the guest name.");
      document.getElementById("guest-name").focus();
      return;
    }
    if (!contact) {
      showError("Enter a contact number or email.");
      document.getElementById("contact").focus();
      return;
    }

    const estimate = updateEstimate();
    const addonLabel = estimate.addons.length
      ? estimate.addons.map(function (addon) { return addon.name; }).join(", ")
      : "None";

    confirmDetails.innerHTML =
      "<div><dt>Stay</dt><dd>" + stay.name + "</dd></div>" +
      "<div><dt>Dates</dt><dd>" + formatDisplayDate(checkInInput.value) + " to " + formatDisplayDate(checkOutInput.value) + "</dd></div>" +
      "<div><dt>Nights</dt><dd>" + estimate.nights + " (" + estimate.weekdayNights + " weekday, " + estimate.weekendNights + " weekend/peak)</dd></div>" +
      "<div><dt>Guests</dt><dd>" + guests + "</dd></div>" +
      "<div><dt>Add-ons</dt><dd>" + addonLabel + "</dd></div>" +
      "<div><dt>Guest</dt><dd>" + guestName + "</dd></div>" +
      "<div><dt>Contact</dt><dd>" + contact + "</dd></div>" +
      "<div><dt>Notes</dt><dd>" + (notes || "None") + "</dd></div>" +
      "<div><dt>Illustrative estimated total</dt><dd>" + peso.format(estimate.total) + "</dd></div>";

    form.hidden = true;
    confirmCard.hidden = false;
    confirmCard.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  resetFormBtn.addEventListener("click", function () {
    form.reset();
    guestsInput.value = "2";
    form.hidden = false;
    confirmCard.hidden = true;
    clearError();
    syncGuestLimit();
    updateEstimate();
  });

  function renderGallery(index) {
    currentGallery = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentGallery];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  }

  function openLightbox(index) {
    lastFocus = document.activeElement;
    renderGallery(index);
    if (typeof lightbox.showModal === "function") lightbox.showModal();
    else lightbox.setAttribute("open", "");
    lightbox.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    if (typeof lightbox.close === "function") lightbox.close();
    else lightbox.removeAttribute("open");
    if (lastFocus) lastFocus.focus();
  }

  galleryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      openLightbox(Number(button.dataset.index));
    });
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", function () {
    renderGallery(currentGallery - 1);
  });
  lightbox.querySelector(".lightbox-next").addEventListener("click", function () {
    renderGallery(currentGallery + 1);
  });
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      faqButtons.forEach(function (other) {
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

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (!drawer.hidden) closeDrawer();
      if (lightbox.open) closeLightbox();
    }
    if (lightbox.open && event.key === "ArrowRight") renderGallery(currentGallery + 1);
    if (lightbox.open && event.key === "ArrowLeft") renderGallery(currentGallery - 1);
  });

  applyTier("weekday");
  syncGuestLimit();
})();
