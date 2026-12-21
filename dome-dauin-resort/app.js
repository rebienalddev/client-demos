(function () {
  const STAYS = {
    "modern-dome": { name: "Beachfront Dome Modern", rate: 6000, capacity: 2 },
    "bamboo-dome": { name: "Beachfront Dome Bamboo", rate: 2900, capacity: 2 },
    "garden-suite": { name: "Garden Dome Suite", rate: 3500, capacity: 3 },
    "horizon-suite": { name: "Horizon Garden Suite", rate: 4200, capacity: 3 },
    "family-dome": { name: "Family Dome", rate: 3900, capacity: 6 },
    "beach-house": { name: "Beach House Villa", rate: 6000, capacity: 10 },
  };

  const PACKAGES = {
    "apo-snorkel": { name: "Apo Island Snorkel & Turtle Day Trip", price: 2800, unit: "guest" },
    "sanctuary-dive": { name: "Dauin Marine Sanctuary Dive Package", price: 4500, unit: "guest" },
    "weekend-escape": { name: "Weekend Beachfront Escape", price: 3200, unit: "stay" },
  };

  const TRANSFER_RATE = 1500;

  const galleryItems = [
    {
      src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative sunrise over a pale tropical beach",
      caption: "Sunrise shoreline — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative palm trees over clear turquoise water",
      caption: "Palm shore — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative sunlit beachfront deck with lounge chairs",
      caption: "Beachfront deck — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative tropical resort pool framed by palms",
      caption: "Palm-lined pool — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1544551763-92ab472cad5d?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative scuba diver beside coral and reef fish",
      caption: "Reef dive — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=1800&q=80",
      alt: "Illustrative coral reef with tropical fish in clear water",
      caption: "Coral garden — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative sea turtle in blue water",
      caption: "Turtle water — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative thatched beach house beside turquoise water",
      caption: "Coastal villa — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1544552866-d3ed42536cfd?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative clownfish among pale sea anemone",
      caption: "Reef life — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative dusk pool with cabanas and palms",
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
  const stayCards = document.querySelectorAll(".stay-card");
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
      stayCards.forEach(function (card) {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
        if (match) visible += 1;
      });
      filterEmpty.hidden = visible !== 0;
    });
  });

  const packageTabs = document.querySelectorAll(".package-tab");
  const packagePanels = document.querySelectorAll(".package-panel");

  packageTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      packageTabs.forEach(function (item) {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      packagePanels.forEach(function (panel) {
        const active = panel.getAttribute("aria-labelledby") === tab.id;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
      });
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

  const staySelect = document.getElementById("stay-select");
  const packageSelect = document.getElementById("package-select");
  const checkIn = document.getElementById("check-in");
  const checkOut = document.getElementById("check-out");
  const guests = document.getElementById("guests");
  const transfer = document.getElementById("transfer");
  const nightsValue = document.getElementById("nights-value");
  const stayLine = document.getElementById("stay-line");
  const packageLine = document.getElementById("package-line");
  const transferLine = document.getElementById("transfer-line");
  const totalValue = document.getElementById("total-value");
  const form = document.getElementById("booking-form");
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

  function packageTotal(guestCount) {
    const selected = PACKAGES[packageSelect.value];
    if (!selected) return 0;
    if (selected.unit === "guest") return selected.price * guestCount;
    return selected.price;
  }

  function updateEstimate() {
    if (checkIn.value) {
      const next = parseDate(checkIn.value);
      next.setDate(next.getDate() + 1);
      checkOut.min = isoDate(next);
    }

    const nights = nightCount();
    const stay = STAYS[staySelect.value];
    const guestCount = Math.max(Number(guests.value) || 1, 1);
    const selectedPackage = PACKAGES[packageSelect.value];

    nightsValue.textContent = nights ? String(nights) : "—";
    stayLine.textContent = stay ? stay.name + " · " + peso.format(stay.rate) + " / night" : "Select a dome or villa";
    packageLine.textContent = selectedPackage
      ? selectedPackage.name + " · " + peso.format(packageTotal(guestCount))
      : "None";
    transferLine.textContent = transfer.checked ? peso.format(TRANSFER_RATE) : "Not added";

    if (!stay || !nights) {
      totalValue.textContent = "Select dates and a stay";
      return;
    }

    const total = stay.rate * nights + packageTotal(guestCount) + (transfer.checked ? TRANSFER_RATE : 0);
    totalValue.textContent = peso.format(total);
  }

  ["change", "input"].forEach(function (eventName) {
    staySelect.addEventListener(eventName, updateEstimate);
    packageSelect.addEventListener(eventName, updateEstimate);
    checkIn.addEventListener(eventName, updateEstimate);
    checkOut.addEventListener(eventName, updateEstimate);
    guests.addEventListener(eventName, updateEstimate);
    transfer.addEventListener(eventName, updateEstimate);
  });

  function scrollToBooking() {
    document.getElementById("booking").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.querySelectorAll(".select-stay").forEach(function (button) {
    button.addEventListener("click", function () {
      staySelect.value = button.dataset.stay;
      const stay = STAYS[button.dataset.stay];
      if (stay && Number(guests.value) > stay.capacity) {
        guests.value = String(stay.capacity);
      }
      updateEstimate();
      scrollToBooking();
      staySelect.focus();
    });
  });

  document.querySelectorAll(".add-package").forEach(function (button) {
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

    const stay = STAYS[staySelect.value];
    const nights = nightCount();
    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const notes = document.getElementById("notes").value.trim();
    const guestCount = Number(guests.value);
    const selectedPackage = PACKAGES[packageSelect.value];

    if (!stay) {
      showError("Please choose a dome or villa for this request.");
      staySelect.focus();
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
    if (guestCount > stay.capacity) {
      showError(stay.name + " hosts up to " + stay.capacity + " guests in this sample catalog.");
      guests.focus();
      return;
    }
    if (!name) {
      showError("Please enter the guest name.");
      document.getElementById("guest-name").focus();
      return;
    }
    if (!isContactValid(contact)) {
      showError("Please enter a valid email address or WhatsApp number.");
      document.getElementById("contact").focus();
      return;
    }

    const total = stay.rate * nights + packageTotal(guestCount) + (transfer.checked ? TRANSFER_RATE : 0);
    const reference = "DDR-" + isoDate(new Date()).replace(/-/g, "") + "-" + String(Math.floor(Math.random() * 9000) + 1000);
    const rows = [
      ["Reference", reference],
      ["Stay", stay.name],
      ["Package", selectedPackage ? selectedPackage.name : "None"],
      ["Check-in", checkIn.value],
      ["Check-out", checkOut.value],
      ["Nights", String(nights)],
      ["Guests", String(guestCount)],
      ["Airport transfer", transfer.checked ? "Requested" : "Not requested"],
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
    guests.value = "2";
    form.hidden = false;
    estimateCard.hidden = false;
    confirmCard.hidden = true;
    formError.hidden = true;
    updateEstimate();
    staySelect.focus();
  });

  updateEstimate();
})();
