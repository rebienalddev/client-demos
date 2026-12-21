(function () {
  const PRODUCTS = {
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

  const cart = {};
  const trayList = document.getElementById("tray-list");
  const trayCount = document.getElementById("tray-count");
  const traySubtotal = document.getElementById("tray-subtotal");
  const trayEmptyNote = document.getElementById("tray-empty-note");
  const form = document.getElementById("preorder-form");
  const formError = document.getElementById("form-error");
  const confirmPanel = document.getElementById("confirm-panel");
  const confirmList = document.getElementById("confirm-list");
  const pickupDate = document.getElementById("pickup-date");

  function peso(amount) {
    return "₱" + amount.toLocaleString("en-PH");
  }

  function cartCount() {
    return Object.values(cart).reduce(function (sum, qty) {
      return sum + qty;
    }, 0);
  }

  function cartSubtotal() {
    return Object.keys(cart).reduce(function (sum, id) {
      return sum + PRODUCTS[id].price * cart[id];
    }, 0);
  }

  function renderTray() {
    const ids = Object.keys(cart);
    trayList.innerHTML = "";
    trayEmptyNote.hidden = ids.length > 0;
    ids.forEach(function (id) {
      const item = PRODUCTS[id];
      const li = document.createElement("li");
      li.className = "tray-item";
      li.innerHTML =
        "<div><h4>" +
        item.name +
        "</h4><p>Sample price · " +
        peso(item.price) +
        " each</p></div>" +
        '<div class="qty-controls">' +
        '<button type="button" data-qty="' +
        id +
        '" data-delta="-1" aria-label="Decrease ' +
        item.name +
        '">−</button>' +
        "<span>" +
        cart[id] +
        "</span>" +
        '<button type="button" data-qty="' +
        id +
        '" data-delta="1" aria-label="Increase ' +
        item.name +
        '">+</button>' +
        "</div>";
      trayList.appendChild(li);
    });
    trayCount.textContent = String(cartCount());
    traySubtotal.textContent = peso(cartSubtotal());
  }

  function addItem(id) {
    if (!PRODUCTS[id]) return;
    cart[id] = (cart[id] || 0) + 1;
    renderTray();
  }

  function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id] += delta;
    if (cart[id] <= 0) delete cart[id];
    renderTray();
  }

  document.querySelectorAll("[data-add]").forEach(function (button) {
    button.addEventListener("click", function () {
      addItem(button.getAttribute("data-add"));
    });
  });

  trayList.addEventListener("click", function (event) {
    const button = event.target.closest("[data-qty]");
    if (!button) return;
    changeQty(button.getAttribute("data-qty"), Number(button.getAttribute("data-delta")));
  });

  document.querySelectorAll(".filter-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      const filter = tab.getAttribute("data-filter");
      document.querySelectorAll(".filter-tab").forEach(function (other) {
        const active = other === tab;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", active ? "true" : "false");
      });
      document.querySelectorAll(".menu-card").forEach(function (card) {
        const show = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  const navToggle = document.getElementById("nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");

  function setDrawer(open) {
    drawer.hidden = !open;
    backdrop.hidden = !open;
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  navToggle.addEventListener("click", function () {
    setDrawer(drawer.hidden);
  });
  drawerClose.addEventListener("click", function () {
    setDrawer(false);
  });
  backdrop.addEventListener("click", function () {
    setDrawer(false);
  });
  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setDrawer(false);
    });
  });

  document.querySelectorAll(".faq-q").forEach(function (button) {
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      document.querySelectorAll(".faq-q").forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        document.getElementById(other.getAttribute("aria-controls")).hidden = true;
      });
      if (!expanded) {
        button.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    });
  });

  const today = new Date();
  const iso = today.toISOString().slice(0, 10);
  pickupDate.min = iso;

  function showError(message) {
    formError.hidden = false;
    formError.textContent = message;
  }

  function validMobile(value) {
    const digits = value.replace(/\D/g, "");
    return /^(09\d{9}|639\d{9})$/.test(digits);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;

    if (cartCount() === 0) {
      showError("Add at least one item to the pre-order tray before sending the inquiry.");
      return;
    }

    const date = pickupDate.value;
    const time = document.getElementById("pickup-time").value;
    const typeInput = form.querySelector('input[name="orderType"]:checked');
    const name = document.getElementById("customer-name").value.trim();
    const mobile = document.getElementById("mobile-number").value.trim();
    const notes = document.getElementById("order-notes").value.trim();

    if (!date) {
      showError("Choose a pickup date.");
      return;
    }
    if (!time) {
      showError("Choose a pickup time window.");
      return;
    }
    if (!typeInput) {
      showError("Choose an order type.");
      return;
    }
    if (name.length < 2) {
      showError("Enter the customer name.");
      return;
    }
    if (!validMobile(mobile)) {
      showError("Enter a valid Philippine mobile number, such as 09171234567.");
      return;
    }

    const items = Object.keys(cart)
      .map(function (id) {
        return cart[id] + " × " + PRODUCTS[id].name + " (" + peso(PRODUCTS[id].price * cart[id]) + ")";
      })
      .join("<br>");

    confirmList.innerHTML =
      "<div><dt>Customer</dt><dd>" +
      name +
      "</dd></div>" +
      "<div><dt>Mobile</dt><dd>" +
      mobile +
      "</dd></div>" +
      "<div><dt>Order type</dt><dd>" +
      typeInput.value +
      "</dd></div>" +
      "<div><dt>Pickup</dt><dd>" +
      date +
      " · " +
      time +
      "</dd></div>" +
      "<div><dt>Tray</dt><dd>" +
      items +
      "</dd></div>" +
      "<div><dt>Illustrative subtotal</dt><dd>" +
      peso(cartSubtotal()) +
      "</dd></div>" +
      "<div><dt>Notes</dt><dd>" +
      (notes || "None") +
      "</dd></div>";

    confirmPanel.hidden = false;
    confirmPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("confirm-reset").addEventListener("click", function () {
    Object.keys(cart).forEach(function (id) {
      delete cart[id];
    });
    form.reset();
    pickupDate.min = iso;
    confirmPanel.hidden = true;
    formError.hidden = true;
    renderTray();
    document.getElementById("preorder").scrollIntoView({ behavior: "smooth" });
  });

  renderTray();
})();
