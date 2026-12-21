(function () {
  const PACKAGE_RATES = {
    "Intimate Elopement": 68000,
    "Signature Photo + Film": 135000,
    "Full-Day Documentary + SDE": 185000,
    "Prenup & Engagement Session": 28000
  };

  const TRAVEL_RATES = {
    "Metro Manila": 0,
    Tagaytay: 8000,
    Destination: 25000
  };

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.querySelector(".drawer-close");
  const form = document.getElementById("inquiry-form");
  const packageSelect = document.getElementById("package-select");
  const weddingDate = document.getElementById("wedding-date");
  const estimateValue = document.getElementById("estimate-value");
  const estimateNote = document.getElementById("estimate-note");
  const estimateBreakdown = document.getElementById("estimate-breakdown");
  const formError = document.getElementById("form-error");
  const confirmPanel = document.getElementById("confirm-panel");
  const confirmSummary = document.getElementById("confirm-summary");
  const resetInquiry = document.getElementById("reset-inquiry");
  const inquireLayout = document.querySelector(".inquire-layout");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  let galleryIndex = 0;
  let lastFocus = null;
  let activeFilter = "all";

  function peso(value) {
    return "₱" + Math.round(value).toLocaleString("en-PH");
  }

  function tomorrowISO() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
  }

  function todayStart() {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
  }

  function selectedVenue() {
    const checked = form.querySelector('input[name="venue"]:checked');
    return checked ? checked.value : "Metro Manila";
  }

  function selectedAddons() {
    return Array.from(form.querySelectorAll('input[name="addon"]:checked')).map(function (input) {
      return {
        name: input.value,
        rate: Number(input.getAttribute("data-rate") || 0)
      };
    });
  }

  function updateEstimate() {
    const pack = packageSelect.value;
    const venue = selectedVenue();
    const addons = selectedAddons();
    const rows = [];
    let total = 0;

    if (pack && PACKAGE_RATES[pack]) {
      total += PACKAGE_RATES[pack];
      rows.push([pack, peso(PACKAGE_RATES[pack])]);
    }

    if (TRAVEL_RATES[venue]) {
      total += TRAVEL_RATES[venue];
      rows.push([venue + " travel", peso(TRAVEL_RATES[venue])]);
    } else if (pack) {
      rows.push(["Metro Manila travel", "Included"]);
    }

    addons.forEach(function (addon) {
      total += addon.rate;
      rows.push([addon.name, peso(addon.rate)]);
    });

    estimateValue.textContent = peso(total);
    estimateNote.textContent = pack
      ? "Illustrative PHP total for the selected sample package, travel, and add-ons."
      : "Select a sample package to see an illustrative PHP total.";
    estimateBreakdown.innerHTML = rows.map(function (row) {
      return "<div><dt>" + row[0] + "</dt><dd>" + row[1] + "</dd></div>";
    }).join("");
  }

  function visibleGalleryItems() {
    return galleryItems.filter(function (item) {
      return !item.classList.contains("is-hidden");
    });
  }

  function applyFilter(filter) {
    activeFilter = filter;
    galleryItems.forEach(function (item) {
      const match = filter === "all" || item.getAttribute("data-category") === filter;
      item.classList.toggle("is-hidden", !match);
    });
    document.querySelectorAll(".filter-btn").forEach(function (button) {
      const active = button.getAttribute("data-filter") === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function openDrawer() {
    drawer.hidden = false;
    backdrop.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-open");
  }

  function closeDrawer() {
    drawer.hidden = true;
    backdrop.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  }

  function openLightboxByItem(item) {
    const visible = visibleGalleryItems();
    const index = visible.indexOf(item);
    openLightbox(index < 0 ? 0 : index);
  }

  function openLightbox(index) {
    const visible = visibleGalleryItems();
    if (!visible.length) return;
    galleryIndex = (index + visible.length) % visible.length;
    const item = visible[galleryIndex];
    const img = item.querySelector("img");
    lastFocus = document.activeElement;
    lightbox.hidden = false;
    lightboxImage.src = img.src.replace("w=1200", "w=1600").replace("w=1400", "w=1600");
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = item.querySelector("span").textContent + " — illustrative portfolio still";
    document.body.classList.add("lightbox-open");
    lightbox.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lastFocus) lastFocus.focus();
  }

  function stepLightbox(delta) {
    openLightbox(galleryIndex + delta);
  }

  function scrollToId(id) {
    const target = document.querySelector(id);
    if (!target) return;
    const offset = header.offsetHeight + 12;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: top, behavior: "smooth" });
  }

  weddingDate.min = tomorrowISO();
  updateEstimate();

  document.querySelectorAll(".filter-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.getAttribute("data-filter"));
    });
  });

  galleryItems.forEach(function (item) {
    item.addEventListener("click", function () {
      openLightboxByItem(item);
    });
  });

  document.querySelectorAll(".film-open").forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter("all");
      const index = Number(button.getAttribute("data-gallery-index"));
      const item = galleryItems[index];
      if (item) openLightboxByItem(item);
    });
  });

  document.querySelectorAll(".select-package").forEach(function (button) {
    button.addEventListener("click", function () {
      packageSelect.value = button.getAttribute("data-package");
      updateEstimate();
      scrollToId("#inquire");
      weddingDate.focus();
    });
  });

  menuToggle.addEventListener("click", openDrawer);
  drawerClose.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeDrawer);
  });

  packageSelect.addEventListener("change", updateEstimate);
  form.querySelectorAll('input[name="venue"], input[name="addon"]').forEach(function (input) {
    input.addEventListener("change", updateEstimate);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;

    const pack = packageSelect.value;
    const dateValue = weddingDate.value;
    const venue = selectedVenue();
    const venueDetail = document.getElementById("venue-detail").value.trim();
    const names = document.getElementById("couple-names").value.trim();
    const email = document.getElementById("couple-email").value.trim();
    const mobile = document.getElementById("couple-mobile").value.trim();
    const notes = document.getElementById("love-story").value.trim();
    const addons = selectedAddons();

    if (!pack || !dateValue || !venueDetail || !names || !email || !mobile) {
      formError.textContent = "Please complete package, wedding date, venue, couple’s names, email, and mobile.";
      formError.hidden = false;
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formError.textContent = "Please enter a valid email address.";
      formError.hidden = false;
      return;
    }

    const chosen = new Date(dateValue + "T00:00:00");
    if (!(chosen > todayStart())) {
      formError.textContent = "Please choose a future wedding date.";
      formError.hidden = false;
      return;
    }

    const rows = [
      ["Coverage package", pack],
      ["Wedding date", dateValue],
      ["Venue / city", venue + " · " + venueDetail],
      ["Couple’s names", names],
      ["Email", email],
      ["Mobile", mobile],
      ["Add-ons", addons.length ? addons.map(function (addon) { return addon.name; }).join(", ") : "None"],
      ["Love story / notes", notes || "None"],
      ["Illustrative estimate", estimateValue.textContent]
    ];

    confirmSummary.innerHTML = rows.map(function (row) {
      return "<div><dt>" + row[0] + "</dt><dd>" + row[1] + "</dd></div>";
    }).join("");

    inquireLayout.hidden = true;
    confirmPanel.hidden = false;
    confirmPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  resetInquiry.addEventListener("click", function () {
    form.reset();
    inquireLayout.hidden = false;
    confirmPanel.hidden = true;
    weddingDate.min = tomorrowISO();
    form.querySelector('input[name="venue"][value="Metro Manila"]').checked = true;
    updateEstimate();
  });

  document.getElementById("lightbox-prev").addEventListener("click", function () {
    stepLightbox(-1);
  });
  document.getElementById("lightbox-next").addEventListener("click", function () {
    stepLightbox(1);
  });
  lightbox.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", function (event) {
    if (!lightbox.hidden) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") stepLightbox(1);
      if (event.key === "ArrowLeft") stepLightbox(-1);
    } else if (!drawer.hidden && event.key === "Escape") {
      closeDrawer();
    }
  });

  document.querySelectorAll(".faq-trigger").forEach(function (button) {
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".faq-trigger").forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        const panel = document.getElementById(other.getAttribute("aria-controls"));
        if (panel) panel.hidden = true;
      });
      if (!expanded) {
        button.setAttribute("aria-expanded", "true");
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        if (panel) panel.hidden = false;
      }
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const id = link.getAttribute("href");
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          event.preventDefault();
          scrollToId(id);
        }
      }
    });
  });
})();
