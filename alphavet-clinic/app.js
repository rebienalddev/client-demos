(function () {
  const NOTES = {
    Dog: "Dog selected. Bring a leash and any vaccine card. Routine visits can be booked; urgent signs should go to the 24/7 desk.",
    Cat: "Cat selected. A secure carrier helps the visit stay calm. Open-mouth breathing in a cat is an emergency sign.",
    Other: "Other selected. Tell the desk the species on arrival so handling and housing can be planned.",
  };

  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  function setSpecies(value) {
    document.querySelectorAll(".pet-card").forEach((card) => {
      const on = card.dataset.species === value;
      card.classList.toggle("is-active", on);
      card.setAttribute("aria-pressed", String(on));
    });
    const radio = document.querySelector('input[name="species"][value="' + value + '"]');
    if (radio) radio.checked = true;
    document.getElementById("pet-note").textContent = NOTES[value];
  }
  document.querySelectorAll(".pet-card").forEach((card) => {
    card.addEventListener("click", () => {
      setSpecies(card.dataset.species);
      document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
    });
  });
  document.querySelectorAll('input[name="species"]').forEach((input) => {
    input.addEventListener("change", () => setSpecies(input.value));
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      let shown = 0;
      document.querySelectorAll(".service-card").forEach((card) => {
        const match = btn.dataset.filter === "all" || card.dataset.category === btn.dataset.filter;
        card.hidden = !match;
        if (match) shown += 1;
      });
      document.getElementById("filter-empty").hidden = shown > 0;
    });
  });

  document.querySelectorAll(".book-service").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("service").value = btn.dataset.service;
      const urgency = document.querySelector('input[name="urgency"][value="' + btn.dataset.urgency + '"]');
      if (urgency) urgency.checked = true;
      document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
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
    const service = document.getElementById("service").value;
    const species = form.querySelector('input[name="species"]:checked');
    const petName = document.getElementById("petName").value.trim();
    const petAge = document.getElementById("petAge").value.trim();
    const date = document.getElementById("date").value;
    const time = form.querySelector('input[name="time"]:checked');
    const urgency = form.querySelector('input[name="urgency"]:checked');
    const owner = document.getElementById("ownerName").value.trim();
    const contact = document.getElementById("contact").value.trim();
    setError("error-service", service ? "" : "Select a service.");
    setError("error-species", species ? "" : "Choose a pet type.");
    setError("error-petName", petName ? "" : "Enter the pet name.");
    setError("error-petAge", petAge ? "" : "Enter the pet age.");
    setError("error-date", date ? "" : "Choose a date.");
    setError("error-time", time ? "" : "Choose a time slot.");
    setError("error-urgency", urgency ? "" : "Choose urgency.");
    setError("error-ownerName", owner ? "" : "Enter the owner name.");
    setError("error-contact", contact ? "" : "Enter a mobile number or email.");
    if (!service || !species || !petName || !petAge || !date || !time || !urgency || !owner || !contact) return;
    const summary = document.getElementById("confirm-summary");
    summary.innerHTML = "";
    [["Service", service], ["Species", species.value], ["Pet", petName + " · " + petAge], ["Date", date], ["Time", time.value], ["Urgency", urgency.value], ["Owner", owner], ["Contact", contact]].forEach(([k, v]) => {
      summary.insertAdjacentHTML("beforeend", "<dt>" + k + "</dt><dd>" + v + "</dd>");
    });
    form.hidden = true;
    const card = document.getElementById("confirm-card");
    card.hidden = false;
    card.focus();
  });
  document.getElementById("book-another").addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    document.getElementById("confirm-card").hidden = true;
    setSpecies("Dog");
  });

  document.querySelectorAll(".faq-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });
  });
})();
