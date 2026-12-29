(function () {
  const ROOMS = {
    "pine-cabin": { name: "Pine Cabin", rate: 4800, capacity: 2 },
    "cedar-cabin": { name: "Cedar Cabin", rate: 6400, capacity: 4 },
    "ridge-cabin": { name: "Ridge Cabin", rate: 6900, capacity: 4 },
    "studio-suite": { name: "Studio Suite", rate: 3900, capacity: 2 },
    "garden-suite": { name: "Garden Suite", rate: 4900, capacity: 3 },
    "superior-suite": { name: "Superior Suite", rate: 5600, capacity: 4 },
    "garden-family": { name: "Garden Family Room", rate: 10200, capacity: 8 },
    "barkada-villa": { name: "Barkada Villa", rate: 14600, capacity: 10 },
    "silvina-villa": { name: "Silvina Family Villa", rate: 18800, capacity: 14 },
  };

  const galleryItems = Array.from(document.querySelectorAll(".gallery-item")).map((btn) => {
    const img = btn.querySelector("img");
    return {
      src: img.src.replace(/w=\d+/, "w=1600"),
      alt: img.alt,
      caption: (btn.querySelector("span") || {}).textContent + " — illustrative concept photography",
    };
  });

  const peso = (n) => "₱" + n.toLocaleString("en-PH");
  const iso = (d) => d.toISOString().slice(0, 10);

  const toggle = document.querySelector(".nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.querySelector(".drawer-backdrop");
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

  document.getElementById("hero-book").addEventListener("submit", (e) => {
    e.preventDefault();
    const cabin = document.getElementById("hero-cabin").value;
    const guests = document.getElementById("hero-guests").value;
    const checkIn = document.getElementById("hero-check-in").value;
    document.getElementById("room-select").value = cabin;
    document.getElementById("adults").value = guests;
    if (checkIn) document.getElementById("check-in").value = checkIn;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });

  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".room-card");
  const empty = document.getElementById("filter-empty");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      const key = btn.dataset.filter;
      let shown = 0;
      cards.forEach((card) => {
        const match = key === "all" || card.dataset.category === key;
        card.hidden = !match;
        if (match) shown += 1;
      });
      empty.hidden = shown > 0;
    });
  });

  document.querySelectorAll(".select-room").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("room-select").value = btn.dataset.room;
      document.getElementById("avail-room").value = btn.dataset.room;
      renderAvailability();
      updateEstimate();
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
  });

  const availRoom = document.getElementById("avail-room");
  const availGrid = document.getElementById("avail-grid");
  const availStatus = document.getElementById("avail-status");
  let selectedNights = [];

  function hashHeld(room, dayIndex) {
    let h = 0;
    const s = room + ":" + dayIndex;
    for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h % 5 === 0;
  }

  function nightsFromToday() {
    const days = [];
    const start = new Date();
    start.setHours(12, 0, 0, 0);
    for (let i = 1; i <= 14; i += 1) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      days.push(d);
    }
    return days;
  }

  function renderAvailability() {
    const room = availRoom.value;
    selectedNights = [];
    availGrid.innerHTML = "";
    nightsFromToday().forEach((date, index) => {
      const held = hashHeld(room, index);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "avail-day " + (held ? "is-held" : "is-open");
      btn.disabled = held;
      btn.dataset.date = iso(date);
      btn.innerHTML = "<small>" + date.toLocaleDateString("en-PH", { weekday: "short" }) + "</small><strong>" + date.getDate() + "</strong><span>" + (held ? "Held" : "Open") + "</span>";
      btn.addEventListener("click", () => onPickNight(btn.dataset.date));
      availGrid.appendChild(btn);
    });
    availStatus.textContent = "Sample calendar for " + ROOMS[room].name + ". Held nights are illustrative only.";
  }

  function onPickNight(dateStr) {
    if (selectedNights.includes(dateStr)) {
      selectedNights = selectedNights.filter((d) => d !== dateStr);
    } else if (selectedNights.length === 0) {
      selectedNights = [dateStr];
    } else {
      const all = nightsFromToday().map(iso);
      const a = all.indexOf(selectedNights[0]);
      const b = all.indexOf(dateStr);
      const [from, to] = a < b ? [a, b] : [b, a];
      selectedNights = all.slice(from, to + 1).filter((d, i) => {
        const btn = availGrid.querySelector('[data-date="' + d + '"]');
        return btn && !btn.disabled;
      });
    }
    availGrid.querySelectorAll(".avail-day").forEach((btn) => {
      btn.classList.toggle("is-selected", selectedNights.includes(btn.dataset.date));
    });
    if (!selectedNights.length) {
      availStatus.textContent = "Select an open night to start a sample stay.";
    } else {
      availStatus.textContent = selectedNights.length + " sample night(s) selected, from " + selectedNights[0] + ".";
    }
  }

  availRoom.addEventListener("change", renderAvailability);
  document.getElementById("avail-apply").addEventListener("click", () => {
    document.getElementById("room-select").value = availRoom.value;
    if (selectedNights.length) {
      document.getElementById("check-in").value = selectedNights[0];
      const last = new Date(selectedNights[selectedNights.length - 1] + "T12:00:00");
      last.setDate(last.getDate() + 1);
      document.getElementById("check-out").value = iso(last);
    }
    updateEstimate();
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });
  renderAvailability();

  const form = document.getElementById("booking-form");
  const confirmCard = document.getElementById("confirm-card");
  const formError = document.getElementById("form-error");

  function nightsBetween(a, b) {
    const start = new Date(a + "T12:00:00");
    const end = new Date(b + "T12:00:00");
    return Math.round((end - start) / 86400000);
  }

  function updateEstimate() {
    const roomId = document.getElementById("room-select").value;
    const cin = document.getElementById("check-in").value;
    const cout = document.getElementById("check-out").value;
    const nightsEl = document.getElementById("nights-value");
    const totalEl = document.getElementById("total-value");
    if (!roomId || !cin || !cout) {
      nightsEl.textContent = "—";
      totalEl.textContent = "Select dates and a room";
      return 0;
    }
    const nights = nightsBetween(cin, cout);
    if (nights < 1) {
      nightsEl.textContent = "—";
      totalEl.textContent = "Check-out must be after check-in";
      return 0;
    }
    let total = ROOMS[roomId].rate * nights;
    if (document.getElementById("addon-bed").checked) total += 900 * nights;
    if (document.getElementById("addon-breakfast").checked) total += 700 * nights;
    if (document.getElementById("addon-transfer").checked) total += 2200;
    nightsEl.textContent = String(nights);
    totalEl.textContent = peso(total) + " sample";
    return total;
  }

  ["room-select", "check-in", "check-out", "addon-bed", "addon-breakfast", "addon-transfer"].forEach((id) => {
    document.getElementById(id).addEventListener("change", updateEstimate);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    formError.hidden = true;
    const roomId = document.getElementById("room-select").value;
    const cin = document.getElementById("check-in").value;
    const cout = document.getElementById("check-out").value;
    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const adults = Number(document.getElementById("adults").value);
    if (!roomId || !cin || !cout || !name || !contact) {
      formError.hidden = false;
      formError.textContent = "Please complete room, dates, name, and contact.";
      return;
    }
    const nights = nightsBetween(cin, cout);
    if (nights < 1) {
      formError.hidden = false;
      formError.textContent = "Check-out must be after check-in.";
      return;
    }
    if (adults + Number(document.getElementById("kids").value) > ROOMS[roomId].capacity) {
      formError.hidden = false;
      formError.textContent = "Guest count exceeds the sample occupancy for this room.";
      return;
    }
    const total = updateEstimate();
    const details = document.getElementById("confirm-details");
    details.innerHTML = "";
    [
      ["Room", ROOMS[roomId].name],
      ["Check-in", cin],
      ["Check-out", cout],
      ["Guests", adults + " adults, " + document.getElementById("kids").value + " kids"],
      ["Name", name],
      ["Contact", contact],
      ["Sample total", peso(total)],
    ].forEach(([k, v]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = k;
      dd.textContent = v;
      details.appendChild(dt);
      details.appendChild(dd);
    });
    form.hidden = true;
    confirmCard.hidden = false;
  });

  document.getElementById("reset-form").addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    confirmCard.hidden = true;
    updateEstimate();
  });

  document.querySelectorAll(".faq-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  let galleryIndex = 0;
  function showGallery(i) {
    galleryIndex = (i + galleryItems.length) % galleryItems.length;
    const item = galleryItems[galleryIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  }
  document.querySelectorAll(".gallery-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      showGallery(Number(btn.dataset.index));
      lightbox.showModal();
    });
  });
  document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  document.querySelector(".lightbox-prev").addEventListener("click", () => showGallery(galleryIndex - 1));
  document.querySelector(".lightbox-next").addEventListener("click", () => showGallery(galleryIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.open) return;
    if (e.key === "ArrowLeft") showGallery(galleryIndex - 1);
    if (e.key === "ArrowRight") showGallery(galleryIndex + 1);
  });
})();
