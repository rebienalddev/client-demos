(function () {
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".menu-card");
  const filterEmpty = document.getElementById("filter-empty");
  const form = document.getElementById("booking-form");
  const confirmCard = document.getElementById("confirm-card");
  const confirmSummary = document.getElementById("confirm-summary");
  const confirmTitle = document.getElementById("confirm-title");
  const bookAnother = document.getElementById("book-another");
  const modeButtons = document.querySelectorAll(".mode-btn");
  const panelTable = document.getElementById("panel-table");
  const panelPickup = document.getElementById("panel-pickup");
  const submitBtn = document.getElementById("submit-btn");
  const reviewPreorder = document.getElementById("review-preorder");

  const tray = {};
  let mode = "table";

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const minDate = yyyy + "-" + mm + "-" + dd;
  document.getElementById("reserve-date").min = minDate;
  document.getElementById("pickup-date").min = minDate;

  function peso(amount) {
    return "₱" + amount.toLocaleString("en-PH");
  }

  function closeMenu() {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  navToggle.addEventListener("click", function () {
    const open = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  siteNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-filter");
      filterButtons.forEach(function (other) {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });

      let visible = 0;
      cards.forEach(function (card) {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !match;
        if (match) visible += 1;
      });
      filterEmpty.hidden = visible !== 0;
    });
  });

  function trayItems() {
    return Object.keys(tray).map(function (id) {
      return tray[id];
    });
  }

  function trayCount() {
    return trayItems().reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);
  }

  function traySubtotal() {
    return trayItems().reduce(function (sum, item) {
      return sum + item.qty * item.price;
    }, 0);
  }

  function renderTrayList(listEl) {
    listEl.innerHTML = "";
    trayItems().forEach(function (item) {
      const li = document.createElement("li");
      li.innerHTML =
        '<div class="tray-row"><strong></strong><span class="tray-unit"></span></div>' +
        '<div class="tray-row"><div class="qty-controls">' +
        '<button type="button" data-qty="-1" aria-label="Decrease quantity">−</button>' +
        '<span class="tray-qty"></span>' +
        '<button type="button" data-qty="1" aria-label="Increase quantity">+</button>' +
        '</div><span class="tray-line"></span></div>';
      li.querySelector("strong").textContent = item.name;
      li.querySelector(".tray-unit").textContent = peso(item.price);
      li.querySelector(".tray-qty").textContent = String(item.qty);
      li.querySelector(".tray-line").textContent = peso(item.qty * item.price);
      li.querySelectorAll("[data-qty]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          changeQty(item.id, Number(btn.getAttribute("data-qty")));
        });
      });
      listEl.appendChild(li);
    });
  }

  function renderTrays() {
    const count = trayCount();
    const subtotal = traySubtotal();
    const empty = count === 0;

    document.getElementById("header-tray-count").textContent = String(count);
    document.getElementById("menu-tray-count").textContent = String(count);
    document.getElementById("pickup-tray-count").textContent = String(count);
    document.getElementById("menu-tray-subtotal").textContent = peso(subtotal);
    document.getElementById("pickup-tray-subtotal").textContent = peso(subtotal);
    document.getElementById("menu-tray-empty").hidden = !empty;
    document.getElementById("pickup-tray-empty").hidden = !empty;
    renderTrayList(document.getElementById("menu-tray-list"));
    renderTrayList(document.getElementById("pickup-tray-list"));

    cards.forEach(function (card) {
      const button = card.querySelector(".add-item");
      const id = card.getAttribute("data-id");
      if (tray[id]) {
        button.textContent = "Added · " + tray[id].qty;
        button.classList.add("is-added");
      } else {
        button.textContent = "+ Add to Pre-Order";
        button.classList.remove("is-added");
      }
    });
  }

  function changeQty(id, delta) {
    if (!tray[id]) return;
    tray[id].qty += delta;
    if (tray[id].qty <= 0) delete tray[id];
    renderTrays();
  }

  document.querySelectorAll(".add-item").forEach(function (button) {
    button.addEventListener("click", function () {
      const card = button.closest(".menu-card");
      const id = card.getAttribute("data-id");
      if (!tray[id]) {
        tray[id] = {
          id: id,
          name: card.getAttribute("data-name"),
          price: Number(card.getAttribute("data-price")),
          qty: 1,
        };
      } else {
        tray[id].qty += 1;
      }
      renderTrays();
    });
  });

  function setMode(nextMode) {
    mode = nextMode;
    const isTable = mode === "table";
    panelTable.hidden = !isTable;
    panelPickup.hidden = isTable;
    modeButtons.forEach(function (button) {
      const active = button.getAttribute("data-mode") === mode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
    });
    submitBtn.textContent = isTable ? "Submit table reservation" : "Submit pickup pre-order";
  }

  modeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setMode(button.getAttribute("data-mode"));
    });
  });

  reviewPreorder.addEventListener("click", function () {
    setMode("pickup");
  });

  function showError(id, message) {
    const el = document.getElementById(id);
    el.hidden = !message;
    el.textContent = message || "";
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validMobile(value) {
    const digits = value.replace(/\D/g, "");
    return /^(09\d{9}|639\d{9})$/.test(digits);
  }

  function clearErrors() {
    [
      "error-reserve-date",
      "error-reserve-time",
      "error-party-size",
      "error-seating",
      "error-tray",
      "error-pickup-date",
      "error-pickup-time",
      "error-guest-name",
      "error-guest-mobile",
      "error-guest-email",
    ].forEach(function (id) {
      showError(id, "");
    });
  }

  function addSummaryRow(label, value) {
    const wrap = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    wrap.appendChild(dt);
    wrap.appendChild(dd);
    confirmSummary.appendChild(wrap);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();
    let valid = true;

    const name = document.getElementById("guest-name").value.trim();
    const mobile = document.getElementById("guest-mobile").value.trim();
    const email = document.getElementById("guest-email").value.trim();
    const notes = document.getElementById("guest-notes").value.trim();

    if (mode === "table") {
      const date = document.getElementById("reserve-date").value;
      const time = document.getElementById("reserve-time").value;
      const party = document.getElementById("party-size").value;
      const seating = document.getElementById("seating").value;
      if (!date) {
        showError("error-reserve-date", "Choose a reservation date.");
        valid = false;
      }
      if (!time) {
        showError("error-reserve-time", "Choose a time slot.");
        valid = false;
      }
      if (!party) {
        showError("error-party-size", "Choose a party size.");
        valid = false;
      }
      if (!seating) {
        showError("error-seating", "Choose a seating preference.");
        valid = false;
      }
    } else {
      const date = document.getElementById("pickup-date").value;
      const time = document.getElementById("pickup-time").value;
      if (trayCount() === 0) {
        showError("error-tray", "Add at least one item to the pickup tray.");
        valid = false;
      }
      if (!date) {
        showError("error-pickup-date", "Choose a pickup date.");
        valid = false;
      }
      if (!time) {
        showError("error-pickup-time", "Choose a pickup time.");
        valid = false;
      }
    }

    if (!name) {
      showError("error-guest-name", "Enter the guest name.");
      valid = false;
    }
    if (!validMobile(mobile)) {
      showError("error-guest-mobile", "Enter a Philippine mobile number, such as 0917 123 4567.");
      valid = false;
    }
    if (!validEmail(email)) {
      showError("error-guest-email", "Enter a valid email address.");
      valid = false;
    }

    if (!valid) return;

    confirmSummary.innerHTML = "";
    if (mode === "table") {
      confirmTitle.textContent = "Thank you. Your sample table request is ready to review.";
      addSummaryRow("Request", "Table reservation");
      addSummaryRow("Date", document.getElementById("reserve-date").value);
      addSummaryRow("Time slot", document.getElementById("reserve-time").value);
      addSummaryRow("Party size", document.getElementById("party-size").value);
      addSummaryRow("Seating", document.getElementById("seating").value);
    } else {
      confirmTitle.textContent = "Thank you. Your sample pickup pre-order is ready to review.";
      addSummaryRow("Request", "Pickup pre-order");
      addSummaryRow(
        "Items",
        trayItems()
          .map(function (item) {
            return item.qty + " × " + item.name;
          })
          .join(", ")
      );
      addSummaryRow("Illustrative subtotal", peso(traySubtotal()));
      addSummaryRow("Pickup date", document.getElementById("pickup-date").value);
      addSummaryRow("Pickup time", document.getElementById("pickup-time").value);
    }
    addSummaryRow("Guest", name);
    addSummaryRow("Mobile", mobile);
    addSummaryRow("Email", email);
    if (notes) addSummaryRow("Notes", notes);

    form.hidden = true;
    document.querySelector(".mode-toggle").hidden = true;
    confirmCard.hidden = false;
    confirmCard.focus();
  });

  bookAnother.addEventListener("click", function () {
    confirmCard.hidden = true;
    form.hidden = false;
    document.querySelector(".mode-toggle").hidden = false;
    form.reset();
    setMode("table");
    clearErrors();
    document.getElementById("reserve-date").min = minDate;
    document.getElementById("pickup-date").min = minDate;
  });

  renderTrays();
})();
