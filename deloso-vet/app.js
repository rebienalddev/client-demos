(function () {
  const schedules = {
    dog: [
      { age: "6–8 weeks", title: "First puppy visit", text: "Exam, deworming discussion, and the first core vaccine conversation." },
      { age: "10–12 weeks", title: "Core booster", text: "Follow-up core vaccines and a check on growth, appetite, and parasites." },
      { age: "14–16 weeks", title: "Puppy series close", text: "Final puppy boosters in the sample series, plus lifestyle notes for walks and social visits." },
      { age: "4–6 months", title: "Rabies window", text: "Anti-rabies vaccination after a brief exam, with the certificate kept for city records." },
      { age: "1 year", title: "First adult boosters", text: "Yearly core and rabies review, plus a wellness exam." },
      { age: "Adult years", title: "Annual wellness", text: "Boosters as due, dental check, and a plan for senior screening later on." }
    ],
    cat: [
      { age: "6–8 weeks", title: "First kitten visit", text: "Exam, deworming discussion, and the first core vaccine conversation." },
      { age: "10–12 weeks", title: "Core booster", text: "Follow-up core vaccines and a check on litter habits, appetite, and parasites." },
      { age: "14–16 weeks", title: "Kitten series close", text: "Final kitten boosters in the sample series, plus indoor-lifestyle notes." },
      { age: "4–6 months", title: "Rabies window", text: "Anti-rabies vaccination after a brief exam, with the certificate kept for records." },
      { age: "1 year", title: "First adult boosters", text: "Yearly core and rabies review, plus a wellness exam." },
      { age: "Adult years", title: "Annual wellness", text: "Boosters as due, dental check, and a quieter plan for senior cats." }
    ]
  };

  const timeline = document.getElementById("vaccine-timeline");
  function renderTimeline(species) {
    timeline.innerHTML = schedules[species].map((item) => `<li><p>${item.age}</p><h3>${item.title}</h3><p>${item.text}</p></li>`).join("");
  }
  renderTimeline("dog");
  document.querySelectorAll(".species-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".species-btn").forEach((item) => {
        item.classList.toggle("is-active", item === btn);
        item.setAttribute("aria-selected", item === btn ? "true" : "false");
      });
      renderTimeline(btn.dataset.species);
    });
  });

  const vetServices = ["Consultations & Checkups", "Core Vaccinations & Deworming", "Spay/Neuter & Soft-Tissue Surgery", "Lab Diagnostics & Ultrasound", "Dental Care"];
  const groomServices = ["Full-Service Pet Grooming"];
  const serviceSelect = document.getElementById("service");
  function fillServices(visit) {
    const list = visit === "Pet Grooming" ? groomServices : vetServices;
    serviceSelect.innerHTML = '<option value="">Select a service</option>' + list.map((item) => `<option>${item}</option>`).join("");
  }
  fillServices("Veterinary Visit");
  document.querySelectorAll('input[name="visitType"]').forEach((input) => {
    input.addEventListener("change", () => fillServices(input.value));
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((item) => {
        item.classList.toggle("is-active", item === btn);
        item.setAttribute("aria-pressed", item === btn ? "true" : "false");
      });
      let visible = 0;
      document.querySelectorAll(".service-row").forEach((row) => {
        const show = btn.dataset.filter === "all" || row.dataset.category === btn.dataset.filter;
        row.hidden = !show;
        if (show) visible += 1;
      });
      document.getElementById("filter-empty").hidden = visible > 0;
    });
  });

  document.querySelectorAll(".book-service").forEach((btn) => {
    btn.addEventListener("click", () => {
      const visit = btn.dataset.visit === "grooming" ? "Pet Grooming" : "Veterinary Visit";
      document.querySelector(`input[name="visitType"][value="${visit}"]`).checked = true;
      fillServices(visit);
      serviceSelect.value = btn.dataset.service;
      document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
    });
  });

  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  const backdrop = document.getElementById("nav-backdrop");
  function setNav(open) {
    nav.hidden = !open;
    backdrop.hidden = !open;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }
  toggle.addEventListener("click", () => setNav(nav.hidden));
  backdrop.addEventListener("click", () => setNav(false));
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setNav(false)));

  const form = document.getElementById("booking-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = document.getElementById("form-error");
    const petType = form.querySelector('input[name="petType"]:checked');
    const time = form.querySelector('input[name="time"]:checked');
    error.hidden = true;
    if (!serviceSelect.value || !petType || !time || !form.petName.value.trim() || !form.breedAge.value.trim() || !form.date.value || !form.ownerName.value.trim() || !form.mobile.value.trim()) {
      error.hidden = false;
      error.textContent = "Please complete the visit details, pet information, date, time, and owner contact.";
      return;
    }
    const summary = document.getElementById("confirm-summary");
    summary.innerHTML = "";
    [
      ["Visit", form.querySelector('input[name="visitType"]:checked').value],
      ["Service", serviceSelect.value],
      ["Pet", form.petName.value.trim() + " · " + petType.value],
      ["Date", form.date.value + " · " + time.value],
      ["Owner", form.ownerName.value.trim()]
    ].forEach(([label, value]) => {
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
    fillServices("Veterinary Visit");
    form.hidden = false;
    document.getElementById("confirm-card").hidden = true;
  });
})();
