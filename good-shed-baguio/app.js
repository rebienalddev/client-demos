(function () {
  const moods = {
    fog: { temp: "16°C · mock", title: "Pine fog sitting on Gibraltar", copy: "Keep a jacket on the chair. Coffee tastes better when the garden path is damp.", notes: ["Pack a light rain shell", "Mines View may be a white wall until noon", "Bonfire still works under a covered deck"] },
    drizzle: { temp: "15°C · mock", title: "Soft rain on the dome panels", copy: "Stay in for brewed coffee. The shed hearth is the better plan until the path dries.", notes: ["Closed shoes for the garden", "Skip the ridge walk for an hour", "Breakfast basket by the window"] },
    clear: { temp: "21°C · mock", title: "Clear ridge after the mist lifts", copy: "A rare bright hour. Walk toward Wright Park, then come back for the late light.", notes: ["Sunscreen still helps at this elevation", "Good Shepherd is a short walk", "Jackets still useful after dusk"] },
    night: { temp: "12°C · mock", title: "Cold night in the tents", copy: "Public dome notes say the tents get cold after dark. Extra layers beat extra summer clothes.", notes: ["Heated shower after the fire", "Hot chocolate is a sample add-on", "Keep a torch by the bed"] }
  };
  function renderMood(key) {
    const mood = moods[key];
    document.getElementById("mood-temp").textContent = mood.temp;
    document.getElementById("mood-title").textContent = mood.title;
    document.getElementById("mood-copy").textContent = mood.copy;
    document.getElementById("mood-notes").innerHTML = mood.notes.map((note) => `<li>${note}</li>`).join("");
  }
  renderMood("fog");
  document.querySelectorAll(".mood-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mood-btn").forEach((item) => item.classList.toggle("is-active", item === btn));
      renderMood(btn.dataset.mood);
    });
  });

  const rates = {
    "garden-dome": { weekday: 6800, weekend: 8400 },
    "sky-dome": { weekday: 7200, weekend: 8800 },
    "good-shed": { weekday: 9800, weekend: 12400 },
    "twin-domes": { weekday: 13600, weekend: 16800 }
  };
  const names = { "garden-dome": "Garden Dome", "sky-dome": "Sky Dome", "good-shed": "Good Shed", "twin-domes": "Twin Domes" };

  function isWeekend(dateStr) {
    const day = new Date(dateStr + "T00:00:00").getDay();
    return day === 5 || day === 6;
  }
  function stayTotal() {
    const stay = document.getElementById("stay-select").value;
    const start = document.getElementById("check-in").value;
    const end = document.getElementById("check-out").value;
    if (!stay || !start || !end) return null;
    const nights = Math.round((new Date(end) - new Date(start)) / 86400000);
    if (nights < 1) return null;
    let total = 0;
    for (let i = 0; i < nights; i += 1) {
      const date = new Date(start + "T00:00:00");
      date.setDate(date.getDate() + i);
      total += (date.getDay() === 5 || date.getDay() === 6) ? rates[stay].weekend : rates[stay].weekday;
    }
    if (document.getElementById("addon-bonfire").checked) total += 850;
    if (document.getElementById("addon-breakfast").checked) total += 1200;
    if (document.getElementById("addon-stars").checked) total += 1500;
    return { nights, total };
  }
  function updateEstimate() {
    const result = stayTotal();
    document.getElementById("total-value").textContent = result ? result.nights + " night(s) · ₱" + result.total.toLocaleString("en-PH") + " sample" : "Select dates and a stay";
  }
  document.getElementById("reserve-form").addEventListener("input", updateEstimate);
  document.querySelectorAll(".select-stay").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("stay-select").value = btn.dataset.stay;
      updateEstimate();
      document.getElementById("reserve").scrollIntoView({ behavior: "smooth" });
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

  const form = document.getElementById("reserve-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = document.getElementById("form-error");
    const result = stayTotal();
    error.hidden = true;
    if (!result || !document.getElementById("guest-name").value.trim() || !document.getElementById("contact").value.trim()) {
      error.hidden = false;
      error.textContent = "Please complete the stay, valid dates, name, and contact.";
      return;
    }
    const details = document.getElementById("confirm-details");
    details.innerHTML = "";
    [["Stay", names[document.getElementById("stay-select").value]], ["Nights", String(result.nights)], ["Sample total", "₱" + result.total.toLocaleString("en-PH")]].forEach(([k, v]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = k;
      dd.textContent = v;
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
