(function () {
  const toggle = document.querySelector(".menu-toggle");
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

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      let shown = 0;
      document.querySelectorAll(".treatment-card").forEach((card) => {
        const match = btn.dataset.filter === "all" || card.dataset.category === btn.dataset.filter;
        card.hidden = !match;
        if (match) shown += 1;
      });
      document.getElementById("filter-empty").hidden = shown > 0;
    });
  });

  document.querySelectorAll(".book-treatment").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("treatment").value = btn.dataset.treatment;
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
  });

  const range = document.getElementById("ba-range");
  const beforeWrap = document.getElementById("ba-before-wrap");
  function setSplit(value) {
    beforeWrap.style.width = value + "%";
    range.setAttribute("aria-valuenow", String(value));
  }
  range.addEventListener("input", () => setSplit(range.value));
  setSplit(range.value);

  document.querySelectorAll(".journey-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".journey-tab").forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      document.getElementById("panel-path").hidden = tab.id !== "tab-path";
      document.getElementById("panel-aftercare").hidden = tab.id !== "tab-aftercare";
    });
  });

  const form = document.getElementById("booking-form");
  function setError(id, msg) {
    const el = document.getElementById(id);
    el.hidden = !msg;
    el.textContent = msg || "";
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const treatment = document.getElementById("treatment").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    setError("error-treatment", treatment ? "" : "Select a treatment.");
    setError("error-date", date ? "" : "Choose a date.");
    setError("error-time", time ? "" : "Choose a time.");
    setError("error-name", name ? "" : "Enter the client name.");
    setError("error-contact", mobile || email ? "" : "Share a mobile number, an email, or both.");
    if (!treatment || !date || !time || !name || !(mobile || email)) return;
    const summary = document.getElementById("confirm-summary");
    summary.innerHTML = "";
    [
      ["Treatment", treatment],
      ["Client type", form.querySelector('input[name="clientType"]:checked').value],
      ["Date", date],
      ["Time", time],
      ["Consultation", document.getElementById("consult").checked ? "Requested" : "Not added"],
      ["Name", name],
      ["Contact", [mobile, email].filter(Boolean).join(" · ")],
    ].forEach(([k, v]) => summary.insertAdjacentHTML("beforeend", "<dt>" + k + "</dt><dd>" + v + "</dd>"));
    form.hidden = true;
    const card = document.getElementById("confirm-card");
    card.hidden = false;
    card.focus();
  });
  document.getElementById("book-another").addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    document.getElementById("confirm-card").hidden = true;
  });

  document.querySelectorAll(".faq-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });
  });

  const lightbox = document.getElementById("lightbox");
  document.querySelectorAll(".gallery-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      document.getElementById("lightbox-image").src = img.src.replace(/w=\d+/, "w=1600");
      document.getElementById("lightbox-image").alt = img.alt;
      document.getElementById("lightbox-caption").textContent = btn.dataset.caption;
      lightbox.hidden = false;
    });
  });
  document.querySelector(".lightbox-close").addEventListener("click", () => { lightbox.hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lightbox.hidden = true; });
})();
