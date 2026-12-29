(function () {
  const slides = [...document.querySelectorAll(".slide")];
  let slideIndex = 0;
  setInterval(() => {
    slides[slideIndex].classList.remove("is-active");
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add("is-active");
  }, 5500);

  const cards = [...document.querySelectorAll(".rate-card")];
  const carousel = document.getElementById("room-carousel");
  let roomIndex = 0;
  function showRoom(index) {
    roomIndex = (index + cards.length) % cards.length;
    cards[roomIndex].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    document.getElementById("room-status").textContent = (roomIndex + 1) + " / " + cards.length;
  }
  document.getElementById("room-prev").addEventListener("click", () => showRoom(roomIndex - 1));
  document.getElementById("room-next").addEventListener("click", () => showRoom(roomIndex + 1));

  const rates = {
    "standard-queen": 2800, "superior-king": 3400, "deluxe-twin": 3900,
    "deluxe-king": 4200, "executive-suite": 6200, "family-executive": 7400
  };
  const names = {
    "standard-queen": "Standard Queen", "superior-king": "Superior King", "deluxe-twin": "Deluxe Twin",
    "deluxe-king": "Deluxe King", "executive-suite": "Executive Suite", "family-executive": "Family Executive Suite"
  };

  function nightsBetween(a, b) {
    return Math.round((new Date(b) - new Date(a)) / 86400000);
  }
  function updateEstimate() {
    const room = document.getElementById("room-select").value;
    const nights = nightsBetween(document.getElementById("check-in").value, document.getElementById("check-out").value);
    const rooms = Number(document.getElementById("rooms-count").value) || 1;
    if (!room || nights < 1) {
      document.getElementById("total-value").textContent = "Select dates and a room";
      return;
    }
    let total = rates[room] * nights * rooms;
    if (document.getElementById("addon-bed").checked) total += 1500 * rooms * nights;
    if (document.getElementById("addon-early").checked) total += 880 * rooms;
    if (document.getElementById("addon-shuttle").checked) total += 1800;
    document.getElementById("total-value").textContent = nights + " night(s) · ₱" + total.toLocaleString("en-PH") + " sample";
  }
  document.getElementById("reserve-form").addEventListener("input", updateEstimate);

  document.querySelectorAll(".select-room").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("room-select").value = btn.dataset.room;
      document.getElementById("hero-room").value = btn.dataset.room;
      updateEstimate();
      document.getElementById("reserve").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("hero-book").addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("check-in").value = document.getElementById("hero-in").value;
    document.getElementById("check-out").value = document.getElementById("hero-out").value;
    document.getElementById("guests").value = document.getElementById("hero-guests").value;
    document.getElementById("room-select").value = document.getElementById("hero-room").value;
    updateEstimate();
    document.getElementById("reserve").scrollIntoView({ behavior: "smooth" });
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
    const nights = nightsBetween(document.getElementById("check-in").value, document.getElementById("check-out").value);
    error.hidden = true;
    if (!document.getElementById("room-select").value || !document.getElementById("purpose").value || nights < 1 || !document.getElementById("guest-name").value.trim() || !document.getElementById("contact").value.trim()) {
      error.hidden = false;
      error.textContent = "Please complete the room, purpose, valid dates, name, and contact.";
      return;
    }
    const details = document.getElementById("confirm-details");
    details.innerHTML = "";
    [["Room", names[document.getElementById("room-select").value]], ["Purpose", document.getElementById("purpose").value], ["Dates", document.getElementById("check-in").value + " to " + document.getElementById("check-out").value], ["Sample total", document.getElementById("total-value").textContent]].forEach(([k, v]) => {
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
