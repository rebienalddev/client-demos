(function () {
  const PACKAGE_RATES = {
    "Intimate Elopement": 68000,
    "Signature Photo + Film": 135000,
    "Full-Day Documentary + SDE": 185000,
    "Prenup & Engagement Session": 28000
  };
  const TRAVEL_RATES = { "Metro Manila": 0, Tagaytay: 8000, Destination: 25000 };

  const galleryItems = [
    { src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative wedding recessional kiss with flower petals", caption: "Wedding · Recessional light — illustrative portfolio still" },
    { src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative close-up of wedding rings and a peach rose bouquet", caption: "Wedding · Rings and bouquet — illustrative portfolio still" },
    { src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative engagement portrait of a couple by a lake at golden hour", caption: "Prenup · Lakeside hour — illustrative portfolio still" },
    { src: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative film clapperboard held on a dry lake bed", caption: "Film · Same-day edit slate — illustrative portfolio still" },
    { src: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative destination wedding couple standing on a pebble beach", caption: "Destination · Shoreline vows — illustrative portfolio still" },
    { src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative sunlit wedding aisle", caption: "Wedding · Ceremony aisle — illustrative portfolio still" },
    { src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative close-up of a couple holding hands", caption: "Prenup · Held hands — illustrative portfolio still" },
    { src: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative vintage film projector", caption: "Film · Projection still — illustrative portfolio still" },
    { src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative intimate wedding gathering", caption: "Intimate · Shared table — illustrative portfolio still" },
    { src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative outdoor wedding reception table", caption: "Wedding · Reception table — illustrative portfolio still" },
    { src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative cinema camera body and prime lenses", caption: "Film · Camera kit — illustrative portfolio still" },
    { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=70", alt: "Illustrative wedding couple portrait", caption: "Intimate · Quiet portrait — illustrative portfolio still" }
  ];

  const menuToggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("site-menu");
  const backdrop = document.querySelector(".menu-backdrop");
  const menuClose = document.querySelector(".menu-close");
  const form = document.getElementById("inquiry-form");
  const packageSelect = document.getElementById("package-select");
  const weddingDate = document.getElementById("wedding-date");
  const estimateValue = document.getElementById("estimate-value");
  const estimateNote = document.getElementById("estimate-note");
  const formError = document.getElementById("form-error");
  const confirmPanel = document.getElementById("confirm-panel");
  const confirmSummary = document.getElementById("confirm-summary");
  const resetInquiry = document.getElementById("reset-inquiry");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  let galleryIndex = 0;
  let lastFocus = null;

  function peso(value) {
    return "₱" + Math.round(value).toLocaleString("en-PH");
  }

  function tomorrowISO() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().slice(0, 10);
  }

  function openMenu() {
    menu.hidden = false;
    backdrop.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    menuClose.focus();
  }

  function closeMenu() {
    menu.hidden = true;
    backdrop.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function visibleGallery() {
    return Array.from(document.querySelectorAll(".gallery-item")).filter(function (item) {
      return !item.hidden;
    });
  }

  function openLightbox(index) {
    lastFocus = document.activeElement;
    galleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[galleryIndex];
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

  function selectedVenue() {
    const checked = form.querySelector('input[name="venue"]:checked');
    return checked ? checked.value : "Metro Manila";
  }

  function refreshEstimate() {
    const name = packageSelect.value;
    if (!name || !PACKAGE_RATES[name]) {
      estimateValue.textContent = "₱0";
      estimateNote.textContent = "Select a sample package to see an illustrative PHP total.";
      return;
    }
    let total = PACKAGE_RATES[name] + (TRAVEL_RATES[selectedVenue()] || 0);
    form.querySelectorAll('input[name="addon"]:checked').forEach(function (box) {
      total += Number(box.dataset.rate) || 0;
    });
    estimateValue.textContent = peso(total);
    estimateNote.textContent = name + " · sample total including travel and add-ons.";
  }

  function setChooser(btn) {
    document.querySelectorAll(".chooser-item").forEach(function (item) {
      const on = item === btn;
      item.classList.toggle("is-active", on);
      item.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.getElementById("chooser-name").textContent = btn.dataset.package.replace(/&amp;/g, "&");
    document.getElementById("chooser-rate").textContent = peso(btn.dataset.rate);
    document.getElementById("chooser-crew").textContent = btn.dataset.crew;
    document.getElementById("chooser-hours").textContent = btn.dataset.hours;
    document.getElementById("chooser-deliver").textContent = btn.dataset.deliver;
    document.getElementById("chooser-select").dataset.package = btn.dataset.package.replace(/&amp;/g, "&");
  }

  menuToggle.addEventListener("click", function () {
    if (menu.hidden) openMenu();
    else closeMenu();
  });
  menuClose.addEventListener("click", closeMenu);
  backdrop.addEventListener("click", closeMenu);
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach(function (other) {
        const on = other === btn;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-selected", on ? "true" : "false");
      });
      document.querySelectorAll(".gallery-item").forEach(function (item) {
        item.hidden = filter !== "all" && item.dataset.category !== filter;
      });
    });
  });

  document.querySelectorAll("[data-gallery-index]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openLightbox(Number(btn.dataset.galleryIndex));
    });
  });
  document.querySelectorAll(".gallery-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openLightbox(Number(btn.dataset.index));
    });
  });

  document.getElementById("lightbox-prev").addEventListener("click", function () {
    openLightbox(galleryIndex - 1);
  });
  document.getElementById("lightbox-next").addEventListener("click", function () {
    openLightbox(galleryIndex + 1);
  });
  lightbox.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
    el.addEventListener("click", closeLightbox);
  });
  document.addEventListener("keydown", function (event) {
    if (lightbox.hidden) {
      if (event.key === "Escape" && !menu.hidden) closeMenu();
      return;
    }
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") openLightbox(galleryIndex + 1);
    if (event.key === "ArrowLeft") openLightbox(galleryIndex - 1);
  });

  document.querySelectorAll(".chooser-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setChooser(btn);
    });
  });
  document.getElementById("chooser-select").addEventListener("click", function () {
    const name = document.getElementById("chooser-name").textContent;
    packageSelect.value = name;
    refreshEstimate();
    document.getElementById("inquire").scrollIntoView({ behavior: "smooth" });
  });

  weddingDate.min = tomorrowISO();
  form.addEventListener("input", refreshEstimate);
  form.addEventListener("change", refreshEstimate);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;
    const names = document.getElementById("couple-names").value.trim();
    const email = document.getElementById("couple-email").value.trim();
    const mobile = document.getElementById("couple-mobile").value.trim();
    const venueDetail = document.getElementById("venue-detail").value.trim();
    if (!packageSelect.value || !weddingDate.value || !names || !email || !mobile || !venueDetail) {
      formError.hidden = false;
      formError.textContent = "Please complete the package, future date, venue, names, email, and mobile.";
      return;
    }
    if (weddingDate.value < tomorrowISO()) {
      formError.hidden = false;
      formError.textContent = "Please choose a future wedding date.";
      return;
    }
    confirmSummary.innerHTML =
      "<div><dt>Package</dt><dd>" + packageSelect.value + "</dd></div>" +
      "<div><dt>Date</dt><dd>" + weddingDate.value + "</dd></div>" +
      "<div><dt>Venue</dt><dd>" + selectedVenue() + " · " + venueDetail + "</dd></div>" +
      "<div><dt>Couple</dt><dd>" + names + "</dd></div>" +
      "<div><dt>Sample estimate</dt><dd>" + estimateValue.textContent + "</dd></div>";
    form.parentElement.hidden = true;
    confirmPanel.hidden = false;
  });

  resetInquiry.addEventListener("click", function () {
    form.reset();
    form.parentElement.hidden = false;
    confirmPanel.hidden = true;
    refreshEstimate();
  });

  refreshEstimate();
})();
