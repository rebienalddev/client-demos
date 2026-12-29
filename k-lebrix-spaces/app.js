(function () {
  const rates = {
    "lakehouse-3br": 15000,
    "loft-house": 12500,
    "cabin-one": 6800,
    "cabin-two": 6800,
    "a-huts": 4500,
    "island-buyout": 28000
  };
  const names = {
    "lakehouse-3br": "Three-Bedroom Lakehouse",
    "loft-house": "Loft House",
    "cabin-one": "Lake Cabin One",
    "cabin-two": "Lake Cabin Two",
    "a-huts": "Glass A-Huts",
    "island-buyout": "Island Buyout"
  };

  const previewImage = document.getElementById("preview-image");
  const previewCaption = document.getElementById("preview-caption");
  document.querySelectorAll(".index-row").forEach((row) => {
    const show = () => {
      document.querySelectorAll(".index-row").forEach((item) => item.classList.remove("is-active"));
      row.classList.add("is-active");
      previewImage.src = row.dataset.preview;
      previewImage.alt = row.dataset.alt;
      previewCaption.textContent = row.dataset.caption;
    };
    row.addEventListener("mouseenter", show);
    row.addEventListener("focus", show);
    row.addEventListener("click", show);
  });

  const cards = [...document.querySelectorAll(".project-card")];
  const empty = document.getElementById("filter-empty");
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((item) => {
        item.classList.toggle("is-active", item === btn);
        item.setAttribute("aria-pressed", item === btn ? "true" : "false");
      });
      const filter = btn.dataset.filter;
      let visible = 0;
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      empty.hidden = visible > 0;
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const gallery = cards.map((card) => {
    const img = card.querySelector("img");
    return { src: img.src, alt: img.alt, caption: card.querySelector("h3").textContent + " · illustrative" };
  });
  let current = 0;
  function openLightbox(index) {
    current = index;
    const item = gallery[current];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightbox.showModal();
  }
  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.lightbox)));
  });
  document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  document.querySelector(".lightbox-prev").addEventListener("click", () => openLightbox((current + gallery.length - 1) % gallery.length));
  document.querySelector(".lightbox-next").addEventListener("click", () => openLightbox((current + 1) % gallery.length));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  const toggle = document.querySelector(".nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.querySelector(".drawer-backdrop");
  function setDrawer(open) {
    drawer.hidden = !open;
    backdrop.hidden = !open;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }
  toggle.addEventListener("click", () => setDrawer(drawer.hidden));
  backdrop.addEventListener("click", () => setDrawer(false));
  document.querySelector(".drawer-close").addEventListener("click", () => setDrawer(false));
  drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setDrawer(false)));

  document.querySelectorAll(".faq-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      panel.hidden = open;
    });
  });

  const form = document.getElementById("booking-form");
  const unitSelect = document.getElementById("unit-select");
  const checkIn = document.getElementById("check-in");
  const checkOut = document.getElementById("check-out");
  const nightsValue = document.getElementById("nights-value");
  const totalValue = document.getElementById("total-value");
  const formError = document.getElementById("form-error");
  const confirmCard = document.getElementById("confirm-card");

  function nightsBetween(a, b) {
    const start = new Date(a);
    const end = new Date(b);
    return Math.round((end - start) / 86400000);
  }
  function updateEstimate() {
    const unit = unitSelect.value;
    const nights = nightsBetween(checkIn.value, checkOut.value);
    if (!unit || !checkIn.value || !checkOut.value || nights < 1) {
      nightsValue.textContent = "—";
      totalValue.textContent = "Select dates and a unit";
      return;
    }
    nightsValue.textContent = String(nights);
    totalValue.textContent = "₱" + (rates[unit] * nights).toLocaleString("en-PH") + " sample";
  }
  ["change", "input"].forEach((evt) => {
    unitSelect.addEventListener(evt, updateEstimate);
    checkIn.addEventListener(evt, updateEstimate);
    checkOut.addEventListener(evt, updateEstimate);
  });

  document.querySelectorAll(".select-unit").forEach((btn) => {
    btn.addEventListener("click", () => {
      unitSelect.value = btn.dataset.unit;
      updateEstimate();
      document.getElementById("inquire").scrollIntoView({ behavior: "smooth" });
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formError.hidden = true;
    const nights = nightsBetween(checkIn.value, checkOut.value);
    if (!unitSelect.value || !checkIn.value || !checkOut.value || nights < 1 || !form.fullName.value.trim() || !form.contact.value.trim()) {
      formError.hidden = false;
      formError.textContent = "Please complete the unit, valid dates, name, and contact.";
      return;
    }
    const details = document.getElementById("confirm-details");
    details.innerHTML = "";
    [
      ["Unit", names[unitSelect.value]],
      ["Dates", checkIn.value + " to " + checkOut.value],
      ["Guests", form.guests.value],
      ["Name", form.fullName.value.trim()],
      ["Contact", form.contact.value.trim()],
      ["Sample total", "₱" + (rates[unitSelect.value] * nights).toLocaleString("en-PH")]
    ].forEach(([label, value]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = value;
      details.append(dt, dd);
    });
    form.hidden = true;
    confirmCard.hidden = false;
  });

  document.getElementById("reset-form").addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    confirmCard.hidden = true;
    updateEstimate();
  });
})();
