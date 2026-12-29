(function () {
  const PACKAGES = {
    Wedding: {
      50: { label: "Wedding · 50 pax", rate: 58000 },
      100: { label: "Wedding · 100 pax", rate: 98000 },
      150: { label: "Wedding · 150 pax", rate: 138000 },
    },
    Debut: {
      50: { label: "Debut · 50 pax", rate: 48000 },
      100: { label: "Debut · 100 pax", rate: 82000 },
      150: { label: "Debut · 150 pax", rate: 115000 },
    },
    "Kiddie Party": {
      50: { label: "Kiddie & Family · 50 pax", rate: 32000 },
      100: { label: "Kiddie & Family · 100 pax", rate: 54000 },
      150: { label: "Kiddie & Family · 150 pax", rate: 76000 },
    },
    Corporate: {
      50: { label: "Corporate · 50 pax", rate: 28000 },
      100: { label: "Corporate · 100 pax", rate: 48000 },
      150: { label: "Corporate · 150 pax", rate: 68000 },
      venue: { label: "Venue-Only · up to 100 pax", rate: 5000 },
    },
  };
  const peso = (n) => "₱" + n.toLocaleString("en-PH");

  const toggle = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  function setDrawer(open) {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.hidden = !open;
    backdrop.hidden = !open;
  }
  toggle.addEventListener("click", () => setDrawer(drawer.hidden));
  document.querySelector(".drawer-close").addEventListener("click", () => setDrawer(false));
  backdrop.addEventListener("click", () => setDrawer(false));
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

  document.querySelectorAll("[data-package-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-package-tab]").forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      document.querySelectorAll("[data-package-panel]").forEach((panel) => {
        const on = panel.dataset.packagePanel === tab.dataset.packageTab;
        panel.hidden = !on;
        panel.classList.toggle("is-active", on);
      });
    });
  });
  document.querySelectorAll("[data-menu-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-menu-tab]").forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      document.querySelectorAll("[data-menu-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.menuPanel !== tab.dataset.menuTab;
        panel.classList.toggle("is-active", panel.dataset.menuPanel === tab.dataset.menuTab);
      });
    });
  });

  function lookup(type, tier) {
    if (tier === "venue") return PACKAGES.Corporate.venue;
    const group = PACKAGES[type] || PACKAGES.Wedding;
    return group[tier] || group[100];
  }
  function updateCalc() {
    const type = document.getElementById("calc-type").value;
    let tier = document.getElementById("calc-tier").value;
    if (tier === "venue" && type !== "Corporate") {
      document.getElementById("calc-tier").value = "100";
      tier = "100";
    }
    const pack = lookup(type, tier);
    const venue = document.getElementById("calc-venue").value === "offsite" ? "Off-site Catering" : "Lariosa's Events Place";
    document.getElementById("calc-total").textContent = peso(pack.rate);
    document.getElementById("calc-note").textContent = pack.label + " · " + venue + " · sample rate";
    return pack;
  }
  ["calc-type", "calc-tier", "calc-venue"].forEach((id) => document.getElementById(id).addEventListener("change", updateCalc));

  const eventType = document.getElementById("event-type");
  const packageSelect = document.getElementById("package-select");
  function fillPackages() {
    const type = eventType.value;
    packageSelect.innerHTML = '<option value="">Select a package</option>';
    const group = PACKAGES[type];
    if (!group) return;
    Object.keys(group).forEach((key) => {
      const opt = document.createElement("option");
      opt.value = group[key].label;
      opt.textContent = group[key].label + " · " + peso(group[key].rate) + " sample";
      opt.dataset.rate = String(group[key].rate);
      packageSelect.appendChild(opt);
    });
  }
  function updateInquiryEstimate() {
    const selected = packageSelect.selectedOptions[0];
    const rate = selected && selected.dataset.rate ? Number(selected.dataset.rate) : 0;
    document.getElementById("estimate-value").textContent = rate ? peso(rate) : "Select a package";
  }
  eventType.addEventListener("change", () => { fillPackages(); updateInquiryEstimate(); });
  packageSelect.addEventListener("change", updateInquiryEstimate);

  document.querySelectorAll(".select-package").forEach((btn) => {
    btn.addEventListener("click", () => {
      eventType.value = btn.dataset.eventType;
      fillPackages();
      packageSelect.value = btn.dataset.package;
      document.getElementById("guest-count").value = btn.dataset.guests;
      updateInquiryEstimate();
      document.getElementById("inquire").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll(".event-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".event-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      document.getElementById("calc-type").value = btn.dataset.event;
      updateCalc();
      document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("calc-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const pack = updateCalc();
    const type = document.getElementById("calc-type").value;
    eventType.value = type;
    fillPackages();
    packageSelect.value = pack.label;
    document.getElementById("guest-count").value = document.getElementById("calc-tier").value === "venue" ? "100" : document.getElementById("calc-tier").value;
    const venueValue = document.getElementById("calc-venue").value === "offsite" ? "Off-site Catering" : "Lariosa's Events Place";
    const venueRadio = document.querySelector('input[name="venue"][value="' + venueValue + '"]');
    if (venueRadio) venueRadio.checked = true;
    updateInquiryEstimate();
    document.getElementById("inquire").scrollIntoView({ behavior: "smooth" });
  });

  const form = document.getElementById("inquiry-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("form-error");
    err.hidden = true;
    const type = eventType.value;
    const pack = packageSelect.value;
    const date = document.getElementById("event-date").value;
    const guests = document.getElementById("guest-count").value;
    const name = document.getElementById("client-name").value.trim();
    const contact = document.getElementById("client-contact").value.trim();
    if (!type || !pack || !date || !guests || !name || !contact) {
      err.hidden = false;
      err.textContent = "Please complete event type, package, date, guest count, name, and contact.";
      return;
    }
    const details = document.getElementById("confirm-details");
    details.innerHTML = "";
    [["Event", type], ["Package", pack], ["Date", date], ["Guests", guests], ["Venue", form.querySelector('input[name="venue"]:checked').value], ["Name", name], ["Contact", contact], ["Sample budget", document.getElementById("estimate-value").textContent]].forEach(([k, v]) => {
      details.insertAdjacentHTML("beforeend", "<dt>" + k + "</dt><dd>" + v + "</dd>");
    });
    form.hidden = true;
    document.getElementById("confirm-panel").hidden = false;
  });
  document.getElementById("reset-inquiry").addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    document.getElementById("confirm-panel").hidden = true;
    fillPackages();
    updateInquiryEstimate();
  });

  document.querySelectorAll(".faq-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.nextElementSibling;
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
  document.getElementById("lightbox-prev").addEventListener("click", () => show(index - 1));
  document.getElementById("lightbox-next").addEventListener("click", () => show(index + 1));
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") lightbox.hidden = true;
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });

  eventType.value = "Wedding";
  fillPackages();
  packageSelect.value = "Wedding · 100 pax";
  updateInquiryEstimate();
  updateCalc();
})();
