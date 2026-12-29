(function () {
  const SIZE_MULTIPLIER = { sedan: 1, crossover: 1.22, large: 1.45 };
  const SIZE_LABEL = { sedan: "Sedan", crossover: "Crossover / SUV", large: "Large SUV / Van" };
  const PACKAGES = {
    signature: { name: "Signature Exterior & Interior Detail", base: 6500 },
    interior: { name: "Interior Deep Restoration", base: 4800 },
    correction: { name: "Paint Correction Detail", base: 12500 },
    ceramic2: { name: "Ceramic Essential · 2-year", base: 18500 },
    ceramic5: { name: "Ceramic Performance · 5-year", base: 32000 },
    ceramic7: { name: "Ceramic Ultimate · 7-year", base: 48000 },
    "ppf-front": { name: "Frontal PPF", base: 42000 },
    "ppf-impact": { name: "High-Impact PPF", base: 78000 },
    "ppf-full": { name: "Full-Body PPF Ultimate", base: 185000 }
  };

  const calcPackage = document.getElementById("calc-package");
  const calcTotal = document.getElementById("calc-total");
  const calcNote = document.getElementById("calc-note");
  const form = document.getElementById("booking-form");
  const formError = document.getElementById("form-error");
  const confirmCard = document.getElementById("confirm-card");
  const dateInput = document.getElementById("preferred-date");

  function peso(value) {
    return "₱" + Math.round(value).toLocaleString("en-PH");
  }

  function tomorrowISO() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().slice(0, 10);
  }

  function currentSize() {
    const checked = document.querySelector('input[name="size"]:checked');
    return checked ? checked.value : "sedan";
  }

  function refreshCalc() {
    const size = currentSize();
    const pkg = PACKAGES[calcPackage.value];
    const total = pkg.base * SIZE_MULTIPLIER[size];
    calcTotal.textContent = peso(total);
    calcNote.textContent = SIZE_LABEL[size] + " · " + pkg.name + " · sample rate";
  }

  document.querySelectorAll('input[name="size"]').forEach(function (input) {
    input.addEventListener("change", refreshCalc);
  });
  calcPackage.addEventListener("change", refreshCalc);

  document.getElementById("calc-book").addEventListener("click", function () {
    const size = currentSize();
    const pkg = PACKAGES[calcPackage.value];
    document.getElementById("vehicle-type").value = SIZE_LABEL[size];
    document.getElementById("service-tier").value = pkg.name;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });

  dateInput.min = tomorrowISO();

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;
    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("guest-contact").value.trim();
    if (!name || !contact || !document.getElementById("vehicle-type").value || !document.getElementById("service-tier").value || !dateInput.value || !document.getElementById("preferred-time").value) {
      formError.hidden = false;
      formError.textContent = "Please complete name, contact, vehicle, package, date, and time.";
      return;
    }
    if (dateInput.value < tomorrowISO()) {
      formError.hidden = false;
      formError.textContent = "Please choose a future date.";
      return;
    }
    document.getElementById("confirm-summary").innerHTML =
      "<div><dt>Name</dt><dd>" + name + "</dd></div>" +
      "<div><dt>Contact</dt><dd>" + contact + "</dd></div>" +
      "<div><dt>Vehicle</dt><dd>" + document.getElementById("vehicle-type").value + "</dd></div>" +
      "<div><dt>Package</dt><dd>" + document.getElementById("service-tier").value + "</dd></div>" +
      "<div><dt>When</dt><dd>" + dateInput.value + " · " + document.getElementById("preferred-time").value + "</dd></div>";
    form.hidden = true;
    confirmCard.hidden = false;
  });

  document.getElementById("book-another").addEventListener("click", function () {
    form.reset();
    form.hidden = false;
    confirmCard.hidden = true;
  });

  refreshCalc();
})();
