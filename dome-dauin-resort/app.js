(function () {
  const STAYS = {
    "modern-dome": { name: "Beachfront Dome Modern", rate: 6000, capacity: 2 },
    "bamboo-dome": { name: "Beachfront Dome Bamboo", rate: 2900, capacity: 2 },
    "garden-suite": { name: "Garden Dome Suite", rate: 3500, capacity: 3 },
    "horizon-suite": { name: "Horizon Garden Suite", rate: 4200, capacity: 3 },
    "family-dome": { name: "Family Dome", rate: 3900, capacity: 6 },
    "beach-house": { name: "Beach House Villa", rate: 6000, capacity: 10 },
  };
  const PACKAGES = {
    "apo-snorkel": { name: "Apo Island Snorkel & Turtle Day Trip", rate: 2800, perGuest: true },
    "sanctuary-dive": { name: "Dauin Marine Sanctuary Dive Package", rate: 4500, perGuest: true },
    "weekend-escape": { name: "Weekend Beachfront Escape", rate: 3200, perGuest: false },
  };
  const SITES = {
    shore: {
      name: "Dauin shore",
      copy: "The resort sits on the Dauin coastline in Bonifacio. Sample stays open toward the sand, with the marine sanctuary just offshore.",
      list: ["Beachfront dome stays", "Dive gear rinse area listed on sample rooms", "About 25–30 minutes south of Dumaguete-Sibulan Airport"],
    },
    sanctuary: {
      name: "Dauin marine sanctuary",
      copy: "Shore and boat diving along a coastline known for muck dives, coral gardens, and easy boat access. The sanctuary dive package on this page is a sample itinerary.",
      list: ["Two guided sample dives", "Tanks, weights, and guide", "Sanctuary briefing"],
    },
    apo: {
      name: "Apo Island",
      copy: "Day trips for snorkeling, turtles, and clear water off one of the Visayas’ best-known island reefs. Boat time and park coordination are sample notes.",
      list: ["Round-trip boat from Dauin", "Snorkel set and life vest", "Packed lunch"],
    },
  };
  const peso = (n) => "₱" + n.toLocaleString("en-PH");

  const toggle = document.querySelector(".nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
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

  document.querySelectorAll(".pin").forEach((pin) => {
    pin.addEventListener("click", () => {
      document.querySelectorAll(".pin").forEach((p) => p.classList.toggle("is-active", p === pin));
      const site = SITES[pin.dataset.site];
      document.getElementById("map-site-name").textContent = site.name;
      document.getElementById("map-site-copy").textContent = site.copy;
      document.getElementById("map-site-list").innerHTML = site.list.map((item) => "<li>" + item + "</li>").join("");
    });
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      let shown = 0;
      document.querySelectorAll(".stay-card").forEach((card) => {
        const match = btn.dataset.filter === "all" || card.dataset.category === btn.dataset.filter;
        card.hidden = !match;
        if (match) shown += 1;
      });
      document.getElementById("filter-empty").hidden = shown > 0;
    });
  });

  document.querySelectorAll(".select-stay").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("stay-select").value = btn.dataset.stay;
      updateEstimate();
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll(".package-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".package-tab").forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      document.querySelectorAll(".package-panel").forEach((panel) => {
        const on = panel.id === tab.getAttribute("aria-controls");
        panel.classList.toggle("is-active", on);
        panel.hidden = !on;
      });
    });
  });
  document.querySelectorAll(".add-package").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("package-select").value = btn.dataset.package;
      updateEstimate();
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
  });

  function nightsBetween(a, b) {
    return Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 86400000);
  }
  function updateEstimate() {
    const stayId = document.getElementById("stay-select").value;
    const packId = document.getElementById("package-select").value;
    const cin = document.getElementById("check-in").value;
    const cout = document.getElementById("check-out").value;
    const guests = Number(document.getElementById("guests").value) || 1;
    const transfer = document.getElementById("transfer").checked;
    document.getElementById("stay-line").textContent = stayId ? STAYS[stayId].name : "Select a dome or villa";
    document.getElementById("package-line").textContent = packId ? PACKAGES[packId].name : "None";
    document.getElementById("transfer-line").textContent = transfer ? "Sample transfer added" : "Not added";
    if (!stayId || !cin || !cout) {
      document.getElementById("nights-value").textContent = "—";
      document.getElementById("total-value").textContent = "Select dates and a stay";
      return 0;
    }
    const nights = nightsBetween(cin, cout);
    if (nights < 1) {
      document.getElementById("nights-value").textContent = "—";
      document.getElementById("total-value").textContent = "Check-out must be after check-in";
      return 0;
    }
    let total = STAYS[stayId].rate * nights;
    if (packId) total += PACKAGES[packId].rate * (PACKAGES[packId].perGuest ? guests : 1);
    if (transfer) total += 1500;
    document.getElementById("nights-value").textContent = String(nights);
    document.getElementById("total-value").textContent = peso(total) + " sample";
    return total;
  }
  ["stay-select", "package-select", "check-in", "check-out", "guests", "transfer"].forEach((id) => {
    document.getElementById(id).addEventListener("change", updateEstimate);
  });

  const form = document.getElementById("booking-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("form-error");
    err.hidden = true;
    const stayId = document.getElementById("stay-select").value;
    const cin = document.getElementById("check-in").value;
    const cout = document.getElementById("check-out").value;
    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const guests = Number(document.getElementById("guests").value);
    if (!stayId || !cin || !cout || !name || !contact) {
      err.hidden = false;
      err.textContent = "Please complete stay, dates, name, and contact.";
      return;
    }
    if (nightsBetween(cin, cout) < 1) {
      err.hidden = false;
      err.textContent = "Check-out must be after check-in.";
      return;
    }
    if (guests > STAYS[stayId].capacity) {
      err.hidden = false;
      err.textContent = "Guest count exceeds the sample occupancy for this stay.";
      return;
    }
    const total = updateEstimate();
    const details = document.getElementById("confirm-details");
    details.innerHTML = "";
    [["Stay", STAYS[stayId].name], ["Package", document.getElementById("package-line").textContent], ["Dates", cin + " to " + cout], ["Guests", String(guests)], ["Name", name], ["Contact", contact], ["Sample total", peso(total)]].forEach(([k, v]) => {
      details.insertAdjacentHTML("beforeend", "<dt>" + k + "</dt><dd>" + v + "</dd>");
    });
    form.hidden = true;
    document.querySelector(".estimate-card").hidden = true;
    document.getElementById("confirm-card").hidden = false;
  });
  document.getElementById("reset-form").addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    document.querySelector(".estimate-card").hidden = false;
    document.getElementById("confirm-card").hidden = true;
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

  const items = Array.from(document.querySelectorAll(".gallery-item")).map((btn) => ({
    src: btn.querySelector("img").src.replace(/w=\d+/, "w=1600"),
    alt: btn.querySelector("img").alt,
    caption: btn.querySelector("span").textContent + " — illustrative concept photography",
  }));
  const lightbox = document.getElementById("lightbox");
  let index = 0;
  function show(i) {
    index = (i + items.length) % items.length;
    document.getElementById("lightbox-image").src = items[index].src;
    document.getElementById("lightbox-image").alt = items[index].alt;
    document.getElementById("lightbox-caption").textContent = items[index].caption;
  }
  document.querySelectorAll(".gallery-item").forEach((btn) => btn.addEventListener("click", () => {
    show(Number(btn.dataset.index));
    lightbox.hidden = false;
  }));
  document.querySelector(".lightbox-close").addEventListener("click", () => { lightbox.hidden = true; });
  document.querySelector(".lightbox-prev").addEventListener("click", () => show(index - 1));
  document.querySelector(".lightbox-next").addEventListener("click", () => show(index + 1));
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") lightbox.hidden = true;
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
})();
