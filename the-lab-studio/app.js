(function () {
  const SCHEDULE = {
    bgc: [
      { day: "Mon", time: "06:30", name: "Boxing Fundamentals", discipline: "boxing", label: "Boxing", level: "Beginner" },
      { day: "Mon", time: "12:00", name: "Lunchtime Muay Thai", discipline: "muay-thai", label: "Muay Thai", level: "All levels" },
      { day: "Mon", time: "18:00", name: "BJJ Gi Fundamentals", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "Beginner" },
      { day: "Mon", time: "19:15", name: "Boxing Conditioning", discipline: "boxing", label: "Boxing", level: "Intermediate" },
      { day: "Tue", time: "07:30", name: "Muay Thai Pads", discipline: "muay-thai", label: "Muay Thai", level: "Beginner" },
      { day: "Tue", time: "18:00", name: "No-Gi Open Mat Prep", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "Intermediate" },
      { day: "Tue", time: "19:15", name: "Boxing Sparring Lab", discipline: "boxing", label: "Boxing", level: "Advanced" },
      { day: "Wed", time: "06:30", name: "Boxing Footwork", discipline: "boxing", label: "Boxing", level: "All levels" },
      { day: "Wed", time: "12:00", name: "Muay Thai Clinch", discipline: "muay-thai", label: "Muay Thai", level: "Intermediate" },
      { day: "Wed", time: "18:00", name: "BJJ Gi Drilling", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "All levels" },
      { day: "Wed", time: "20:15", name: "Muay Thai Conditioning", discipline: "muay-thai", label: "Muay Thai", level: "All levels" },
      { day: "Thu", time: "07:30", name: "Boxing Combinations", discipline: "boxing", label: "Boxing", level: "Intermediate" },
      { day: "Thu", time: "18:00", name: "Muay Thai Fundamentals", discipline: "muay-thai", label: "Muay Thai", level: "Beginner" },
      { day: "Thu", time: "19:15", name: "No-Gi Fundamentals", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "Beginner" },
      { day: "Fri", time: "06:30", name: "Boxing Bags & Pads", discipline: "boxing", label: "Boxing", level: "All levels" },
      { day: "Fri", time: "12:00", name: "BJJ Gi Open Mat", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "All levels" },
      { day: "Fri", time: "18:00", name: "Muay Thai Sparring Lab", discipline: "muay-thai", label: "Muay Thai", level: "Advanced" },
      { day: "Sat", time: "09:00", name: "Weekend Boxing", discipline: "boxing", label: "Boxing", level: "Beginner" },
      { day: "Sat", time: "10:30", name: "Weekend Muay Thai", discipline: "muay-thai", label: "Muay Thai", level: "All levels" },
      { day: "Sat", time: "12:00", name: "Weekend BJJ Gi", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "All levels" },
      { day: "Sun", time: "10:00", name: "Sunday Skills Mix", discipline: "boxing", label: "Boxing", level: "All levels" }
    ],
    makati: [
      { day: "Mon", time: "07:30", name: "Makati Boxing Start", discipline: "boxing", label: "Boxing", level: "Beginner" },
      { day: "Mon", time: "18:00", name: "Muay Thai After Work", discipline: "muay-thai", label: "Muay Thai", level: "All levels" },
      { day: "Mon", time: "19:15", name: "BJJ No-Gi", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "Intermediate" },
      { day: "Tue", time: "06:30", name: "Boxing Pads", discipline: "boxing", label: "Boxing", level: "All levels" },
      { day: "Tue", time: "12:00", name: "Lunch BJJ Gi", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "Beginner" },
      { day: "Tue", time: "18:00", name: "Muay Thai Fundamentals", discipline: "muay-thai", label: "Muay Thai", level: "Beginner" },
      { day: "Wed", time: "07:30", name: "Boxing Defense", discipline: "boxing", label: "Boxing", level: "Intermediate" },
      { day: "Wed", time: "18:00", name: "BJJ Gi Fundamentals", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "Beginner" },
      { day: "Wed", time: "19:15", name: "Muay Thai Pads", discipline: "muay-thai", label: "Muay Thai", level: "Intermediate" },
      { day: "Thu", time: "06:30", name: "Muay Thai Conditioning", discipline: "muay-thai", label: "Muay Thai", level: "All levels" },
      { day: "Thu", time: "18:00", name: "Boxing Combinations", discipline: "boxing", label: "Boxing", level: "All levels" },
      { day: "Thu", time: "20:15", name: "BJJ Open Mat", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "All levels" },
      { day: "Fri", time: "07:30", name: "Boxing Fundamentals", discipline: "boxing", label: "Boxing", level: "Beginner" },
      { day: "Fri", time: "18:00", name: "Muay Thai Clinch", discipline: "muay-thai", label: "Muay Thai", level: "Intermediate" },
      { day: "Fri", time: "19:15", name: "No-Gi Drilling", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "Intermediate" },
      { day: "Sat", time: "09:30", name: "Saturday Boxing", discipline: "boxing", label: "Boxing", level: "All levels" },
      { day: "Sat", time: "11:00", name: "Saturday BJJ Gi", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "All levels" },
      { day: "Sun", time: "10:00", name: "Sunday Muay Thai", discipline: "muay-thai", label: "Muay Thai", level: "Beginner" }
    ],
    pasig: [
      { day: "Mon", time: "06:30", name: "Pasig Boxing Fundamentals", discipline: "boxing", label: "Boxing", level: "Beginner" },
      { day: "Mon", time: "18:00", name: "Muay Thai Pads", discipline: "muay-thai", label: "Muay Thai", level: "All levels" },
      { day: "Mon", time: "19:15", name: "BJJ Gi Start", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "Beginner" },
      { day: "Tue", time: "07:30", name: "Boxing Conditioning", discipline: "boxing", label: "Boxing", level: "Intermediate" },
      { day: "Tue", time: "12:00", name: "Lunch Muay Thai", discipline: "muay-thai", label: "Muay Thai", level: "Beginner" },
      { day: "Tue", time: "18:00", name: "No-Gi Fundamentals", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "Beginner" },
      { day: "Wed", time: "06:30", name: "Muay Thai Fundamentals", discipline: "muay-thai", label: "Muay Thai", level: "Beginner" },
      { day: "Wed", time: "18:00", name: "Boxing Combinations", discipline: "boxing", label: "Boxing", level: "All levels" },
      { day: "Wed", time: "19:15", name: "BJJ Gi Drilling", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "Intermediate" },
      { day: "Thu", time: "07:30", name: "Boxing Bags", discipline: "boxing", label: "Boxing", level: "All levels" },
      { day: "Thu", time: "18:00", name: "Muay Thai Clinch", discipline: "muay-thai", label: "Muay Thai", level: "Intermediate" },
      { day: "Thu", time: "20:15", name: "BJJ Open Mat", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "All levels" },
      { day: "Fri", time: "06:30", name: "Boxing Fundamentals", discipline: "boxing", label: "Boxing", level: "Beginner" },
      { day: "Fri", time: "18:00", name: "Muay Thai Sparring Lab", discipline: "muay-thai", label: "Muay Thai", level: "Advanced" },
      { day: "Fri", time: "19:15", name: "No-Gi Rounds", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "Intermediate" },
      { day: "Sat", time: "09:00", name: "Saturday Muay Thai", discipline: "muay-thai", label: "Muay Thai", level: "All levels" },
      { day: "Sat", time: "10:30", name: "Saturday Boxing", discipline: "boxing", label: "Boxing", level: "Beginner" },
      { day: "Sun", time: "10:00", name: "Sunday BJJ Gi", discipline: "jiu-jitsu", label: "Jiu-Jitsu", level: "All levels" }
    ]
  };

  const BRANCH_LABELS = {
    bgc: "The Lab BGC",
    makati: "The Lab Makati",
    pasig: "The Lab Pasig"
  };

  const DISCIPLINE_LABELS = {
    boxing: "Boxing",
    "muay-thai": "Muay Thai",
    "jiu-jitsu": "Jiu-Jitsu"
  };

  const navToggle = document.getElementById("nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const scheduleBody = document.getElementById("schedule-body");
  const scheduleEmpty = document.getElementById("schedule-empty");
  const scheduleCount = document.getElementById("schedule-count");
  const scheduleBranchLabel = document.getElementById("schedule-branch-label");
  const schedulePanel = document.getElementById("schedule-panel");
  const form = document.getElementById("trial-form");
  const confirmCard = document.getElementById("confirm-card");
  const confirmSummary = document.getElementById("confirm-summary");
  const bookAnother = document.getElementById("book-another");
  const formError = document.getElementById("form-error");
  const dateInput = document.getElementById("trial-date");

  let activeBranch = "bgc";
  let activeDiscipline = "all";

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const minDate = yyyy + "-" + mm + "-" + dd;
  dateInput.min = minDate;

  function openDrawer() {
    drawer.hidden = false;
    backdrop.hidden = false;
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    drawer.hidden = true;
    backdrop.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  navToggle.addEventListener("click", function () {
    if (drawer.hidden) openDrawer();
    else closeDrawer();
  });
  drawerClose.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeDrawer);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !drawer.hidden) closeDrawer();
  });

  function renderSchedule() {
    const rows = (SCHEDULE[activeBranch] || []).filter(function (item) {
      return activeDiscipline === "all" || item.discipline === activeDiscipline;
    });

    scheduleBody.innerHTML = "";
    rows.forEach(function (item) {
      const tr = document.createElement("tr");
      tr.innerHTML =
        "<td>" + item.day + "</td>" +
        "<td>" + item.time + "</td>" +
        "<td>" + item.name + "</td>" +
        "<td>" + item.label + "</td>" +
        "<td>" + item.level + "</td>" +
        "<td><button type=\"button\" class=\"reserve-btn\">Reserve Trial</button></td>";
      tr.querySelector(".reserve-btn").addEventListener("click", function () {
        prefillTrial({
          branch: activeBranch === "bgc" ? "BGC" : activeBranch === "makati" ? "Makati" : "Pasig",
          discipline: DISCIPLINE_LABELS[item.discipline],
          time: item.time,
          notes: "Reserved from sample schedule: " + item.name + " · " + item.day + " " + item.time
        });
      });
      scheduleBody.appendChild(tr);
    });

    scheduleEmpty.hidden = rows.length !== 0;
    scheduleCount.textContent = rows.length + " sample class" + (rows.length === 1 ? "" : "es");
    scheduleBranchLabel.textContent = BRANCH_LABELS[activeBranch] + " · Illustrative weekly timetable";
  }

  tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeBranch = button.getAttribute("data-branch");
      tabButtons.forEach(function (other) {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
      });
      schedulePanel.setAttribute("aria-labelledby", button.id);
      renderSchedule();
    });
  });

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeDiscipline = button.getAttribute("data-discipline");
      filterButtons.forEach(function (other) {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      renderSchedule();
    });
  });

  function prefillTrial(values) {
    if (values.branch) document.getElementById("trial-branch").value = values.branch;
    if (values.discipline) document.getElementById("trial-discipline").value = values.discipline;
    if (values.time) document.getElementById("trial-time").value = values.time;
    if (values.notes) {
      const notes = document.getElementById("trial-notes");
      notes.value = values.notes;
    }
    confirmCard.hidden = true;
    form.hidden = false;
    document.getElementById("trial").scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("trial-name").focus();
  }

  document.querySelectorAll(".choose-plan").forEach(function (button) {
    button.addEventListener("click", function () {
      prefillTrial({
        notes: "Interested in sample plan: " + button.getAttribute("data-plan")
      });
    });
  });

  function isFutureOrToday(value) {
    return value >= minDate;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function validContact(value) {
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobile = /^(\+?63|0)?9\d{9}$|^[\d+\-\s()]{7,}$/;
    return email.test(value) || mobile.test(value.replace(/\s+/g, ""));
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;

    const data = {
      branch: document.getElementById("trial-branch").value,
      discipline: document.getElementById("trial-discipline").value,
      level: document.getElementById("trial-level").value,
      date: document.getElementById("trial-date").value,
      time: document.getElementById("trial-time").value,
      name: document.getElementById("trial-name").value.trim(),
      contact: document.getElementById("trial-contact").value.trim(),
      notes: document.getElementById("trial-notes").value.trim()
    };

    if (!data.branch || !data.discipline || !data.level || !data.date || !data.time || !data.name || !data.contact) {
      formError.textContent = "Please complete every required field before requesting a trial.";
      formError.hidden = false;
      return;
    }

    if (!isFutureOrToday(data.date)) {
      formError.textContent = "Preferred date must be today or a future date.";
      formError.hidden = false;
      return;
    }

    if (!validContact(data.contact)) {
      formError.textContent = "Enter a valid mobile number or email address.";
      formError.hidden = false;
      return;
    }

    const rows = [
      ["Branch", data.branch],
      ["Discipline", data.discipline],
      ["Experience", data.level],
      ["Date", data.date],
      ["Time slot", data.time],
      ["Name", data.name],
      ["Contact", data.contact],
      ["Notes", data.notes || "None"]
    ];

    confirmSummary.innerHTML = rows.map(function (row) {
      return "<div><dt>" + escapeHtml(row[0]) + "</dt><dd>" + escapeHtml(row[1]) + "</dd></div>";
    }).join("");

    form.hidden = true;
    confirmCard.hidden = false;
    confirmCard.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  bookAnother.addEventListener("click", function () {
    form.reset();
    dateInput.min = minDate;
    confirmCard.hidden = true;
    form.hidden = false;
    formError.hidden = true;
  });

  document.querySelectorAll(".faq-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      button.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });

  renderSchedule();
})();
