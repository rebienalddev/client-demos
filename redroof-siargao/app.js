(function () {
  const VILLAS = {
    "palm-garden": { name: "Palm Garden Room", peak: 4900, low: 3900, capacity: 2 },
    "coconut-shade": { name: "Coconut Shade Bungalow", peak: 5800, low: 4600, capacity: 3 },
    "redroof-pool": { name: "Redroof Pool Villa", peak: 9200, low: 7400, capacity: 4 },
    "terrace-pool": { name: "Terrace Pool Suite", peak: 7800, low: 6200, capacity: 3 },
    "family-wing": { name: "Family Wing", peak: 15800, low: 12600, capacity: 8 },
    "entire-villa": { name: "Entire Redroof Villa", peak: 36500, low: 29200, capacity: 16 },
  };
  const ADDONS = {
    "airport-van": { name: "Sayak Airport Van Transfer", amount: 1800, perNight: false, perGuest: false },
    motorbike: { name: "Motorbike Rental", amount: 450, perNight: true, perGuest: false },
    "surf-lesson": { name: "Surf Lesson", amount: 1500, perNight: false, perGuest: true },
  };
  const FORECAST = {
    today: { swell: "4–6 ft · mid tide rising", tide: "High 6:40 AM · Low 12:55 PM", wind: "ENE 8 kt · offshore sample", window: "Dawn patrol looks cleaner" },
    tomorrow: { swell: "3–5 ft · high tide morning", tide: "High 7:25 AM · Low 1:40 PM", wind: "E 10 kt · light sample", window: "Late morning still rideable" },
    weekend: { swell: "5–7 ft · dropping tide", tide: "High 8:10 AM · Low 2:20 PM", wind: "NE 12 kt · sample gusts", window: "Experienced surfers only" },
  };

  const peso = (n) => "₱" + Math.round(n).toLocaleString("en-PH");
  let season = "peak";

  const toggle = document.querySelector(".nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  function setDrawer(open) {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.hidden = !open;
    backdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle.addEventListener("click", () => setDrawer(drawer.hidden));
  document.querySelector(".drawer-close").addEventListener("click", () => setDrawer(false));
  backdrop.addEventListener("click", () => setDrawer(false));
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

  document.querySelectorAll(".surf-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".surf-tab").forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      const data = FORECAST[tab.dataset.day];
      document.getElementById("surf-swell").textContent = data.swell;
      document.getElementById("surf-tide").textContent = data.tide;
      document.getElementById("surf-wind").textContent = data.wind;
      document.getElementById("surf-window").textContent = data.window;
    });
  });

  function applySeason(next) {
    season = next;
    document.querySelectorAll(".season-btn").forEach((btn) => {
      const on = btn.dataset.season === season;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    document.getElementById("season-select").value = season;
    document.querySelectorAll(".villa-card").forEach((card) => {
      const villa = VILLAS[card.dataset.villa];
      card.querySelector("[data-rate]").textContent = peso(villa[season]);
    });
    updateEstimate();
  }
  document.querySelectorAll(".season-btn").forEach((btn) => btn.addEventListener("click", () => applySeason(btn.dataset.season)));

  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      let shown = 0;
      document.querySelectorAll(".villa-card").forEach((card) => {
        const match = btn.dataset.filter === "all" || card.dataset.category === btn.dataset.filter;
        card.hidden = !match;
        if (match) shown += 1;
      });
      document.getElementById("filter-empty").hidden = shown > 0;
    });
  });

  document.querySelectorAll(".select-villa").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("villa-select").value = btn.dataset.villa;
      updateEstimate();
      document.getElementById("book").scrollIntoView({ behavior: "smooth" });
    });
  });

  function nightsBetween(a, b) {
    return Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 86400000);
  }
  function seasonFromDate(value) {
    if (!value) return season;
    const month = Number(value.slice(5, 7));
    return month === 12 || month <= 5 ? "peak" : "low";
  }

  function updateEstimate() {
    const villaId = document.getElementById("villa-select").value;
    const cin = document.getElementById("check-in").value;
    const cout = document.getElementById("check-out").value;
    const guests = Number(document.getElementById("guests").value) || 1;
    const nightsEl = document.getElementById("nights-value");
    const totalEl = document.getElementById("total-value");
    const saveEl = document.getElementById("savings-value");
    if (!villaId || !cin || !cout) {
      nightsEl.textContent = "—";
      totalEl.textContent = "Select dates and a villa";
      saveEl.textContent = "Direct-booking savings appear after a villa and dates are set.";
      return 0;
    }
    const nights = nightsBetween(cin, cout);
    if (nights < 1) {
      nightsEl.textContent = "—";
      totalEl.textContent = "Check-out must be after check-in";
      return 0;
    }
    const stay = VILLAS[villaId][season] * nights;
    let extras = 0;
    document.querySelectorAll("[data-addon]").forEach((box) => {
      if (!box.checked) return;
      const add = ADDONS[box.dataset.addon];
      extras += add.amount * (add.perNight ? nights : 1) * (add.perGuest ? guests : 1);
    });
    const total = stay + extras;
    nightsEl.textContent = String(nights);
    totalEl.textContent = peso(total) + " sample";
    saveEl.textContent = "Illustrative 12% direct-booking savings on the villa stay: " + peso(stay * 0.12);
    return total;
  }

  document.getElementById("check-in").addEventListener("change", () => {
    applySeason(seasonFromDate(document.getElementById("check-in").value));
  });
  ["villa-select", "season-select", "check-out", "guests"].forEach((id) => {
    document.getElementById(id).addEventListener("change", () => {
      if (id === "season-select") applySeason(document.getElementById("season-select").value);
      else updateEstimate();
    });
  });
  document.querySelectorAll("[data-addon]").forEach((box) => box.addEventListener("change", updateEstimate));

  const form = document.getElementById("booking-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("form-error");
    err.hidden = true;
    const villaId = document.getElementById("villa-select").value;
    const cin = document.getElementById("check-in").value;
    const cout = document.getElementById("check-out").value;
    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const guests = Number(document.getElementById("guests").value);
    if (!villaId || !cin || !cout || !name || !contact) {
      err.hidden = false;
      err.textContent = "Please complete villa, dates, name, and contact.";
      return;
    }
    if (nightsBetween(cin, cout) < 1) {
      err.hidden = false;
      err.textContent = "Check-out must be after check-in.";
      return;
    }
    if (guests > VILLAS[villaId].capacity) {
      err.hidden = false;
      err.textContent = "Guest count exceeds the sample occupancy for this villa.";
      return;
    }
    const total = updateEstimate();
    const details = document.getElementById("confirm-details");
    details.innerHTML = "";
    [["Villa", VILLAS[villaId].name], ["Season", season], ["Dates", cin + " to " + cout], ["Guests", String(guests)], ["Name", name], ["Contact", contact], ["Sample total", peso(total)]].forEach(([k, v]) => {
      details.insertAdjacentHTML("beforeend", "<dt>" + k + "</dt><dd>" + v + "</dd>");
    });
    form.hidden = true;
    document.getElementById("confirm-card").hidden = false;
  });
  document.getElementById("reset-form").addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    document.getElementById("confirm-card").hidden = true;
    applySeason("peak");
  });

  document.querySelectorAll(".faq-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });
  });

  const items = Array.from(document.querySelectorAll(".gallery-item")).map((btn) => ({
    src: btn.querySelector("img").src.replace(/w=\d+/, "w=1600"),
    alt: btn.querySelector("img").alt,
    caption: btn.querySelector("span").textContent + " — illustrative concept photography",
  }));
  const lightbox = document.getElementById("lightbox");
  let index = 0;
  function show(i) {
    index = (i + items.length) % items.length;
    document.getElementById("lightbox-image").src = items[index].src;
    document.getElementById("lightbox-image").alt = items[index].alt;
    document.getElementById("lightbox-caption").textContent = items[index].caption;
  }
  function openBox(i) {
    show(i);
    lightbox.hidden = false;
    lightbox.setAttribute("aria-hidden", "false");
  }
  function closeBox() {
    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
  }
  document.querySelectorAll(".gallery-item").forEach((btn) => btn.addEventListener("click", () => openBox(Number(btn.dataset.index))));
  document.querySelector(".lightbox-close").addEventListener("click", closeBox);
  document.querySelector(".lightbox-prev").addEventListener("click", () => show(index - 1));
  document.querySelector(".lightbox-next").addEventListener("click", () => show(index + 1));
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeBox();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });

  applySeason("peak");
})();
