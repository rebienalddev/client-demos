(function () {
  const MENU = {
    pandesal: { name: "Wheat Pandesal Pack", price: 120 },
    "morning-loaf": { name: "Classic Morning Loaf", price: 85 },
    "seeded-loaf": { name: "Seeded Country Loaf", price: 95 },
    "wheat-loaf": { name: "Sliced Wheat Bread", price: 75 },
    ensaymada: { name: "Giant Ensaymada", price: 180 },
    "croissant-box": { name: "Butter Croissant Box", price: 240 },
    "pasalubong-box": { name: "Pasalubong Pastry Box", price: 450 },
    "cookie-tin": { name: "Cookie Tin", price: 280 },
    pancit: { name: "Pancit Canton", price: 220 },
    sisig: { name: "Sisig Skillet", price: 280 },
    breakfast: { name: "Morning Breakfast Plate", price: 195 },
    coffee: { name: "House Brewed Coffee", price: 90 },
  };
  const tray = {};
  const peso = (n) => "₱" + n.toLocaleString("en-PH");

  const toggle = document.getElementById("nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  function setDrawer(open) {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.hidden = !open;
    backdrop.hidden = !open;
  }
  toggle.addEventListener("click", () => setDrawer(drawer.hidden));
  document.getElementById("drawer-close").addEventListener("click", () => setDrawer(false));
  backdrop.addEventListener("click", () => setDrawer(false));
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      document.querySelectorAll(".menu-card").forEach((card) => {
        card.hidden = !(tab.dataset.filter === "all" || card.dataset.category === tab.dataset.filter);
      });
    });
  });

  function renderTray() {
    const list = document.getElementById("tray-list");
    const ids = Object.keys(tray);
    list.innerHTML = "";
    let count = 0;
    let total = 0;
    ids.forEach((id) => {
      const qty = tray[id];
      count += qty;
      total += MENU[id].price * qty;
      const li = document.createElement("li");
      li.innerHTML = "<span>" + MENU[id].name + "</span><span class='qty'><button type='button' data-dec='" + id + "'>−</button><strong>" + qty + "</strong><button type='button' data-inc='" + id + "'>+</button></span>";
      list.appendChild(li);
    });
    document.getElementById("tray-count").textContent = String(count);
    document.getElementById("tray-subtotal").textContent = peso(total);
    document.getElementById("tray-empty-note").hidden = ids.length > 0;
    list.querySelectorAll("[data-inc]").forEach((btn) => btn.addEventListener("click", () => { tray[btn.dataset.inc] += 1; renderTray(); }));
    list.querySelectorAll("[data-dec]").forEach((btn) => btn.addEventListener("click", () => {
      tray[btn.dataset.dec] -= 1;
      if (tray[btn.dataset.dec] <= 0) delete tray[btn.dataset.dec];
      renderTray();
    }));
  }

  document.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      tray[btn.dataset.add] = (tray[btn.dataset.add] || 0) + 1;
      renderTray();
    });
  });

  const form = document.getElementById("preorder-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("form-error");
    err.hidden = true;
    const date = document.getElementById("pickup-date").value;
    const time = document.getElementById("pickup-time").value;
    const type = form.querySelector('input[name="orderType"]:checked');
    const name = document.getElementById("customer-name").value.trim();
    const mobile = document.getElementById("mobile-number").value.trim();
    if (!Object.keys(tray).length || !date || !time || !type || !name || !mobile) {
      err.hidden = false;
      err.textContent = "Add at least one tray item and complete pickup date, window, order type, name, and mobile.";
      return;
    }
    const items = Object.keys(tray).map((id) => MENU[id].name + " × " + tray[id]).join(", ");
    const total = Object.keys(tray).reduce((sum, id) => sum + MENU[id].price * tray[id], 0);
    const list = document.getElementById("confirm-list");
    list.innerHTML = "";
    [["Tray", items], ["Pickup", date + " · " + time], ["Order type", type.value], ["Name", name], ["Mobile", mobile], ["Sample subtotal", peso(total)]].forEach(([k, v]) => {
      list.insertAdjacentHTML("beforeend", "<dt>" + k + "</dt><dd>" + v + "</dd>");
    });
    form.hidden = true;
    document.querySelector(".tray-panel").hidden = true;
    document.getElementById("confirm-panel").hidden = false;
  });
  document.getElementById("confirm-reset").addEventListener("click", () => {
    Object.keys(tray).forEach((id) => delete tray[id]);
    form.reset();
    form.hidden = false;
    document.querySelector(".tray-panel").hidden = false;
    document.getElementById("confirm-panel").hidden = true;
    renderTray();
  });

  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });
  });

  renderTray();
})();
