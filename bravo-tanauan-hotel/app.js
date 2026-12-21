(function () {
  const ROOMS = {
    "standard-queen": { name: "Standard Queen", rate: 2800, capacity: 2 },
    "superior-king": { name: "Superior King", rate: 3400, capacity: 2 },
    "deluxe-twin": { name: "Deluxe Twin", rate: 3900, capacity: 3 },
    "deluxe-king": { name: "Deluxe King", rate: 4200, capacity: 3 },
    "executive-suite": { name: "Executive Suite", rate: 6200, capacity: 3 },
    "family-executive": { name: "Family Executive Suite", rate: 7400, capacity: 4 },
  };

  const ADDONS = {
    bed: { name: "Extra bed", price: 1500, unit: "room-night" },
    early: { name: "Early check-in", price: 880, unit: "room" },
    shuttle: { name: "Airport / Batangas shuttle", price: 1800, unit: "booking" },
  };

  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative white hotel facade reflected in a still swimming pool",
      caption: "Hotel facade and pool — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative hotel lounge with white sofas and tall windows",
      caption: "Lobby lounge — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative deluxe hotel suite bedroom with a king bed",
      caption: "Deluxe bedroom — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative executive suite with a sofa and large bed",
      caption: "Executive suite — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative hotel dining lounge with set tables",
      caption: "Dining lounge — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative breakfast table with shared plates and coffee",
      caption: "Breakfast table — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative function room with a long meeting table",
      caption: "Function room — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative hotel room with a work desk and seating",
      caption: "Work desk room — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative hotel courtyard facade with balconies and palms",
      caption: "Courtyard facade — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative modern hotel pool and pavilion at dusk",
      caption: "Evening pool — illustrative concept photography",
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

  const galleryGrid = document.getElementById("gallery-grid");
  galleryItems.forEach(function (item, index) {
    const button = document.createElement("button");
    button.className = "gallery-item";
    button.type = "button";
    button.setAttribute("aria-label", "Open photograph: " + item.caption);
    button.dataset.index = String(index);
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt;
    img.decoding = "async";
    img.width = 1200;
    img.height = 800;
    button.appendChild(img);
    galleryGrid.appendChild(button);
  });

  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) target.scrollIntoView();
  }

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
    document.body.style.overflow = "hidden";
    lightbox.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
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

  const roomSelect = document.getElementById("room-select");
  const purpose = document.getElementById("purpose");
  const checkIn = document.getElementById("check-in");
  const checkOut = document.getElementById("check-out");
  const guests = document.getElementById("guests");
  const roomsCount = document.getElementById("rooms-count");
  const addonBed = document.getElementById("addon-bed");
  const addonEarly = document.getElementById("addon-early");
  const addonShuttle = document.getElementById("addon-shuttle");
  const nightsValue = document.getElementById("nights-value");
  const roomLine = document.getElementById("room-line");
  const roomsLine = document.getElementById("rooms-line");
  const addonLine = document.getElementById("addon-line");
  const totalValue = document.getElementById("total-value");
  const form = document.getElementById("reserve-form");
  const formError = document.getElementById("form-error");
  const confirmCard = document.getElementById("confirm-card");
  const confirmDetails = document.getElementById("confirm-details");
  const resetForm = document.getElementById("reset-form");
  const estimateCard = document.querySelector(".estimate-card");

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
    const items = [];
    if (addonBed.checked) items.push(ADDONS.bed);
    if (addonEarly.checked) items.push(ADDONS.early);
    if (addonShuttle.checked) items.push(ADDONS.shuttle);
    return items;
  }

  function addonTotal(nights, roomQty) {
    let total = 0;
    if (addonBed.checked) total += ADDONS.bed.price * nights * roomQty;
    if (addonEarly.checked) total += ADDONS.early.price * roomQty;
    if (addonShuttle.checked) total += ADDONS.shuttle.price;
    return total;
  }

  function updateEstimate() {
    if (checkIn.value) {
      const next = parseDate(checkIn.value);
      next.setDate(next.getDate() + 1);
      checkOut.min = isoDate(next);
    }

    const nights = nightCount();
    const room = ROOMS[roomSelect.value];
    const roomQty = Math.max(Number(roomsCount.value) || 1, 1);
    const addons = selectedAddons();

    nightsValue.textContent = nights ? String(nights) : "—";
    roomLine.textContent = room ? room.name + " · " + peso.format(room.rate) + " / night" : "Select a room tier";
    roomsLine.textContent = String(roomQty);
    addonLine.textContent = addons.length ? addons.map(function (item) { return item.name; }).join(", ") : "None";

    if (!room || !nights) {
      totalValue.textContent = "Select dates and a room";
      return;
    }

    const total = room.rate * nights * roomQty + addonTotal(nights, roomQty);
    totalValue.textContent = peso.format(total);
  }

  ["change", "input"].forEach(function (eventName) {
    roomSelect.addEventListener(eventName, updateEstimate);
    purpose.addEventListener(eventName, updateEstimate);
    checkIn.addEventListener(eventName, updateEstimate);
    checkOut.addEventListener(eventName, updateEstimate);
    guests.addEventListener(eventName, updateEstimate);
    roomsCount.addEventListener(eventName, updateEstimate);
    addonBed.addEventListener(eventName, updateEstimate);
    addonEarly.addEventListener(eventName, updateEstimate);
    addonShuttle.addEventListener(eventName, updateEstimate);
  });

  function scrollToReserve() {
    document.getElementById("reserve").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.querySelectorAll(".select-room").forEach(function (button) {
    button.addEventListener("click", function () {
      roomSelect.value = button.dataset.room;
      const room = ROOMS[button.dataset.room];
      const roomQty = Math.max(Number(roomsCount.value) || 1, 1);
      if (room && Number(guests.value) > room.capacity * roomQty) {
        guests.value = String(room.capacity * roomQty);
      }
      updateEstimate();
      scrollToReserve();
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

    const room = ROOMS[roomSelect.value];
    const nights = nightCount();
    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const notes = document.getElementById("notes").value.trim();
    const guestCount = Number(guests.value);
    const roomQty = Number(roomsCount.value);
    const stayPurpose = purpose.value;

    if (!room) {
      showError("Please choose a room tier for this request.");
      roomSelect.focus();
      return;
    }
    if (!stayPurpose) {
      showError("Please choose a purpose of stay.");
      purpose.focus();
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
    if (!roomQty || roomQty < 1) {
      showError("Please enter the number of rooms.");
      roomsCount.focus();
      return;
    }
    if (guestCount > room.capacity * roomQty) {
      showError(room.name + " hosts up to " + room.capacity + " guests per room in this sample catalog.");
      guests.focus();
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

    const total = room.rate * nights * roomQty + addonTotal(nights, roomQty);
    const addons = selectedAddons();
    const reference = "BTH-" + isoDate(new Date()).replace(/-/g, "") + "-" + String(Math.floor(Math.random() * 9000) + 1000);
    const purposeLabel = stayPurpose.charAt(0).toUpperCase() + stayPurpose.slice(1);
    const rows = [
      ["Reference", reference],
      ["Room tier", room.name],
      ["Purpose", purposeLabel],
      ["Check-in", checkIn.value],
      ["Check-out", checkOut.value],
      ["Nights", String(nights)],
      ["Guests", String(guestCount)],
      ["Rooms", String(roomQty)],
      ["Add-ons", addons.length ? addons.map(function (item) { return item.name; }).join(", ") : "None"],
      ["Name", name],
      ["Contact", contact],
      ["Illustrative total", peso.format(total)],
    ];
    if (notes) rows.push(["Special requests", notes]);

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
    guests.value = "2";
    roomsCount.value = "1";
    form.hidden = false;
    estimateCard.hidden = false;
    confirmCard.hidden = true;
    formError.hidden = true;
    updateEstimate();
    roomSelect.focus();
  });

  updateEstimate();
})();
