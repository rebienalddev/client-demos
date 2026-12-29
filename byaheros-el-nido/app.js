(function () {
  const TOURS = {
    "tour-a": { name: "Tour A — Lagoons", joiner: 1500, private: 10000, privateOnly: false, lagoonFee: true },
    "tour-b": { name: "Tour B — Caves & Sandbars", joiner: 1600, private: 10500, privateOnly: false, lagoonFee: false },
    "tour-c": { name: "Tour C — Hidden Beaches", joiner: 1700, private: 11000, privateOnly: false, lagoonFee: false },
    "tour-d": { name: "Tour D — Calm Coves", joiner: 1500, private: 10500, privateOnly: false, lagoonFee: true },
    "private-highlights": { name: "Private Highlights Tour", joiner: 14000, private: 14000, privateOnly: true, lagoonFee: true },
    "multiday-ac": { name: "Private Tour A + C Weekend", joiner: 22000, private: 22000, privateOnly: true, lagoonFee: true },
    "speedboat-combo": { name: "Speedboat Combo A + C", joiner: 20000, private: 20000, privateOnly: true, lagoonFee: true }
  };

  const COMPARE = {
    a: {
      kicker: "Tour A · about 7 hours sample",
      name: "Tour A — Lagoons",
      copy: "The classic lagoon day: paddle or boat into Miniloc’s enclosed water, then finish on a wide town-facing beach.",
      stops: ["Big Lagoon", "Secret Lagoon", "Shimizu Island", "7 Commando Beach"],
      rate: 1500,
      id: "tour-a",
      path: "M70 280 C120 220, 140 160, 150 120 S250 90, 280 90",
      pins: [[150, 120, "Big Lagoon"], [280, 90, "Secret Lagoon"], [210, 200, "Shimizu"]]
    },
    b: {
      kicker: "Tour B · about 7 hours sample",
      name: "Tour B — Caves & Sandbars",
      copy: "A drier, walk-and-wade route: a long sandbar at low tide, cathedral-like caves, and a quieter island beach.",
      stops: ["Snake Island", "Cathedral Cave", "Entalula Island", "Cudugnon Cave"],
      rate: 1600,
      id: "tour-b",
      path: "M70 280 C160 250, 210 210, 210 200 S340 170, 390 150",
      pins: [[210, 200, "Snake Island"], [390, 150, "Entalula"]]
    },
    c: {
      kicker: "Tour C · about 7 hours sample",
      name: "Tour C — Hidden Beaches",
      copy: "The swim-through day: pocket beaches behind karst walls, a shrine stop, and snorkeling on the outer reef.",
      stops: ["Hidden Beach", "Secret Beach", "Matinloc Shrine", "Helicopter Island"],
      rate: 1700,
      id: "tour-c",
      path: "M70 280 C180 240, 300 200, 390 150 S300 100, 280 90",
      pins: [[390, 150, "Hidden Beach"], [280, 90, "Helicopter"]]
    },
    d: {
      kicker: "Tour D · about 7 hours sample",
      name: "Tour D — Calm Coves",
      copy: "A slower lagoon circuit closer to Cadlao: kayak water, a quiet beach, and fewer open-sea crossings.",
      stops: ["Small Lagoon", "Cadlao Lagoon", "Paradise Beach", "Pasandigan Beach"],
      rate: 1500,
      id: "tour-d",
      path: "M70 280 C110 200, 130 150, 150 120",
      pins: [[150, 120, "Small Lagoon"], [120, 180, "Cadlao"]]
    }
  };

  const ADDONS = { "clear-kayak": 450, "snorkel-shoes": 250, "van-transfer": 1800 };

  const navToggle = document.querySelector(".nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.querySelector(".drawer-close");
  const tourSelect = document.getElementById("tour-select");
  const guestsInput = document.getElementById("guests");
  const dateInput = document.getElementById("tour-date");
  const totalValue = document.getElementById("total-value");
  const form = document.getElementById("booking-form");
  const formError = document.getElementById("form-error");
  const confirmCard = document.getElementById("confirm-card");
  let catalogMode = "joiner";
  let formMode = "joiner";

  function peso(value) {
    return "₱" + Math.round(value).toLocaleString("en-PH");
  }

  function todayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  function openDrawer() {
    drawer.hidden = false;
    backdrop.hidden = false;
    navToggle.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    drawer.hidden = true;
    backdrop.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
  }

  function setCompare(key) {
    const data = COMPARE[key];
    document.querySelectorAll(".tour-pick").forEach(function (btn) {
      const on = btn.dataset.tour === key;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.getElementById("compare-kicker").textContent = data.kicker;
    document.getElementById("compare-name").textContent = data.name;
    document.getElementById("compare-copy").textContent = data.copy;
    document.getElementById("compare-rate").textContent = peso(data.rate);
    document.getElementById("compare-select").dataset.tour = data.id;
    const list = document.getElementById("compare-stops");
    list.innerHTML = data.stops.map(function (stop) { return "<li>" + stop + "</li>"; }).join("");
    document.getElementById("route-line").setAttribute("d", data.path);
    document.getElementById("route-pins").innerHTML = data.pins.map(function (pin) {
      return '<circle cx="' + pin[0] + '" cy="' + pin[1] + '" r="7" fill="#0e8f99"/><text x="' + pin[0] + '" y="' + (pin[1] - 12) + '" text-anchor="middle" font-size="11" fill="#16343a">' + pin[2] + "</text>";
    }).join("");
  }

  function refreshCatalogRates() {
    document.querySelectorAll(".tour-card").forEach(function (card) {
      const tour = TOURS[card.dataset.tour];
      const rateEl = card.querySelector("[data-rate]");
      const unitEl = card.querySelector("[data-rate-unit]");
      if (catalogMode === "private") {
        rateEl.textContent = peso(tour.private);
        unitEl.textContent = "/ boat · sample";
      } else {
        rateEl.textContent = peso(tour.joiner);
        unitEl.textContent = "/ pax · sample";
      }
    });
  }

  function currentTotal() {
    const tour = TOURS[tourSelect.value];
    if (!tour) return null;
    const guests = Math.max(1, Number(guestsInput.value) || 1);
    const privateBoat = tour.privateOnly || formMode === "private";
    let total = privateBoat ? tour.private : tour.joiner * guests;
    document.querySelectorAll("[data-addon]").forEach(function (box) {
      if (box.checked) total += ADDONS[box.dataset.addon] * guests;
    });
    return { tour: tour, guests: guests, total: total, privateBoat: privateBoat };
  }

  function refreshTotal() {
    const result = currentTotal();
    totalValue.textContent = result ? peso(result.total) + " sample" : "Select a tour";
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

  document.querySelectorAll(".tour-pick").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setCompare(btn.dataset.tour);
    });
  });

  document.querySelectorAll("[data-mode]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      catalogMode = btn.dataset.mode;
      document.querySelectorAll("[data-mode]").forEach(function (other) {
        const on = other === btn;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-pressed", on ? "true" : "false");
      });
      refreshCatalogRates();
    });
  });

  document.querySelectorAll("[data-form-mode]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      formMode = btn.dataset.formMode;
      document.querySelectorAll("[data-form-mode]").forEach(function (other) {
        const on = other === btn;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-pressed", on ? "true" : "false");
      });
      refreshTotal();
    });
  });

  document.querySelectorAll(".select-tour").forEach(function (btn) {
    btn.addEventListener("click", function () {
      tourSelect.value = btn.dataset.tour;
      if (TOURS[btn.dataset.tour].privateOnly) formMode = "private";
      refreshTotal();
      document.getElementById("book").scrollIntoView({ behavior: "smooth" });
    });
  });

  tourSelect.addEventListener("change", refreshTotal);
  guestsInput.addEventListener("input", refreshTotal);
  document.querySelectorAll("[data-addon]").forEach(function (box) {
    box.addEventListener("change", refreshTotal);
  });

  dateInput.min = todayISO();

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;
    const result = currentTotal();
    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const pickup = document.getElementById("pickup").value;
    if (!result || !dateInput.value || !pickup || !name || !contact) {
      formError.hidden = false;
      formError.textContent = "Please complete the tour, date, pick-up, name, and contact.";
      return;
    }
    document.getElementById("confirm-details").innerHTML =
      "<div><dt>Tour</dt><dd>" + result.tour.name + "</dd></div>" +
      "<div><dt>Boat</dt><dd>" + (result.privateBoat ? "Private" : "Joiner") + "</dd></div>" +
      "<div><dt>Date</dt><dd>" + dateInput.value + "</dd></div>" +
      "<div><dt>Guests</dt><dd>" + result.guests + "</dd></div>" +
      "<div><dt>Sample total</dt><dd>" + peso(result.total) + "</dd></div>";
    form.hidden = true;
    confirmCard.hidden = false;
  });

  document.getElementById("reset-form").addEventListener("click", function () {
    form.reset();
    form.hidden = false;
    confirmCard.hidden = true;
    refreshTotal();
  });

  setCompare("a");
  refreshCatalogRates();
  refreshTotal();
})();
