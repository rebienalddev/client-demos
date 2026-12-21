(function () {
  const STAYS = {
    weekday: { name: "Weekday Overnight", rate: 7500, unit: "night", overnight: true },
    weekend: { name: "Weekend / Holiday Overnight", rate: 9800, unit: "night", overnight: true },
    fullday: { name: "Full-Day Private Staycation", rate: 6800, unit: "day", overnight: false },
  };

  const ADDONS = {
    smores: { name: "Bonfire S’mores Kit", price: 650 },
    breakfast: { name: "Floating Breakfast", price: 1200 },
    early: { name: "Early Check-in", price: 800 },
  };

  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80",
      alt: "Illustrative modern wood-clad house at dusk",
      caption: "Evening arrival — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative mountain sunrise over forested hills",
      caption: "Hillside sunrise — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative plunge pool and timber deck",
      caption: "Plunge pool deck — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative warm wood cabin bedroom with garden doors",
      caption: "Cabin bedroom — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative sunlit bedroom opening to a balcony",
      caption: "Balcony morning — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative living room with timber ceiling beams",
      caption: "Living hall — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative bright kitchen with wood island",
      caption: "Guest kitchen — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative evening bonfire gathering outdoors",
      caption: "Bonfire deck — illustrative concept photography",
    },
  ];

  const peso = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  });

  const today = startOfDay(new Date());
  const reserved = buildReservedDates(today);

  const navToggle = document.querySelector(".nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.querySelector(".drawer-backdrop");
  const drawerClose = document.querySelector(".drawer-close");

  const stayOption = document.getElementById("stay-option");
  const checkInInput = document.getElementById("check-in");
  const checkOutInput = document.getElementById("check-out");
  const guestCount = document.getElementById("guest-count");
  const form = document.getElementById("book-form");
  const formError = document.getElementById("form-error");
  const estimateNights = document.getElementById("estimate-nights");
  const estimateTotal = document.getElementById("estimate-total");
  const confirmCard = document.getElementById("confirm-card");
  const confirmDetails = document.getElementById("confirm-details");
  const confirmReset = document.getElementById("confirm-reset");

  const calGrid = document.getElementById("calendar-grid");
  const calLabel = document.getElementById("cal-month-label");
  const calPrev = document.getElementById("cal-prev");
  const calNext = document.getElementById("cal-next");
  const calHelp = document.getElementById("calendar-help");

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");

  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();
  let pickingCheckout = false;
  let lightboxIndex = 0;
  let lastFocus = null;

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

  function addDays(date, amount) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
  }

  function nightsBetween(start, end) {
    return Math.round((end - start) / 86400000);
  }

  function isWeekendNight(date) {
    const day = date.getDay();
    return day === 5 || day === 6;
  }

  function isHoliday(date) {
    const key = toISO(date);
    const holidays = [
      today.getFullYear() + "-12-24",
      today.getFullYear() + "-12-25",
      today.getFullYear() + "-12-30",
      today.getFullYear() + "-12-31",
      today.getFullYear() + 1 + "-01-01",
    ];
    return holidays.indexOf(key) !== -1;
  }

  function buildReservedDates(fromDate) {
    const set = new Set();
    const samples = [3, 4, 11, 12, 18, 19, 26, 27];
    for (let monthOffset = 0; monthOffset < 4; monthOffset += 1) {
      const base = new Date(fromDate.getFullYear(), fromDate.getMonth() + monthOffset, 1);
      samples.forEach(function (day) {
        const date = new Date(base.getFullYear(), base.getMonth(), day);
        if (date.getMonth() === base.getMonth()) set.add(toISO(date));
      });
    }
    set.add(toISO(new Date(fromDate.getFullYear(), 11, 25)));
    set.add(toISO(new Date(fromDate.getFullYear(), 11, 31)));
    set.add(toISO(new Date(fromDate.getFullYear() + 1, 0, 1)));
    return set;
  }

  function isReserved(date) {
    return reserved.has(toISO(date));
  }

  function isPast(date) {
    return date < today;
  }

  function rangeHasBlocked(start, end, overnight) {
    const last = overnight ? addDays(end, -1) : start;
    for (let cursor = new Date(start); cursor <= last; cursor = addDays(cursor, 1)) {
      if (isReserved(cursor) || isPast(cursor)) return true;
    }
    return false;
  }

  function overnightNights(start, end) {
    const nights = [];
    for (let cursor = new Date(start); cursor < end; cursor = addDays(cursor, 1)) {
      nights.push(new Date(cursor));
    }
    return nights;
  }

  function stayDateMismatch(stayKey, start, end) {
    const stay = STAYS[stayKey];
    if (!stay || !stay.overnight || !start || !end || end <= start) return "";
    const nights = overnightNights(start, end);
    const hasWeekend = nights.some(function (date) {
      return isWeekendNight(date) || isHoliday(date);
    });
    const hasWeekday = nights.some(function (date) {
      return !isWeekendNight(date) && !isHoliday(date);
    });
    if (stayKey === "weekday" && hasWeekend) {
      return "Weekday Overnight sample rates apply to Sunday–Thursday nights. Switch to Weekend / Holiday Overnight for Friday, Saturday, or holiday nights.";
    }
    if (stayKey === "weekend" && hasWeekday && !hasWeekend) {
      return "These dates are weekday nights. Switch to Weekday Overnight, or include a Friday, Saturday, or holiday night.";
    }
    return "";
  }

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

  document.querySelectorAll(".select-stay").forEach(function (button) {
    button.addEventListener("click", function () {
      stayOption.value = button.getAttribute("data-stay");
      syncStayMode();
      updateEstimate();
      document.getElementById("book").scrollIntoView({ behavior: "smooth", block: "start" });
      stayOption.focus();
    });
  });

  function syncStayMode() {
    const stay = STAYS[stayOption.value];
    if (stay && !stay.overnight) {
      checkOutInput.value = checkInInput.value;
      checkOutInput.readOnly = true;
      calHelp.textContent = "Full-day stays use one open date. Reserved sample dates cannot be selected.";
    } else {
      checkOutInput.readOnly = false;
      calHelp.textContent = "Select an open date for check-in, then a later open date for check-out. Reserved sample dates cannot be selected.";
    }
  }

  function selectedAddons() {
    return Array.prototype.slice.call(form.querySelectorAll('input[name="addon"]:checked')).map(function (input) {
      return input.value;
    });
  }

  function computeStayCost(stayKey, start, end) {
    const stay = STAYS[stayKey];
    if (!stay || !start) return { units: 0, lodging: 0, label: "—" };
    if (!stay.overnight) {
      return { units: 1, lodging: stay.rate, label: "1 day" };
    }
    if (!end || end <= start) return { units: 0, lodging: 0, label: "—" };
    const units = nightsBetween(start, end);
    return {
      units: units,
      lodging: stay.rate * units,
      label: units + (units === 1 ? " night" : " nights"),
    };
  }

  function updateEstimate() {
    const stayKey = stayOption.value;
    const start = parseISO(checkInInput.value);
    const end = parseISO(checkOutInput.value);
    const guests = Number(guestCount.value || 0);
    const cost = computeStayCost(stayKey, start, end);
    if (!stayKey || !cost.units) {
      estimateNights.textContent = "—";
      estimateTotal.textContent = "—";
      return;
    }
    const mismatch = stayDateMismatch(stayKey, start, end);
    if (mismatch) {
      estimateNights.textContent = cost.label;
      estimateTotal.textContent = "Check stay option";
      return;
    }
    let total = cost.lodging;
    selectedAddons().forEach(function (key) {
      total += ADDONS[key].price;
    });
    if (guests > 10) {
      total += (guests - 10) * 200 * cost.units;
    }
    estimateNights.textContent = cost.label;
    estimateTotal.textContent = peso.format(total);
  }

  function renderCalendar() {
    const first = new Date(viewYear, viewMonth, 1);
    const startWeekday = first.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const monthName = first.toLocaleString("en-PH", { month: "long", year: "numeric" });
    calLabel.textContent = monthName;
    calGrid.innerHTML = "";

    const checkIn = parseISO(checkInInput.value);
    const checkOut = parseISO(checkOutInput.value);
    const stay = STAYS[stayOption.value];

    for (let i = 0; i < startWeekday; i += 1) {
      const empty = document.createElement("button");
      empty.type = "button";
      empty.className = "cal-day is-empty";
      empty.tabIndex = -1;
      empty.disabled = true;
      empty.setAttribute("aria-hidden", "true");
      calGrid.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(viewYear, viewMonth, day);
      const iso = toISO(date);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "cal-day";
      button.textContent = String(day);
      button.dataset.date = iso;
      const blocked = isPast(date) || isReserved(date);
      if (isPast(date)) button.classList.add("is-past");
      if (isReserved(date)) button.classList.add("is-reserved");
      if (blocked) {
        button.disabled = true;
        button.setAttribute("aria-label", iso + (isReserved(date) ? ", reserved sample date" : ", unavailable"));
      } else {
        button.setAttribute("aria-label", iso + ", open sample date");
      }

      if (checkIn && iso === toISO(checkIn)) button.classList.add("is-selected");
      if (checkOut && stay && stay.overnight && iso === toISO(checkOut)) button.classList.add("is-selected");
      if (checkIn && checkOut && stay && stay.overnight && date > checkIn && date < checkOut) {
        button.classList.add("is-in-range");
      }
      calGrid.appendChild(button);
    }
  }

  function applyDate(iso) {
    const date = parseISO(iso);
    const stay = STAYS[stayOption.value] || STAYS.weekday;
    if (!stayOption.value) stayOption.value = "weekday";

    if (!stay.overnight || stayOption.value === "fullday") {
      checkInInput.value = iso;
      checkOutInput.value = iso;
      pickingCheckout = false;
      renderCalendar();
      updateEstimate();
      return;
    }

    if (!pickingCheckout || !checkInInput.value) {
      checkInInput.value = iso;
      checkOutInput.value = "";
      pickingCheckout = true;
    } else {
      const start = parseISO(checkInInput.value);
      if (date <= start) {
        checkInInput.value = iso;
        checkOutInput.value = "";
        pickingCheckout = true;
      } else if (rangeHasBlocked(start, date, true)) {
        formError.hidden = false;
        formError.textContent = "That range includes a reserved sample date. Choose another open check-out.";
        return;
      } else {
        checkOutInput.value = iso;
        pickingCheckout = false;
        formError.hidden = true;
      }
    }
    renderCalendar();
    updateEstimate();
  }

  calGrid.addEventListener("click", function (event) {
    const button = event.target.closest(".cal-day");
    if (!button || button.disabled || button.classList.contains("is-empty")) return;
    applyDate(button.dataset.date);
  });

  calPrev.addEventListener("click", function () {
    viewMonth -= 1;
    if (viewMonth < 0) {
      viewMonth = 11;
      viewYear -= 1;
    }
    renderCalendar();
  });

  calNext.addEventListener("click", function () {
    viewMonth += 1;
    if (viewMonth > 11) {
      viewMonth = 0;
      viewYear += 1;
    }
    renderCalendar();
  });

  stayOption.addEventListener("change", function () {
    syncStayMode();
    renderCalendar();
    updateEstimate();
  });
  checkInInput.addEventListener("change", function () {
    if (stayOption.value === "fullday") checkOutInput.value = checkInInput.value;
    pickingCheckout = Boolean(checkInInput.value) && stayOption.value !== "fullday";
    renderCalendar();
    updateEstimate();
  });
  checkOutInput.addEventListener("change", function () {
    pickingCheckout = false;
    renderCalendar();
    updateEstimate();
  });
  guestCount.addEventListener("input", updateEstimate);
  form.querySelectorAll('input[name="addon"]').forEach(function (input) {
    input.addEventListener("change", updateEstimate);
  });

  function showError(message) {
    formError.hidden = false;
    formError.textContent = message;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;
    const stay = STAYS[stayOption.value];
    const start = parseISO(checkInInput.value);
    const end = parseISO(checkOutInput.value);
    const guests = Number(guestCount.value);
    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("guest-contact").value.trim();
    const notes = document.getElementById("guest-notes").value.trim();

    if (!stay) return showError("Select a stay option.");
    if (!start) return showError("Choose a check-in date.");
    if (stay.overnight && (!end || end <= start)) return showError("Choose a check-out date after check-in.");
    if (!stay.overnight && (!end || toISO(end) !== toISO(start))) return showError("Full-day stays use the same date for arrival and departure.");
    if (rangeHasBlocked(start, stay.overnight ? end : start, stay.overnight)) {
      return showError("Those dates include a reserved or past sample date.");
    }
    const mismatch = stayDateMismatch(stayOption.value, start, end);
    if (mismatch) return showError(mismatch);
    if (!guests || guests < 1 || guests > 15) return showError("Guest count must be between 1 and 15.");
    if (!name) return showError("Enter the guest name.");
    if (!contact) return showError("Enter a contact number or email.");

    const cost = computeStayCost(stayOption.value, start, end);
    let total = cost.lodging;
    const addonNames = selectedAddons().map(function (key) {
      total += ADDONS[key].price;
      return ADDONS[key].name;
    });
    if (guests > 10) total += (guests - 10) * 200 * cost.units;

    const rows = [
      ["Stay", stay.name],
      ["Check-in", checkInInput.value],
      ["Check-out", checkOutInput.value],
      ["Guests", String(guests)],
      ["Duration", cost.label],
      ["Add-ons", addonNames.length ? addonNames.join(", ") : "None"],
      ["Guest name", name],
      ["Contact", contact],
      ["Notes", notes || "None"],
      ["Illustrative total", peso.format(total)],
    ];
    confirmDetails.innerHTML = rows.map(function (row) {
      return "<dt>" + row[0] + "</dt><dd>" + row[1] + "</dd>";
    }).join("");
    confirmCard.hidden = false;
    form.hidden = true;
    confirmCard.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  confirmReset.addEventListener("click", function () {
    confirmCard.hidden = true;
    form.hidden = false;
    form.reset();
    guestCount.value = "8";
    pickingCheckout = false;
    syncStayMode();
    renderCalendar();
    updateEstimate();
  });

  function openLightbox(index) {
    lightboxIndex = index;
    const item = galleryItems[lightboxIndex];
    lastFocus = document.activeElement;
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  function stepLightbox(delta) {
    lightboxIndex = (lightboxIndex + delta + galleryItems.length) % galleryItems.length;
    const item = galleryItems[lightboxIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  }

  document.getElementById("gallery-grid").addEventListener("click", function (event) {
    const item = event.target.closest(".gallery-item");
    if (!item) return;
    openLightbox(Number(item.dataset.index));
  });
  lightbox.querySelectorAll("[data-close-lightbox]").forEach(function (el) {
    el.addEventListener("click", closeLightbox);
  });
  lightbox.querySelector(".lightbox-prev").addEventListener("click", function () {
    stepLightbox(-1);
  });
  lightbox.querySelector(".lightbox-next").addEventListener("click", function () {
    stepLightbox(1);
  });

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

  document.addEventListener("keydown", function (event) {
    if (!lightbox.hidden) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") stepLightbox(1);
      if (event.key === "ArrowLeft") stepLightbox(-1);
    } else if (event.key === "Escape" && !drawer.hidden) {
      setDrawer(false);
    }
  });

  const minDate = toISO(today);
  checkInInput.min = minDate;
  checkOutInput.min = minDate;
  syncStayMode();
  renderCalendar();
  updateEstimate();
})();
