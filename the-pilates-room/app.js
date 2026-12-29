(function () {
  const SCHEDULE = {
    mon: [
      { time: "7:00", name: "Beginner Reformer", level: "beginner", format: "Reformer" },
      { time: "9:00", name: "Mat & Props", level: "beginner", format: "Mat" },
      { time: "12:00", name: "Private 1:1", level: "private", format: "Private" },
      { time: "18:00", name: "Intermediate Reformer", level: "intermediate", format: "Reformer" }
    ],
    tue: [
      { time: "7:30", name: "Intermediate Reformer", level: "intermediate", format: "Reformer" },
      { time: "10:00", name: "Prenatal & Recovery", level: "beginner", format: "Private or small group" },
      { time: "17:30", name: "Beginner Reformer", level: "beginner", format: "Reformer" }
    ],
    wed: [
      { time: "8:00", name: "Mat & Props", level: "beginner", format: "Mat" },
      { time: "11:00", name: "Duet Session", level: "private", format: "Private" },
      { time: "19:00", name: "Intermediate Reformer", level: "intermediate", format: "Reformer" }
    ],
    thu: [
      { time: "7:00", name: "Beginner Reformer", level: "beginner", format: "Reformer" },
      { time: "12:30", name: "Private Assessment", level: "private", format: "Private" },
      { time: "18:00", name: "Mat & Props", level: "beginner", format: "Mat" }
    ],
    fri: [
      { time: "7:30", name: "Intermediate Reformer", level: "intermediate", format: "Reformer" },
      { time: "9:30", name: "Beginner Reformer", level: "beginner", format: "Reformer" },
      { time: "17:00", name: "Private 1:1", level: "private", format: "Private" }
    ],
    sat: [
      { time: "8:00", name: "Beginner Reformer", level: "beginner", format: "Reformer" },
      { time: "10:00", name: "Mat & Props", level: "beginner", format: "Mat" },
      { time: "12:00", name: "Intermediate Reformer", level: "intermediate", format: "Reformer" }
    ],
    sun: [
      { time: "8:00", name: "Mat & Props", level: "beginner", format: "Mat" },
      { time: "10:00", name: "Private 1:1", level: "private", format: "Private" }
    ]
  };

  const CLASS_LABELS = {
    reformer: "Reformer Group",
    mat: "Mat & Props",
    private: "Private 1:1 / Duet",
    prenatal: "Prenatal / Recovery"
  };
  const PACKAGE_LABELS = {
    intro: "First-Timer Intro Offer",
    dropin: "Drop-In Reformer",
    pack5: "5-Class Pack",
    pack10: "10-Class Pack",
    private: "Private 1:1 Assessment"
  };

  const navToggle = document.querySelector(".nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.querySelector(".drawer-close");
  const bookingDrawer = document.getElementById("booking-drawer");
  const bookingBackdrop = document.getElementById("booking-backdrop");
  const form = document.getElementById("trial-form");
  const dateInput = document.getElementById("date");
  const formError = document.getElementById("form-error");
  const confirmCard = document.getElementById("confirm-card");
  let day = "mon";
  let level = "all";

  function tomorrowISO() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().slice(0, 10);
  }

  function openMenu() {
    drawer.hidden = false;
    backdrop.hidden = false;
    navToggle.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    drawer.hidden = true;
    backdrop.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
  }

  function openBooking(prefill) {
    bookingDrawer.hidden = false;
    bookingBackdrop.hidden = false;
    if (prefill) {
      if (prefill.classType) document.getElementById("class-type").value = prefill.classType;
      if (prefill.window) document.getElementById("time-window").value = prefill.window;
    }
    document.getElementById("class-type").focus();
  }

  function closeBooking() {
    bookingDrawer.hidden = true;
    bookingBackdrop.hidden = true;
  }

  function renderSlots() {
    const list = document.getElementById("slot-list");
    const rows = SCHEDULE[day].filter(function (slot) {
      return level === "all" || slot.level === level;
    });
    if (!rows.length) {
      list.innerHTML = "<li>No sample classes match this level on the selected day.</li>";
      return;
    }
    list.innerHTML = rows.map(function (slot) {
      const windowName = Number(slot.time.split(":")[0]) < 11 ? "morning" : Number(slot.time.split(":")[0]) < 16 ? "midday" : "evening";
      const classType = slot.format.indexOf("Private") !== -1 ? "private" : slot.format === "Mat" ? "mat" : "reformer";
      return "<li><strong>" + slot.time + "</strong><span>" + slot.name + " · " + slot.format + "</span><button type=\"button\" data-class=\"" + classType + "\" data-window=\"" + windowName + "\">Book</button></li>";
    }).join("");
    list.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openBooking({ classType: btn.dataset.class, window: btn.dataset.window });
      });
    });
  }

  navToggle.addEventListener("click", function () {
    if (drawer.hidden) openMenu();
    else closeMenu();
  });
  drawerClose.addEventListener("click", closeMenu);
  backdrop.addEventListener("click", closeMenu);
  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.getElementById("open-booking").addEventListener("click", function () {
    openBooking();
  });
  document.querySelectorAll("[data-open-booking]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openBooking();
    });
  });
  document.getElementById("close-booking").addEventListener("click", closeBooking);
  bookingBackdrop.addEventListener("click", closeBooking);
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeBooking();
      closeMenu();
    }
  });

  document.querySelectorAll(".day-tab").forEach(function (btn) {
    btn.addEventListener("click", function () {
      day = btn.dataset.day;
      document.querySelectorAll(".day-tab").forEach(function (other) {
        const on = other === btn;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-selected", on ? "true" : "false");
      });
      renderSlots();
    });
  });

  document.querySelectorAll(".level-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      level = btn.dataset.level;
      document.querySelectorAll(".level-btn").forEach(function (other) {
        const on = other === btn;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-pressed", on ? "true" : "false");
      });
      renderSlots();
    });
  });

  dateInput.min = tomorrowISO();

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;
    const name = document.getElementById("client-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    if (!document.getElementById("class-type").value || !document.getElementById("package").value || !dateInput.value || !document.getElementById("time-window").value || !document.getElementById("experience").value || !name || !contact) {
      formError.hidden = false;
      formError.textContent = "Please complete class, package, date, window, experience, name, and contact.";
      return;
    }
    if (dateInput.value < tomorrowISO()) {
      formError.hidden = false;
      formError.textContent = "Please choose a future date.";
      return;
    }
    document.getElementById("confirm-summary").innerHTML =
      "<div><dt>Class</dt><dd>" + CLASS_LABELS[document.getElementById("class-type").value] + "</dd></div>" +
      "<div><dt>Package</dt><dd>" + PACKAGE_LABELS[document.getElementById("package").value] + "</dd></div>" +
      "<div><dt>Date</dt><dd>" + dateInput.value + "</dd></div>" +
      "<div><dt>Name</dt><dd>" + name + "</dd></div>";
    form.hidden = true;
    confirmCard.hidden = false;
  });

  document.getElementById("book-another").addEventListener("click", function () {
    form.reset();
    form.hidden = false;
    confirmCard.hidden = true;
  });

  renderSlots();
})();
