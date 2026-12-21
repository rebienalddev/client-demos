(function () {
  const UNITS = {
    "lakehouse-3br": { name: "Three-Bedroom Lakehouse", rate: 15000, capacity: 15 },
    "loft-house": { name: "Loft House", rate: 12500, capacity: 24 },
    "cabin-one": { name: "Lake Cabin One", rate: 6800, capacity: 7 },
    "cabin-two": { name: "Lake Cabin Two", rate: 6800, capacity: 7 },
    "a-huts": { name: "Glass A-Huts", rate: 4500, capacity: 6 },
    "island-buyout": { name: "Island Buyout", rate: 28000, capacity: 50 },
  };

  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=80",
      alt: "Illustrative lakehouse over still water",
      caption: "Lakehouse on the water — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative wooden dock on a calm lake",
      caption: "Private dock — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative timber bedroom",
      caption: "Timber bedroom — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative wooden boat on a mountain lake",
      caption: "Crossing the lake — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative lakeside dining deck",
      caption: "Deck dining — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative sunlit timber bedroom",
      caption: "Morning room — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative fire gathering by the water",
      caption: "Bonfire hour — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2000&q=80",
      alt: "Illustrative tropical pool among palms and peaks",
      caption: "Pool and palms — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative cabin in the woods",
      caption: "Timber cabin — illustrative concept photography",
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

  const filterButtons = document.querySelectorAll(".filter-btn");
  const unitCards = document.querySelectorAll(".unit-card");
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
      unitCards.forEach(function (card) {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
        if (match) visible += 1;
      });
      filterEmpty.hidden = visible !== 0;
    });
  });

  const unitSelect = document.getElementById("unit-select");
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

  function updateEstimate() {
    if (checkIn.value) {
      const next = parseDate(checkIn.value);
      next.setDate(next.getDate() + 1);
      checkOut.min = isoDate(next);
    }

    const nights = nightCount();
    const unit = UNITS[unitSelect.value];
    nightsValue.textContent = nights ? String(nights) : "—";

    if (!unit || !nights) {
      totalValue.textContent = "Select dates and a unit";
      return;
    }

    totalValue.textContent = peso.format(unit.rate * nights);
  }

  ["change", "input"].forEach(function (eventName) {
    unitSelect.addEventListener(eventName, updateEstimate);
    checkIn.addEventListener(eventName, updateEstimate);
    checkOut.addEventListener(eventName, updateEstimate);
  });

  document.querySelectorAll(".select-unit").forEach(function (button) {
    button.addEventListener("click", function () {
      unitSelect.value = button.dataset.unit;
      updateEstimate();
      document.getElementById("inquire").scrollIntoView({ behavior: "smooth", block: "start" });
      unitSelect.focus();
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

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;

    const unit = UNITS[unitSelect.value];
    const nights = nightCount();
    const name = document.getElementById("full-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const notes = document.getElementById("notes").value.trim();
    const guestCount = Number(guests.value);

    if (!unit) {
      showError("Please choose a unit for this inquiry.");
      unitSelect.focus();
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
    if (guestCount > unit.capacity) {
      showError(unit.name + " hosts up to " + unit.capacity + " guests in this sample catalog.");
      guests.focus();
      return;
    }
    if (!name) {
      showError("Please enter the guest name.");
      document.getElementById("full-name").focus();
      return;
    }
    if (!isContactValid(contact)) {
      showError("Please enter a valid email address or phone number.");
      document.getElementById("contact").focus();
      return;
    }

    const reference = "KLX-" + isoDate(new Date()).replace(/-/g, "") + "-" + String(Math.floor(Math.random() * 9000) + 1000);
    const rows = [
      ["Reference", reference],
      ["Unit", unit.name],
      ["Check-in", checkIn.value],
      ["Check-out", checkOut.value],
      ["Nights", String(nights)],
      ["Guests", String(guestCount)],
      ["Name", name],
      ["Contact", contact],
      ["Sample total", peso.format(unit.rate * nights)],
    ];
    if (notes) rows.push(["Notes", notes]);

    confirmDetails.innerHTML = rows
      .map(function (row) {
        return "<div><dt>" + row[0] + "</dt><dd>" + escapeHtml(row[1]) + "</dd></div>";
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
