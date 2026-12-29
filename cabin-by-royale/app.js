(function () {
  const rates = { weekday: 7500, weekend: 9800, fullday: 6800 };
  const names = { weekday: "Weekday Overnight", weekend: "Weekend / Holiday Overnight", fullday: "Full-Day Private Staycation" };
  const reservedSeed = [3, 4, 11, 12, 18, 19, 25];

  const grid = document.getElementById("calendar-grid");
  const label = document.getElementById("cal-month-label");
  const checkIn = document.getElementById("check-in");
  const checkOut = document.getElementById("check-out");
  let view = new Date();
  view.setDate(1);
  let rangeStart = null;

  function iso(date) {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
  }
  function renderCalendar() {
    const year = view.getFullYear();
    const month = view.getMonth();
    label.textContent = view.toLocaleString("en-US", { month: "long", year: "numeric" });
    grid.innerHTML = "";
    const firstDay = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    for (let i = 0; i < firstDay; i += 1) grid.appendChild(document.createElement("span"));
    for (let day = 1; day <= days; day += 1) {
      const date = new Date(year, month, day);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = String(day);
      const reserved = reservedSeed.includes(day) || date.getDay() === 0 && day % 2 === 0;
      if (reserved) {
        btn.classList.add("is-reserved");
        btn.disabled = true;
      } else {
        btn.addEventListener("click", () => pickDate(iso(date)));
      }
      if (checkIn.value === iso(date) || checkOut.value === iso(date)) btn.classList.add("is-selected");
      grid.appendChild(btn);
    }
  }
  function pickDate(value) {
    const stay = document.getElementById("stay-option").value;
    if (stay === "fullday" || !rangeStart) {
      rangeStart = value;
      checkIn.value = value;
      checkOut.value = stay === "fullday" ? value : "";
    } else if (value > rangeStart) {
      checkOut.value = value;
      rangeStart = null;
    } else {
      rangeStart = value;
      checkIn.value = value;
      checkOut.value = "";
    }
    renderCalendar();
    updateEstimate();
  }
  document.getElementById("cal-prev").addEventListener("click", () => { view.setMonth(view.getMonth() - 1); renderCalendar(); });
  document.getElementById("cal-next").addEventListener("click", () => { view.setMonth(view.getMonth() + 1); renderCalendar(); });

  const gallery = document.getElementById("gallery-hero");
  gallery.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") gallery.scrollBy({ left: 320, behavior: "smooth" });
    if (event.key === "ArrowLeft") gallery.scrollBy({ left: -320, behavior: "smooth" });
  });

  function nightsBetween(a, b) {
    return Math.round((new Date(b) - new Date(a)) / 86400000);
  }
  function updateEstimate() {
    const stay = document.getElementById("stay-option").value;
    const guests = Number(document.getElementById("guest-count").value) || 1;
    let units = stay === "fullday" ? 1 : nightsBetween(checkIn.value, checkOut.value);
    if (!stay || !checkIn.value || (stay !== "fullday" && units < 1)) {
      document.getElementById("estimate-total").textContent = "—";
      return;
    }
    let total = rates[stay] * units;
    if (guests > 10) total += (guests - 10) * 200 * units;
    document.querySelectorAll("fieldset input[type=checkbox]").forEach((box) => {
      if (box.checked) total += Number(box.dataset.price);
    });
    document.getElementById("estimate-total").textContent = "Illustrative total ₱" + total.toLocaleString("en-PH") + " sample";
  }
  ["stay-option", "check-in", "check-out", "guest-count"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      if (id === "stay-option" && document.getElementById("stay-option").value === "fullday" && checkIn.value) checkOut.value = checkIn.value;
      updateEstimate();
    });
  });
  document.querySelectorAll("fieldset input").forEach((box) => box.addEventListener("change", updateEstimate));
  document.querySelectorAll(".select-stay").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("stay-option").value = btn.dataset.stay;
      updateEstimate();
      document.getElementById("book").scrollIntoView({ behavior: "smooth" });
    });
  });

  const form = document.getElementById("book-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = document.getElementById("form-error");
    const stay = document.getElementById("stay-option").value;
    error.hidden = true;
    if (!stay || !checkIn.value || !checkOut.value || !document.getElementById("guest-name").value.trim() || !document.getElementById("guest-contact").value.trim()) {
      error.hidden = false;
      error.textContent = "Please complete the stay, dates, name, and contact.";
      return;
    }
    const details = document.getElementById("confirm-details");
    details.innerHTML = "";
    [["Stay", names[stay]], ["Dates", checkIn.value + " to " + checkOut.value], ["Guests", document.getElementById("guest-count").value], ["Estimate", document.getElementById("estimate-total").textContent]].forEach(([k, v]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = k;
      dd.textContent = v;
      details.append(dt, dd);
    });
    form.hidden = true;
    document.getElementById("confirm-card").hidden = false;
  });
  document.getElementById("confirm-reset").addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    document.getElementById("confirm-card").hidden = true;
    updateEstimate();
  });

  renderCalendar();
})();
