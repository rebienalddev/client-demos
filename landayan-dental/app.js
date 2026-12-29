(function () {
  const REGIONS = {
    front: {
      cat: "Alignment & restoration",
      title: "Front teeth",
      copy: "Cosmetic and restorative conversations often start with color, shape, and everyday comfort. The clinic’s published principle is to conserve natural tooth structure whenever treatment allows.",
      services: ["Cosmetic Dentistry", "Restorative Dentistry", "Orthodontics"],
    },
    bite: {
      cat: "Alignment & Bite",
      title: "Bite and jaw",
      copy: "Bite alignment and jaw-joint comfort are listed as coordinated specialties. This explorer only helps you name the visit; the clinic confirms the plan in person.",
      services: ["Orthodontics", "TMJ Disorder Management"],
    },
    molars: {
      cat: "Implants & Restoration",
      title: "Molars and missing teeth",
      copy: "Chewing comfort, replacement of missing teeth, and surgical care when a tooth cannot be kept are grouped here as sample visit types.",
      services: ["Oral Implantology", "Prosthodontics", "Oral Surgery", "Endodontics"],
    },
    gums: {
      cat: "Preventive & Family",
      title: "Gums and supporting bone",
      copy: "Periodontal care covers the gums and supporting bone, from early inflammation to more involved treatment.",
      services: ["Periodontics"],
    },
    kids: {
      cat: "Preventive & Family",
      title: "Children’s visits",
      copy: "Pedodontics covers gentle first visits, prevention, and treatment paced to a young patient’s comfort. A parent or guardian should accompany a child.",
      services: ["Pedodontics"],
    },
  };

  const navToggle = document.getElementById("nav-toggle");
  const sideNav = document.getElementById("site-nav");
  navToggle.addEventListener("click", () => {
    const open = !sideNav.classList.contains("is-open");
    sideNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  });
  sideNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    sideNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }));

  function fillService(name) {
    document.getElementById("service").value = name;
    document.getElementById("hero-service").value = name;
    document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
  }

  function renderRegion(key) {
    const region = REGIONS[key];
    document.getElementById("tooth-cat").textContent = region.cat;
    document.getElementById("tooth-title").textContent = region.title;
    document.getElementById("tooth-copy").textContent = region.copy;
    const wrap = document.getElementById("tooth-services");
    wrap.innerHTML = "";
    region.services.forEach((name) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "text-link";
      btn.textContent = "Book " + name;
      btn.addEventListener("click", () => fillService(name));
      wrap.appendChild(btn);
    });
  }
  document.querySelectorAll(".tooth-hotspots button").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tooth-hotspots button").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderRegion(btn.dataset.region);
    });
  });
  renderRegion("front");

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      let shown = 0;
      document.querySelectorAll(".service").forEach((card) => {
        const match = btn.dataset.filter === "all" || card.dataset.category === btn.dataset.filter;
        card.hidden = !match;
        if (match) shown += 1;
      });
      document.getElementById("filter-empty").hidden = shown > 0;
    });
  });
  document.querySelectorAll(".book-service").forEach((btn) => btn.addEventListener("click", () => fillService(btn.dataset.service)));

  document.getElementById("hero-book").addEventListener("submit", (e) => {
    e.preventDefault();
    const value = document.getElementById("hero-service").value;
    if (value) document.getElementById("service").value = value;
    document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
  });

  const form = document.getElementById("booking-form");
  function setError(id, message) {
    const el = document.getElementById(id);
    el.hidden = !message;
    el.textContent = message || "";
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const time = form.querySelector('input[name="time"]:checked');
    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    setError("error-service", service ? "" : "Select a specialty.");
    setError("error-date", date ? "" : "Choose a preferred date.");
    setError("error-time", time ? "" : "Choose a time slot.");
    setError("error-name", name ? "" : "Enter the patient name.");
    setError("error-mobile", mobile ? "" : "Enter a mobile number.");
    setError("error-email", email ? "" : "Enter an email.");
    if (!service || !date || !time || !name || !mobile || !email) return;
    const summary = document.getElementById("confirm-summary");
    summary.innerHTML = "";
    [
      ["Specialty", service],
      ["Date", date],
      ["Time", time.value],
      ["Patient type", form.querySelector('input[name="patientType"]:checked').value],
      ["Name", name],
      ["Mobile", mobile],
      ["Email", email],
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
})();
