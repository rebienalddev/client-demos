(function () {
  const cabins = {
    couple: [
      ["Camia Loft", "2", "₱5,499 sample", "Queen bed + loft nook", "camia-loft"],
      ["Sampaguita Suite", "3", "₱5,999 sample", "King bed + daybed", "sampaguita"]
    ],
    family: [
      ["Family Cabin", "6", "₱6,999 sample", "Kitchenette, dining, jacuzzi", "family-cabin"],
      ["Garden Family Villa", "8", "₱8,499 sample", "Two bedrooms and terrace", "garden-villa"]
    ],
    barkada: [
      ["Barkada Cabin", "10", "₱9,999 sample", "Shared living hall", "barkada-cabin"],
      ["Luciana Villa", "15", "₱14,999 sample", "Largest single villa", "luciana"],
      ["Exclusive Overnight", "60", "₱80,000 sample", "All seven cabins", "exclusive"]
    ]
  };
  const rates = {
    "camia-loft": 5499, sampaguita: 5999, "family-cabin": 6999, "garden-villa": 8499,
    "barkada-cabin": 9999, luciana: 14999, exclusive: 80000
  };
  const names = {
    "camia-loft": "Camia Loft", sampaguita: "Sampaguita Suite", "family-cabin": "Family Cabin",
    "garden-villa": "Garden Family Villa", "barkada-cabin": "Barkada Cabin", luciana: "Luciana Villa", exclusive: "Exclusive Overnight"
  };

  const body = document.getElementById("compare-body");
  function renderGroup(group) {
    body.innerHTML = cabins[group].map((row) => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td><td>${row[3]}</td><td><button class="btn select-cabin" type="button" data-cabin="${row[4]}">Select</button></td></tr>`).join("");
    body.querySelectorAll(".select-cabin").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("cabin-select").value = btn.dataset.cabin;
        updateEstimate();
        document.getElementById("reserve").scrollIntoView({ behavior: "smooth" });
      });
    });
  }
  renderGroup("couple");
  document.querySelectorAll(".compare-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".compare-btn").forEach((item) => {
        item.classList.toggle("is-active", item === btn);
        item.setAttribute("aria-selected", item === btn ? "true" : "false");
      });
      renderGroup(btn.dataset.group);
    });
  });

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    window.addEventListener("scroll", () => {
      document.querySelectorAll("[data-parallax]").forEach((layer) => {
        const rect = layer.parentElement.getBoundingClientRect();
        const offset = rect.top * 0.18;
        layer.style.transform = `translateY(${offset}px)`;
      });
    }, { passive: true });
  }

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

  const cabinSelect = document.getElementById("cabin-select");
  const checkIn = document.getElementById("check-in");
  const checkOut = document.getElementById("check-out");
  const guests = document.getElementById("guests");
  function nightsBetween(a, b) {
    return Math.round((new Date(b) - new Date(a)) / 86400000);
  }
  function addonTotal(nights, guestCount) {
    let total = 0;
    document.querySelectorAll("[data-addon]").forEach((box) => {
      if (!box.checked) return;
      if (box.dataset.addon === "day-tour") total += 350 * guestCount;
      if (box.dataset.addon === "breakfast") total += 450 * guestCount * nights;
      if (box.dataset.addon === "event-setup") total += 2500;
    });
    return total;
  }
  function updateEstimate() {
    const nights = nightsBetween(checkIn.value, checkOut.value);
    const cabin = cabinSelect.value;
    if (!cabin || nights < 1) {
      document.getElementById("estimate").textContent = "Select dates and a cabin";
      return;
    }
    const total = rates[cabin] * nights + addonTotal(nights, Number(guests.value) || 1);
    document.getElementById("estimate").textContent = nights + " night(s) · ₱" + total.toLocaleString("en-PH") + " sample";
  }
  [cabinSelect, checkIn, checkOut, guests].forEach((el) => el.addEventListener("input", updateEstimate));
  document.querySelectorAll("[data-addon]").forEach((box) => box.addEventListener("change", updateEstimate));

  const form = document.getElementById("booking-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = document.getElementById("form-error");
    const nights = nightsBetween(checkIn.value, checkOut.value);
    error.hidden = true;
    if (!cabinSelect.value || nights < 1 || !document.getElementById("guest-name").value.trim() || !document.getElementById("contact").value.trim()) {
      error.hidden = false;
      error.textContent = "Please complete the cabin, valid dates, name, and contact.";
      return;
    }
    const details = document.getElementById("confirm-details");
    details.innerHTML = "";
    [["Cabin", names[cabinSelect.value]], ["Dates", checkIn.value + " to " + checkOut.value], ["Guests", guests.value], ["Sample total", document.getElementById("estimate").textContent]].forEach(([label, value]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = value;
      details.append(dt, dd);
    });
    form.hidden = true;
    document.getElementById("confirm-card").hidden = false;
  });
  document.getElementById("reset-form").addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    document.getElementById("confirm-card").hidden = true;
    updateEstimate();
  });
})();
