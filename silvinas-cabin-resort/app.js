(function () {
  const ROOMS = {
    "pine-cabin": { name: "Pine Cabin", rate: 4800, capacity: 2 },
    "cedar-cabin": { name: "Cedar Cabin", rate: 6400, capacity: 4 },
    "ridge-cabin": { name: "Ridge Cabin", rate: 6900, capacity: 4 },
    "studio-suite": { name: "Studio Suite", rate: 3900, capacity: 2 },
    "garden-suite": { name: "Garden Suite", rate: 4900, capacity: 3 },
    "superior-suite": { name: "Superior Suite", rate: 5600, capacity: 4 },
    "garden-family": { name: "Garden Family Room", rate: 10200, capacity: 8 },
    "barkada-villa": { name: "Barkada Villa", rate: 14600, capacity: 10 },
    "silvina-villa": { name: "Silvina Family Villa", rate: 18800, capacity: 14 },
  };

  const ADDONS = {
    bed: { name: "Extra bed", amount: 900, perNight: true },
    breakfast: { name: "Breakfast for two", amount: 700, perNight: true },
    transfer: { name: "Tagaytay airport / city transfer", amount: 2200, perNight: false },
  };

  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=2000&q=80",
      alt: "Illustrative timber cabin on a pine ridge",
      caption: "Ridge cabin at dusk — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative mist moving through a pine forest",
      caption: "Mist in the pines — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative wooden suite with garden doors",
      caption: "Wooden suite — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative pine ridge and mountain path at sunrise",
      caption: "Cool ridge path — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative garden pool lounge",
      caption: "Pool lounge — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative bedroom with balcony doors",
      caption: "Balcony room — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative terrace dining",
      caption: "Terrace hour — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80",
      alt: "Illustrative villa exterior at dusk",
      caption: "Family villa — illustrative concept photography",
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
  const roomCards = document.querySelectorAll(".room-card");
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
      roomCards.forEach(function (card) {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
        if (match) visible += 1;
      });
      filterEmpty.hidden = visible !== 0;
    });
  });

  const roomSelect = document.getElementById("room-select");
  const checkIn = document.getElementById("check-in");
  const checkOut = document.getElementById("check-out");
  const adults = document.getElementById("adults");
  const kids = document.getElementById("kids");
  const addonBed = document.getElementById("addon-bed");
  const addonBreakfast = document.getElementById("addon-breakfast");
  const addonTransfer = document.getElementById("addon-transfer");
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

  function guestCount() {
    return Number(adults.value || 0) + Number(kids.value || 0);
  }

  function selectedAddons() {
    const list = [];
    if (addonBed.checked) list.push(ADDONS.bed);
    if (addonBreakfast.checked) list.push(ADDONS.breakfast);
    if (addonTransfer.checked) list.push(ADDONS.transfer);
    return list;
  }

  function estimateTotal() {
    const room = ROOMS[roomSelect.value];
    const nights = nightCount();
    if (!room || !nights) return null;
    let total = room.rate * nights;
    selectedAddons().forEach(function (addon) {
      total += addon.perNight ? addon.amount * nights : addon.amount;
    });
    return total;
  }

  function updateEstimate() {
    if (checkIn.value) {
      const next = parseDate(checkIn.value);
      next.setDate(next.getDate() + 1);
      checkOut.min = isoDate(next);
    }

    const nights = nightCount();
    nightsValue.textContent = nights ? String(nights) : "—";

    const total = estimateTotal();
    if (total === null) {
      totalValue.textContent = "Select dates and a room";
      return;
    }
    totalValue.textContent = peso.format(total);
  }

  ["change", "input"].forEach(function (eventName) {
    roomSelect.addEventListener(eventName, updateEstimate);
    checkIn.addEventListener(eventName, updateEstimate);
    checkOut.addEventListener(eventName, updateEstimate);
    adults.addEventListener(eventName, updateEstimate);
    kids.addEventListener(eventName, updateEstimate);
    addonBed.addEventListener(eventName, updateEstimate);
    addonBreakfast.addEventListener(eventName, updateEstimate);
    addonTransfer.addEventListener(eventName, updateEstimate);
  });

  document.querySelectorAll(".select-room").forEach(function (button) {
    button.addEventListener("click", function () {
      roomSelect.value = button.dataset.room;
      updateEstimate();
      document.getElementById("booking").scrollIntoView({ behavior: "smooth", block: "start" });
      roomSelect.focus();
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

    const room = ROOMS[roomSelect.value];
    const nights = nightCount();
    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const notes = document.getElementById("requests").value.trim();
    const adultCount = Number(adults.value);
    const kidCount = Number(kids.value);

    if (!room) {
      showError("Please choose a room or cabin for this inquiry.");
      roomSelect.focus();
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
    if (!adultCount || adultCount < 1) {
      showError("Please enter at least one adult.");
      adults.focus();
      return;
    }
    if (guestCount() > room.capacity) {
      showError(room.name + " hosts up to " + room.capacity + " guests in this sample catalog.");
      adults.focus();
      return;
    }
    if (!name) {
      showError("Please enter the guest name.");
      document.getElementById("guest-name").focus();
      return;
    }
    if (!isContactValid(contact)) {
      showError("Please enter a valid mobile number or email address.");
      document.getElementById("contact").focus();
      return;
    }

    const addons = selectedAddons();
    const reference = "SCR-" + isoDate(new Date()).replace(/-/g, "") + "-" + String(Math.floor(Math.random() * 9000) + 1000);
    const rows = [
      ["Reference", reference],
      ["Room", room.name],
      ["Check-in", checkIn.value],
      ["Check-out", checkOut.value],
      ["Nights", String(nights)],
      ["Adults", String(adultCount)],
      ["Kids", String(kidCount)],
      ["Add-ons", addons.length ? addons.map(function (item) { return item.name; }).join(", ") : "None"],
      ["Guest", name],
      ["Contact", contact],
      ["Sample total", peso.format(estimateTotal())],
    ];
    if (notes) rows.push(["Requests", notes]);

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
    adults.value = "2";
    kids.value = "0";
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
    if (drawer.hidden === false && event.key === "Escape") {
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

  document.querySelectorAll("a[href^='#']").forEach(function (link) {
    link.addEventListener("click", function () {
      const id = link.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (target) {
        target.setAttribute("tabindex", "-1");
      }
    });
  });

  updateEstimate();
})();
