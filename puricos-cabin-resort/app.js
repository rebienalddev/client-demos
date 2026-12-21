(function () {
  const CABINS = {
    "camia-loft": { name: "Camia Loft", rate: 5499, capacity: 2 },
    sampaguita: { name: "Sampaguita Suite", rate: 5999, capacity: 3 },
    "family-cabin": { name: "Family Cabin", rate: 6999, capacity: 6 },
    "garden-villa": { name: "Garden Family Villa", rate: 8499, capacity: 8 },
    "barkada-cabin": { name: "Barkada Cabin", rate: 9999, capacity: 10 },
    luciana: { name: "Luciana Villa", rate: 14999, capacity: 15 },
    exclusive: { name: "Exclusive Overnight", rate: 80000, capacity: 60 },
  };

  const ADDONS = {
    "day-tour": { name: "Day Tour / Pool Access", price: 350, unit: "guest" },
    breakfast: { name: "Breakfast tray", price: 450, unit: "guest-night" },
    "event-setup": { name: "Event Setup", price: 2500, unit: "flat" },
  };

  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80",
      alt: "Illustrative timber lodge beside a pool",
      caption: "Timber lodge and pool — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1525113990976-399835c43838?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative A-frame cabin at dusk",
      caption: "A-frame cabin — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative resort pool at golden hour",
      caption: "Pool at golden hour — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative wooden suite interior",
      caption: "Wooden suite — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative tropical wooden deck beside a pool",
      caption: "Deck and pool — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative wooden deck with lounge chairs",
      caption: "Gathering deck — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative sunlit wooden bedroom",
      caption: "Sunlit bedroom — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative evening gathering around a fire",
      caption: "Evening gathering — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative warm living room with timber floors",
      caption: "Cabin living room — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative family gathering at sunset",
      caption: "Family afternoon — illustrative concept photography",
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

  const filterButtons = document.querySelectorAll(".filter-btn");
  const cabinCards = document.querySelectorAll(".cabin-card");
  const filterEmpty = document.getElementById("filter-empty");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.dataset.filter;
      filterButtons.forEach(function (item) {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      let visible = 0;
      cabinCards.forEach(function (card) {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
        if (match) visible += 1;
      });
      filterEmpty.hidden = visible !== 0;
    });
  });

  const cabinSelect = document.getElementById("cabin-select");
  const checkIn = document.getElementById("check-in");
  const checkOut = document.getElementById("check-out");
  const guests = document.getElementById("guests");
  const nightsValue = document.getElementById("nights-value");
  const totalValue = document.getElementById("total-value");
  const form = document.getElementById("booking-form");
  const formError = document.getElementById("form-error");
  const confirmCard = document.getElementById("confirm-card");
  const confirmDetails = document.getElementById("confirm-details");
  const resetForm = document.getElementById("reset-form");
  const addonInputs = document.querySelectorAll('input[name="addon"]');

  function isoDate(date) {
    const offset = date.getTimezoneOffset();
    const local = new Date(date.getTime() - offset * 60000);
    return local.toISOString().slice(0, 10);
  }

  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);
  checkIn.min = isoDate(today);
  checkOut.min = isoDate(tomorrow);

  function parseDate(value) {
    if (!value) return null;
    const parts = value.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function nightCount() {
    const start = parseDate(checkIn.value);
    const end = parseDate(checkOut.value);
    if (!start || !end) return 0;
    const diff = Math.round((end - start) / 86400000);
    return diff > 0 ? diff : 0;
  }

  function selectedAddons() {
    return Array.prototype.filter.call(addonInputs, function (input) {
      return input.checked;
    }).map(function (input) {
      return input.value;
    });
  }

  function addonTotal(nights, guestCount) {
    return selectedAddons().reduce(function (sum, key) {
      const addon = ADDONS[key];
      if (!addon) return sum;
      if (addon.unit === "guest") return sum + addon.price * guestCount;
      if (addon.unit === "guest-night") return sum + addon.price * guestCount * Math.max(nights, 1);
      return sum + addon.price;
    }, 0);
  }

  function updateEstimate() {
    if (checkIn.value) {
      const next = parseDate(checkIn.value);
      next.setDate(next.getDate() + 1);
      checkOut.min = isoDate(next);
    }

    const nights = nightCount();
    const cabin = CABINS[cabinSelect.value];
    const guestCount = Math.max(Number(guests.value) || 1, 1);
    nightsValue.textContent = nights ? String(nights) : "—";

    if (!cabin || !nights) {
      totalValue.textContent = "Select dates and a cabin";
      return;
    }

    const total = cabin.rate * nights + addonTotal(nights, guestCount);
    totalValue.textContent = peso.format(total);
  }

  ["change", "input"].forEach(function (eventName) {
    cabinSelect.addEventListener(eventName, updateEstimate);
    checkIn.addEventListener(eventName, updateEstimate);
    checkOut.addEventListener(eventName, updateEstimate);
    guests.addEventListener(eventName, updateEstimate);
  });
  addonInputs.forEach(function (input) {
    input.addEventListener("change", updateEstimate);
  });

  document.querySelectorAll(".select-cabin").forEach(function (button) {
    button.addEventListener("click", function () {
      cabinSelect.value = button.dataset.cabin;
      const cabin = CABINS[button.dataset.cabin];
      if (cabin && Number(guests.value) > cabin.capacity) {
        guests.value = String(cabin.capacity);
      }
      updateEstimate();
      document.getElementById("reserve").scrollIntoView({ behavior: "smooth", block: "start" });
      cabinSelect.focus();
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

    const cabin = CABINS[cabinSelect.value];
    const nights = nightCount();
    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const notes = document.getElementById("notes").value.trim();
    const guestCount = Number(guests.value);
    const addons = selectedAddons();

    if (!cabin) {
      showError("Please choose a cabin for this request.");
      cabinSelect.focus();
      return;
    }
    if (!checkIn.value || !checkOut.value) {
      showError("Please choose both check-in and check-out dates.");
      return;
    }
    if (nights < 1) {
      showError("Check-out must be after check-in.");
      checkOut.focus();
      return;
    }
    if (!guestCount || guestCount < 1) {
      showError("Please enter the number of guests.");
      guests.focus();
      return;
    }
    if (guestCount > cabin.capacity) {
      showError(cabin.name + " hosts up to " + cabin.capacity + " guests in this sample catalog.");
      guests.focus();
      return;
    }
    if (!name) {
      showError("Please enter the guest name.");
      document.getElementById("guest-name").focus();
      return;
    }
    if (!isContactValid(contact)) {
      showError("Please enter a valid email address or mobile number.");
      document.getElementById("contact").focus();
      return;
    }

    const extras = addons.length
      ? addons.map(function (key) { return ADDONS[key].name; }).join(", ")
      : "None";
    const total = cabin.rate * nights + addonTotal(nights, guestCount);
    const reference = "PCR-" + isoDate(new Date()).replace(/-/g, "") + "-" + String(Math.floor(Math.random() * 9000) + 1000);
    const rows = [
      ["Reference", reference],
      ["Cabin", cabin.name],
      ["Check-in", checkIn.value],
      ["Check-out", checkOut.value],
      ["Nights", String(nights)],
      ["Guests", String(guestCount)],
      ["Add-ons", extras],
      ["Name", name],
      ["Contact", contact],
      ["Sample total", peso.format(total)],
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
    guests.value = "2";
    form.hidden = false;
    confirmCard.hidden = true;
    formError.hidden = true;
    updateEstimate();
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
    if (event.key === "Escape" && !drawer.hidden) {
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
