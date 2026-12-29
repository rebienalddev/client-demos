(function () {
  const QUESTIONS = [
    {
      prompt: "Which outline is closest to your face?",
      options: [
        { label: "Longer than it is wide, with a narrower jaw", value: "oblong" },
        { label: "Soft curves, similar width at forehead and jaw", value: "round" },
        { label: "Forehead wider than the jaw, with a pointed chin", value: "heart" },
        { label: "Strong jaw and similar width through the face", value: "square" },
        { label: "Cheekbones are the widest point", value: "oval" }
      ]
    },
    {
      prompt: "How would you describe your usual style?",
      options: [
        { label: "Quiet and barely-there", value: "minimal" },
        { label: "Classic optical, easy to wear daily", value: "classic" },
        { label: "A little sharper, more graphic", value: "graphic" }
      ]
    },
    {
      prompt: "Where will this pair spend most of the day?",
      options: [
        { label: "Screens and desk work", value: "work" },
        { label: "Everyday indoor and street wear", value: "everyday" },
        { label: "Outdoor light and driving", value: "sun" }
      ]
    }
  ];

  const SHAPES = {
    oblong: { name: "Round or oval", key: "round", copy: "A longer face often sits well with round or oval frames that add width. This is a sample styling note, not a fitting." },
    round: { name: "Soft square or rectangle", key: "square", copy: "Rounder faces often take a soft square or rectangle that adds a little structure. Confirm fit in clinic." },
    heart: { name: "Light round or rimless-feeling", key: "round", copy: "A wider forehead and narrower chin often pair with lighter, rounder frames. Sample recommendation only." },
    square: { name: "Round or oval", key: "round", copy: "A strong jaw often balances with rounder frames. Fit and prescription still need an in-clinic check." },
    oval: { name: "Most shapes, including wayfarer", key: "square", copy: "Oval faces can wear many sample shapes. A classic square or wayfarer is a common starting point." }
  };

  const menuToggle = document.querySelector(".menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.querySelector(".drawer-close");
  const form = document.getElementById("booking-form");
  const dateInput = document.getElementById("date");
  const collectionSelect = document.getElementById("collection");
  const frameHint = document.getElementById("frame-hint");
  const formError = document.getElementById("form-error");
  const confirmCard = document.getElementById("confirm-card");
  const confirmSummary = document.getElementById("confirm-summary");
  let step = 0;
  const answers = [];

  function tomorrowISO() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().slice(0, 10);
  }

  function openDrawer() {
    drawer.hidden = false;
    backdrop.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    drawerClose.focus();
  }

  function closeDrawer() {
    drawer.hidden = true;
    backdrop.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function shapeSvg(kind) {
    if (kind === "round") {
      return '<svg viewBox="0 0 160 80" aria-hidden="true"><circle cx="48" cy="40" r="26" fill="none" stroke="#0b5fff" stroke-width="4"/><circle cx="112" cy="40" r="26" fill="none" stroke="#0b5fff" stroke-width="4"/><path d="M74 40h12" stroke="#0b5fff" stroke-width="4"/></svg>';
    }
    return '<svg viewBox="0 0 160 80" aria-hidden="true"><rect x="18" y="18" width="54" height="44" rx="8" fill="none" stroke="#0b5fff" stroke-width="4"/><rect x="88" y="18" width="54" height="44" rx="8" fill="none" stroke="#0b5fff" stroke-width="4"/><path d="M72 40h16" stroke="#0b5fff" stroke-width="4"/></svg>';
  }

  function renderQuestion() {
    const q = QUESTIONS[step];
    document.getElementById("quiz-step").textContent = "Question " + (step + 1) + " of " + QUESTIONS.length;
    document.getElementById("quiz-question").textContent = q.prompt;
    const box = document.getElementById("quiz-options");
    box.innerHTML = "";
    q.options.forEach(function (opt) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = opt.label;
      btn.addEventListener("click", function () {
        answers[step] = opt.value;
        if (step < QUESTIONS.length - 1) {
          step += 1;
          renderQuestion();
        } else {
          showResult();
        }
      });
      box.appendChild(btn);
    });
  }

  function showResult() {
    const face = answers[0];
    const shape = SHAPES[face] || SHAPES.oval;
    document.getElementById("quiz-options").innerHTML = "";
    document.getElementById("quiz-question").textContent = "Your sample frame direction";
    document.getElementById("quiz-step").textContent = "Result";
    document.getElementById("quiz-result").hidden = false;
    document.getElementById("quiz-shape").textContent = shape.name;
    document.getElementById("quiz-copy").textContent = shape.copy + " Style note: " + answers[1] + ". Wear note: " + answers[2] + ".";
    document.getElementById("shape-preview").innerHTML = shapeSvg(shape.key);
    document.querySelectorAll(".frame-card").forEach(function (card) {
      card.hidden = false;
    });
  }

  function resetQuiz() {
    step = 0;
    answers.length = 0;
    document.getElementById("quiz-result").hidden = true;
    renderQuestion();
  }

  menuToggle.addEventListener("click", function () {
    if (drawer.hidden) openDrawer();
    else closeDrawer();
  });
  drawerClose.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeDrawer);
  });

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach(function (other) {
        const on = other === btn;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-pressed", on ? "true" : "false");
      });
      let shown = 0;
      document.querySelectorAll(".frame-card").forEach(function (card) {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
        if (match) shown += 1;
      });
      document.getElementById("filter-empty").hidden = shown > 0;
    });
  });

  document.querySelectorAll(".reserve-frame").forEach(function (btn) {
    btn.addEventListener("click", function () {
      collectionSelect.value = btn.dataset.collection.replace(/&amp;/g, "&");
      frameHint.textContent = "Reserved sample frame: " + btn.dataset.frame + ". Confirm fit in clinic.";
      document.getElementById("appointment").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("quiz-reset").addEventListener("click", resetQuiz);
  dateInput.min = tomorrowISO();

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    if (!document.getElementById("service").value || !collectionSelect.value || !dateInput.value || !document.getElementById("time").value || !document.getElementById("name").value.trim()) {
      formError.hidden = false;
      formError.textContent = "Please complete the service, collection, date, time, and patient name.";
      return;
    }
    if (!mobile && !email) {
      formError.hidden = false;
      formError.textContent = "Enter a mobile number, an email, or both.";
      return;
    }
    if (dateInput.value < tomorrowISO()) {
      formError.hidden = false;
      formError.textContent = "Please choose a future date.";
      return;
    }
    confirmSummary.innerHTML =
      "<div><dt>Service</dt><dd>" + document.getElementById("service").value + "</dd></div>" +
      "<div><dt>Collection</dt><dd>" + collectionSelect.value + "</dd></div>" +
      "<div><dt>Date</dt><dd>" + dateInput.value + " · " + document.getElementById("time").value + "</dd></div>" +
      "<div><dt>Patient</dt><dd>" + document.getElementById("name").value.trim() + "</dd></div>";
    form.parentElement.hidden = true;
    confirmCard.hidden = false;
  });

  document.getElementById("book-another").addEventListener("click", function () {
    form.reset();
    form.parentElement.hidden = false;
    confirmCard.hidden = true;
    frameHint.textContent = "Optional frame note appears here after you reserve from the catalog.";
  });

  renderQuestion();
})();
