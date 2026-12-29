(function () {
  const tray = [];
  const peso = (n) => "₱" + n.toLocaleString("en-PH");

  function plateState() {
    const form = document.getElementById("plate-form");
    const picks = ["base", "eggs", "side", "drink"].map((name) => form.querySelector(`input[name="${name}"]:checked`));
    const lines = picks.map((input) => ({
      label: input.parentElement.textContent.trim(),
      price: Number(input.dataset.price)
    }));
    const total = lines.reduce((sum, line) => sum + line.price, 0);
    document.getElementById("plate-lines").innerHTML = lines.map((line) => `<li>${line.label}</li>`).join("");
    document.getElementById("plate-total").textContent = peso(total) + " sample";
  }
  document.getElementById("plate-form").addEventListener("change", plateState);
  plateState();

  function renderTray() {
    const count = tray.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = tray.reduce((sum, item) => sum + item.qty * item.price, 0);
    document.getElementById("tray-count").textContent = String(count);
    document.getElementById("tray-subtotal").textContent = peso(subtotal);
    document.getElementById("tray-empty").hidden = tray.length > 0;
    document.getElementById("tray-list").innerHTML = tray.map((item) => `<li>${item.name} × ${item.qty} · ${peso(item.price * item.qty)} sample</li>`).join("");
    const pickupNote = document.getElementById("pickup-note");
    if (pickupNote) pickupNote.textContent = tray.length ? `Tray holds ${count} item(s), ${peso(subtotal)} sample.` : "Add items from the featured menu. The tray stays in sync with your selections.";
  }

  document.querySelectorAll(".add-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".dish");
      const existing = tray.find((item) => item.id === card.dataset.id);
      if (existing) existing.qty += 1;
      else tray.push({ id: card.dataset.id, name: card.dataset.name, price: Number(card.dataset.price), qty: 1 });
      renderTray();
    });
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((item) => {
        item.classList.toggle("is-active", item === btn);
        item.setAttribute("aria-pressed", item === btn ? "true" : "false");
      });
      let visible = 0;
      document.querySelectorAll(".dish").forEach((dish) => {
        const show = btn.dataset.filter === "all" || dish.dataset.category === btn.dataset.filter;
        dish.hidden = !show;
        if (show) visible += 1;
      });
      document.getElementById("filter-empty").hidden = visible > 0;
    });
  });

  let mode = "table";
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach((item) => {
        item.classList.toggle("is-active", item === btn);
        item.setAttribute("aria-selected", item === btn ? "true" : "false");
      });
      document.getElementById("panel-table").hidden = mode !== "table";
      document.getElementById("panel-pickup").hidden = mode !== "pickup";
      document.getElementById("submit-btn").textContent = mode === "table" ? "Submit table reservation" : "Submit pickup pre-order";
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

  const form = document.getElementById("booking-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = document.getElementById("form-error");
    error.hidden = true;
    const name = document.getElementById("guest-name").value.trim();
    const mobile = document.getElementById("guest-mobile").value.trim();
    const email = document.getElementById("guest-email").value.trim();
    if (!name || !mobile || !email) {
      error.hidden = false;
      error.textContent = "Please add your name, mobile number, and email.";
      return;
    }
    if (mode === "table") {
      if (!document.getElementById("reserve-date").value || !document.getElementById("reserve-time").value || !document.getElementById("party-size").value || !document.getElementById("seating").value) {
        error.hidden = false;
        error.textContent = "Please complete the table reservation fields.";
        return;
      }
    } else if (!tray.length || !document.getElementById("pickup-date").value || !document.getElementById("pickup-time").value) {
      error.hidden = false;
      error.textContent = "Add tray items and choose a pickup date and time.";
      return;
    }
    const summary = document.getElementById("confirm-summary");
    summary.innerHTML = "";
    const rows = mode === "table"
      ? [["Type", "Table reservation"], ["Date", document.getElementById("reserve-date").value], ["Time", document.getElementById("reserve-time").value], ["Party", document.getElementById("party-size").value], ["Name", name]]
      : [["Type", "Pickup pre-order"], ["Date", document.getElementById("pickup-date").value], ["Time", document.getElementById("pickup-time").value], ["Tray", tray.map((item) => item.name + " × " + item.qty).join(", ")], ["Name", name]];
    rows.forEach(([label, value]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = value;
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
