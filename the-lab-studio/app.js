(function () {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const schedule = {
    bgc: [
      { day: "Mon", time: "06:30", name: "Boxing Fundamentals", discipline: "boxing", level: "Beginner" },
      { day: "Mon", time: "19:15", name: "Muay Thai Pads", discipline: "muay-thai", level: "All levels" },
      { day: "Tue", time: "07:30", name: "No-Gi Open Mat", discipline: "jiu-jitsu", level: "All levels" },
      { day: "Wed", time: "18:00", name: "Boxing Sparring Prep", discipline: "boxing", level: "Intermediate" },
      { day: "Thu", time: "09:00", name: "Muay Thai Clinch", discipline: "muay-thai", level: "Intermediate" },
      { day: "Fri", time: "19:15", name: "Gi Fundamentals", discipline: "jiu-jitsu", level: "Beginner" },
      { day: "Sat", time: "10:00", name: "Open Gym Conditioning", discipline: "boxing", level: "All levels" },
      { day: "Sun", time: "09:30", name: "Beginner Muay Thai", discipline: "muay-thai", level: "First-Timer" }
    ],
    makati: [
      { day: "Mon", time: "07:30", name: "Muay Thai Fundamentals", discipline: "muay-thai", level: "Beginner" },
      { day: "Tue", time: "18:00", name: "Boxing Combinations", discipline: "boxing", level: "All levels" },
      { day: "Wed", time: "06:30", name: "Gi Drilling", discipline: "jiu-jitsu", level: "All levels" },
      { day: "Thu", time: "19:15", name: "No-Gi Positional", discipline: "jiu-jitsu", level: "Intermediate" },
      { day: "Fri", time: "09:00", name: "Boxing Footwork", discipline: "boxing", level: "Beginner" },
      { day: "Sat", time: "11:00", name: "Muay Thai Sparring Prep", discipline: "muay-thai", level: "Intermediate" },
      { day: "Sun", time: "10:30", name: "Open Mat", discipline: "jiu-jitsu", level: "All levels" }
    ],
    pasig: [
      { day: "Mon", time: "18:00", name: "Boxing Beginners", discipline: "boxing", level: "First-Timer" },
      { day: "Tue", time: "19:15", name: "Muay Thai Bags", discipline: "muay-thai", level: "All levels" },
      { day: "Wed", time: "07:30", name: "Gi Fundamentals", discipline: "jiu-jitsu", level: "Beginner" },
      { day: "Thu", time: "18:00", name: "Boxing Conditioning", discipline: "boxing", level: "All levels" },
      { day: "Fri", time: "20:15", name: "No-Gi Beginners", discipline: "jiu-jitsu", level: "Beginner" },
      { day: "Sat", time: "09:00", name: "Muay Thai Pads", discipline: "muay-thai", level: "All levels" },
      { day: "Sun", time: "10:00", name: "Open Gym", discipline: "boxing", level: "All levels" }
    ]
  };

  let branch = "bgc";
  let discipline = "all";
  const grid = document.getElementById("week-grid");

  function render() {
    const classes = schedule[branch].filter((item) => discipline === "all" || item.discipline === discipline);
    document.getElementById("schedule-count").textContent = "Showing " + classes.length + " sample classes";
    document.getElementById("schedule-empty").hidden = classes.length > 0;
    grid.innerHTML = days.map((day) => {
      const items = classes.filter((item) => item.day === day);
      return `<div class="day-col"><h3>${day}</h3>${items.map((item) => `<button class="class-chip" type="button" data-branch="${branch.toUpperCase()}" data-discipline="${item.name}" data-time="${item.time}"><strong>${item.time}</strong> ${item.name}<small>${item.level}</small></button>`).join("") || "<small>No sample class</small>"}</div>`;
    }).join("");
    grid.querySelectorAll(".class-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.getElementById("trial-time").value = chip.dataset.time;
        document.getElementById("trial").scrollIntoView({ behavior: "smooth" });
      });
    });
  }
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      branch = btn.dataset.branch;
      document.querySelectorAll(".tab-btn").forEach((item) => item.classList.toggle("is-active", item === btn));
      render();
    });
  });
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      discipline = btn.dataset.discipline;
      document.querySelectorAll(".filter-btn").forEach((item) => item.classList.toggle("is-active", item === btn));
      render();
    });
  });
  render();

  document.querySelectorAll(".choose-plan").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("trial-plan").value = btn.dataset.plan;
      document.getElementById("trial").scrollIntoView({ behavior: "smooth" });
    });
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

  const form = document.getElementById("trial-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = document.getElementById("form-error");
    error.hidden = true;
    if (!form["trial-branch"].value || !form["trial-discipline"].value || !form["trial-level"].value || !form["trial-date"].value || !form["trial-time"].value || !form["trial-name"].value.trim() || !form["trial-contact"].value.trim()) {
      error.hidden = false;
      error.textContent = "Please complete branch, discipline, level, date, time, name, and contact.";
      return;
    }
    const summary = document.getElementById("confirm-summary");
    summary.innerHTML = "";
    [["Branch", form["trial-branch"].value], ["Discipline", form["trial-discipline"].value], ["Date", form["trial-date"].value + " · " + form["trial-time"].value], ["Name", form["trial-name"].value.trim()]].forEach(([k, v]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = k;
      dd.textContent = v;
      summary.append(dt, dd);
    });
    form.hidden = true;
    document.getElementById("confirm-card").hidden = false;
  });
  document.getElementById("book-another").addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    document.getElementById("confirm-card").hidden = true;
  });
})();
