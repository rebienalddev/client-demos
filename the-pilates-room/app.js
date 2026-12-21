(function () {
  const menuToggle = document.getElementById("nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const classCards = document.querySelectorAll(".class-card");
  const filterEmpty = document.getElementById("filter-empty");
  const form = document.getElementById("trial-form");
  const confirmCard = document.getElementById("confirm-card");
  const confirmSummary = document.getElementById("confirm-summary");
  const bookAnother = document.getElementById("book-another");
  const classSelect = document.getElementById("class-type");
  const packageSelect = document.getElementById("package");
  const dateInput = document.getElementById("date");
  const dayTabs = document.querySelectorAll(".day-tab");
  const scheduleBody = document.getElementById("schedule-body");
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");

  const CLASS_LABELS = {
    reformer: "Reformer Group",
    mat: "Mat & Props",
    private: "Private 1:1 / Duet",
    prenatal: "Prenatal / Recovery",
  };

  const PACKAGE_LABELS = {
    intro: "First-Timer Intro Offer",
    dropin: "Drop-In Reformer",
    pack5: "5-Class Pack",
    pack10: "10-Class Pack",
    private: "Private 1:1 Assessment",
  };

  const WINDOW_LABELS = {
    morning: "Morning",
    midday: "Midday",
    evening: "Evening",
  };

  const EXPERIENCE_LABELS = {
    "first-time": "First-Time",
    beginner: "Beginner",
    intermediate: "Intermediate",
  };

  const SCHEDULE = {
    mon: [
      ["7:00 AM", "Beginner Reformer Group", "Reformer · 50 min"],
      ["9:00 AM", "Private 1:1 Session", "Private · 55 min"],
      ["12:00 PM", "Mat & Props", "Mat · 50 min"],
      ["6:00 PM", "Intermediate Reformer Group", "Reformer · 55 min"],
    ],
    tue: [
      ["7:30 AM", "Intermediate Reformer Group", "Reformer · 55 min"],
      ["10:00 AM", "Prenatal & Recovery", "Private / small group · 50 min"],
      ["1:00 PM", "Duet Session", "Private · 55 min"],
      ["6:30 PM", "Beginner Reformer Group", "Reformer · 50 min"],
    ],
    wed: [
      ["7:00 AM", "Beginner Reformer Group", "Reformer · 50 min"],
      ["11:00 AM", "Mat & Props", "Mat · 50 min"],
      ["4:00 PM", "Private 1:1 Assessment", "Private · 55 min"],
      ["7:00 PM", "Intermediate Reformer Group", "Reformer · 55 min"],
    ],
    thu: [
      ["7:00 AM", "Intermediate Reformer Group", "Reformer · 55 min"],
      ["9:30 AM", "Prenatal & Recovery", "Private / small group · 50 min"],
      ["12:30 PM", "Beginner Reformer Group", "Reformer · 50 min"],
      ["6:00 PM", "Mat & Props", "Mat · 50 min"],
    ],
    fri: [
      ["7:30 AM", "Beginner Reformer Group", "Reformer · 50 min"],
      ["10:00 AM", "Duet Session", "Private · 55 min"],
      ["1:00 PM", "Private 1:1 Session", "Private · 55 min"],
      ["5:30 PM", "Intermediate Reformer Group", "Reformer · 55 min"],
    ],
    sat: [
      ["8:00 AM", "Beginner Reformer Group", "Reformer · 50 min"],
      ["9:30 AM", "Mat & Props", "Mat · 50 min"],
      ["11:00 AM", "Intermediate Reformer Group", "Reformer · 55 min"],
      ["1:00 PM", "Prenatal & Recovery", "Private / small group · 50 min"],
    ],
    sun: [
      ["8:00 AM", "Mat & Props", "Mat · 50 min"],
      ["9:30 AM", "Beginner Reformer Group", "Reformer · 50 min"],
      ["11:00 AM", "Private 1:1 Session", "Private · 55 min"],
    ],
  };

  const gallery = [
    {
      src: "https://images.unsplash.com/photo-1747238415033-b74eec07eb59?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative reformer session in an arched studio",
      caption: "Reformer studio — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1747239069226-55382c570116?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative reformer straps and carriage work",
      caption: "Reformer detail — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative sunlit mat pilates class",
      caption: "Mat class — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1678985854460-94df3afe13f4?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative stretch in a wood-lined studio",
      caption: "Studio stretch — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative rolled yoga mats stored on studio shelves",
      caption: "Studio detail — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative sunlit lounge with plants and pale walls",
      caption: "Quiet interior — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative mat pilates practice",
      caption: "Mat practice — illustrative concept photography",
    },
    {
      src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative calm interior with plants and natural light",
      caption: "Natural-light interior — illustrative concept photography",
    },
  ];

  let galleryIndex = 0;
  let lastFocus = null;

  function isoDate(date) {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return yyyy + "-" + mm + "-" + dd;
  }

  function tomorrowISO() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return isoDate(date);
  }

  dateInput.min = tomorrowISO();

  function openDrawer() {
    drawer.hidden = false;
    drawer.setAttribute("aria-hidden", "false");
    backdrop.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-open");
    drawerClose.focus();
  }

  function closeDrawer() {
    drawer.hidden = true;
    drawer.setAttribute("aria-hidden", "true");
    backdrop.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  }

  menuToggle.addEventListener("click", function () {
    if (drawer.hidden) openDrawer();
    else closeDrawer();
  });

  drawerClose.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeDrawer);
  });

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter");
      filterButtons.forEach(function (other) {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
      });

      let visible = 0;
      classCards.forEach(function (card) {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !match;
        if (match) visible += 1;
      });
      filterEmpty.hidden = visible > 0;
    });
  });

  function renderSchedule(day) {
    const rows = SCHEDULE[day] || [];
    scheduleBody.innerHTML = rows
      .map(function (row) {
        return "<tr><td>" + row[0] + "</td><td>" + row[1] + "</td><td>" + row[2] + "</td></tr>";
      })
      .join("");
  }

  dayTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      dayTabs.forEach(function (other) {
        const active = other === tab;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
      });
      renderSchedule(tab.getAttribute("data-day"));
    });
  });

  renderSchedule("mon");

  function scrollToTrial() {
    document.getElementById("trial").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.querySelectorAll(".book-class").forEach(function (button) {
    button.addEventListener("click", function () {
      classSelect.value = button.getAttribute("data-class");
      scrollToTrial();
      classSelect.focus();
    });
  });

  document.querySelectorAll(".select-package").forEach(function (button) {
    button.addEventListener("click", function () {
      packageSelect.value = button.getAttribute("data-package");
      if (button.getAttribute("data-package") === "private") {
        classSelect.value = "private";
      }
      scrollToTrial();
      packageSelect.focus();
    });
  });

  function isFutureDate(value) {
    if (!value) return false;
    return value >= tomorrowISO();
  }

  function isContactValid(value) {
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phone = /^[+\d][\d\s()-]{7,}$/;
    return email.test(value) || phone.test(value);
  }

  function showError(message) {
    const error = document.getElementById("form-error");
    error.hidden = false;
    error.textContent = message;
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
    document.getElementById("form-error").hidden = true;

    const classType = classSelect.value;
    const pack = packageSelect.value;
    const date = dateInput.value;
    const windowValue = document.getElementById("time-window").value;
    const experience = document.getElementById("experience").value;
    const name = document.getElementById("client-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const notes = document.getElementById("notes").value.trim();

    if (!classType) {
      showError("Please choose a class type.");
      classSelect.focus();
      return;
    }
    if (!pack) {
      showError("Please choose a package.");
      packageSelect.focus();
      return;
    }
    if (!isFutureDate(date)) {
      showError("Please choose a future date for the trial session.");
      dateInput.focus();
      return;
    }
    if (!windowValue) {
      showError("Please choose a time window.");
      document.getElementById("time-window").focus();
      return;
    }
    if (!experience) {
      showError("Please choose a Pilates experience level.");
      document.getElementById("experience").focus();
      return;
    }
    if (!name) {
      showError("Please enter the client name.");
      document.getElementById("client-name").focus();
      return;
    }
    if (!isContactValid(contact)) {
      showError("Please enter a valid mobile number or email.");
      document.getElementById("contact").focus();
      return;
    }

    const rows = [
      ["Class type", CLASS_LABELS[classType]],
      ["Package", PACKAGE_LABELS[pack]],
      ["Preferred date", date],
      ["Time window", WINDOW_LABELS[windowValue]],
      ["Experience", EXPERIENCE_LABELS[experience]],
      ["Client", name],
      ["Contact", contact],
      ["Notes", notes || "None provided"],
    ];

    confirmSummary.innerHTML = rows
      .map(function (row) {
        return "<div><dt>" + escapeHtml(row[0]) + "</dt><dd>" + escapeHtml(row[1]) + "</dd></div>";
      })
      .join("");

    form.hidden = true;
    confirmCard.hidden = false;
    document.getElementById("trial-aside").hidden = true;
    confirmCard.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  bookAnother.addEventListener("click", function () {
    form.reset();
    dateInput.min = tomorrowISO();
    confirmCard.hidden = true;
    form.hidden = false;
    document.getElementById("trial-aside").hidden = false;
    classSelect.focus();
  });

  faqTriggers.forEach(function (button) {
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      button.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });

  function showGallery(index) {
    galleryIndex = (index + gallery.length) % gallery.length;
    const item = gallery[galleryIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  }

  function openLightbox(index) {
    lastFocus = document.activeElement;
    showGallery(index);
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightbox.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lastFocus) lastFocus.focus();
  }

  galleryItems.forEach(function (item) {
    item.addEventListener("click", function () {
      openLightbox(Number(item.getAttribute("data-index")));
    });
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
    if (!lightbox.hidden) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showGallery(galleryIndex - 1);
      if (event.key === "ArrowRight") showGallery(galleryIndex + 1);
    } else if (!drawer.hidden && event.key === "Escape") {
      closeDrawer();
    }
  });
})();
