(function () {
  const PROJECTS = {
    aquino: {
      title: "Aquino Residence",
      kicker: "Residential · Exterior",
      place: "Quezon City, Metro Manila",
      area: "Sample 280 sqm lot · 320 sqm floor",
      scope: "Architecture, exterior envelope, landscape court",
      type: "Residential",
      location: "Quezon City, Metro Manila",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative contemporary two-storey residence with layered stone and glass",
      desc: "A two-storey residence composed in stone, glass, and form. The published brief describes contemporary luxury with clean lines, layered materials, and a quieter street presence. Figures on this card are sample values for the concept preview.",
    },
    baisa: {
      title: "Baisa Residence",
      kicker: "Residential · Exterior & interior",
      place: "Binangonan, Rizal",
      area: "Sample 180 sqm lot · 210 sqm floor",
      scope: "Corner-house architecture and interior planning",
      type: "Residential",
      location: "Binangonan, Rizal",
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative modern corner house with clean volumes and a shaded entry",
      desc: "A modern classic two-storey corner house with efficient planning and a strong street face. Simple forms and material contrast define the published design. Photography and areas here are illustrative.",
    },
    townhouse: {
      title: "Three-Unit Townhouse",
      kicker: "Residential · Townhouse",
      place: "Quezon City, Metro Manila",
      area: "Sample 240 sqm lot · 360 sqm floor",
      scope: "Townhouse architecture and street facade",
      type: "Residential",
      location: "Quezon City, Metro Manila",
      image: "https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative modern townhouse facade with vertical planes and a cantilevered roof",
      desc: "A modern townhouse facade with vertical planes, cantilevered rooflines, and a restrained material palette for an urban Quezon City street. Sample areas are shown for this concept.",
    },
    minimalist: {
      title: "Modern Minimalist Interior",
      kicker: "Interior Fit-Out · Residential",
      place: "Quezon City, Metro Manila",
      area: "Sample 86 sqm floor area",
      scope: "Interior architecture, finishes, and loose furniture",
      type: "Fit-Out",
      location: "Quezon City, Metro Manila",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative warm minimalist living room with clean lines and timber furniture",
      desc: "A compact interior where clean lines meet warmer textures. The published note frames the rooms for everyday living and easy entertaining. Floor area and photography are sample content.",
    },
    hotel: {
      title: "Santorini Hotel Room",
      kicker: "Interior Fit-Out · Hospitality",
      place: "Quezon City, Metro Manila",
      area: "Sample 42 sqm guest room",
      scope: "Two-bed hotel room interior and FF&E direction",
      type: "Fit-Out",
      location: "Quezon City, Metro Manila",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative coastal hotel bedroom with pale plaster, linen, and warm light",
      desc: "A two-bed hotel room with a coastal, Santorini-leaning palette. The studio published this as a hospitality interior study. Room area and photography on this page are illustrative.",
    },
    kitchen: {
      title: "Restaurant Kitchen",
      kicker: "Commercial · Kitchen fit-out",
      place: "Tanay, Rizal",
      area: "Sample 64 sqm kitchen floor",
      scope: "Commercial kitchen planning and stainless equipment",
      type: "Commercial",
      location: "Tanay, Rizal",
      image: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative commercial kitchen with stainless equipment and a working cook line",
      desc: "A restaurant kitchen specified around stainless equipment for impact, corrosion, and heat. The commercial scope is taken from the studio’s published work; area and photography are sample values.",
    },
    marikina: {
      title: "Marikina Commercial Renovation",
      kicker: "Commercial · Renovation",
      place: "Marikina City, Metro Manila",
      area: "Sample 210 sqm floor area",
      scope: "Commercial renovation, planning, and site delivery",
      type: "Renovation",
      location: "Marikina City, Metro Manila",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative renovated commercial interior with open work floor and daylight",
      desc: "A commercial renovation in Marikina, referenced in the studio’s public updates as a project moving from planning into site work. Floor area and photography here are illustrative.",
    },
    office: {
      title: "Commonwealth Office Suite",
      kicker: "Commercial · Office fit-out",
      place: "Quezon City, Metro Manila",
      area: "Sample 145 sqm floor area",
      scope: "Workplace planning, partitions, and finishes",
      type: "Commercial",
      location: "Quezon City, Metro Manila",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative office fit-out with timber desks, glass partitions, and quiet lighting",
      desc: "A sample commercial fit-out written for this concept: workplace planning, quiet partitions, and durable finishes for a Quezon City suite. This card is illustrative portfolio content.",
    },
    fairview: {
      title: "Fairview House Renewal",
      kicker: "Renovation · Residential",
      place: "Quezon City, Metro Manila",
      area: "Sample 160 sqm lot · 190 sqm floor",
      scope: "Structural refresh, interior replan, and envelope repair",
      type: "Renovation",
      location: "Quezon City, Metro Manila",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
      alt: "Illustrative renovated living room with timber, linen, and a long clerestory window",
      desc: "A sample residential renovation for this concept preview: open the plan, repair the envelope, and bring daylight back into the main rooms. Areas and photography are illustrative.",
    },
  };

  const navToggle = document.querySelector(".nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.querySelector(".drawer-backdrop");
  const drawerClose = document.querySelector(".drawer-close");
  const form = document.getElementById("consult-form");
  const formError = document.getElementById("form-error");
  const confirmCard = document.getElementById("confirm-card");
  const confirmSummary = document.getElementById("confirm-summary");
  const resetConsult = document.getElementById("reset-consult");
  const filterEmpty = document.getElementById("filter-empty");
  const modal = document.getElementById("project-modal");
  const modalImage = document.getElementById("modal-image");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalPlace = document.getElementById("modal-place");
  const modalDesc = document.getElementById("modal-desc");
  const modalMeta = document.getElementById("modal-meta");
  const modalInquire = document.getElementById("modal-inquire");
  let activeProjectId = null;
  let lastFocus = null;

  function setDrawer(open) {
    drawer.hidden = !open;
    backdrop.hidden = !open;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  navToggle.addEventListener("click", function () {
    setDrawer(drawer.hidden);
  });
  drawerClose.addEventListener("click", function () {
    setDrawer(false);
  });
  backdrop.addEventListener("click", function () {
    setDrawer(false);
  });
  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setDrawer(false);
    });
  });

  document.querySelectorAll(".filter-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach(function (other) {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      let visible = 0;
      document.querySelectorAll(".project-card").forEach(function (card) {
        const categories = card.dataset.categories.split(" ");
        const show = filter === "all" || categories.indexOf(filter) !== -1;
        card.hidden = !show;
        if (show) visible += 1;
      });
      filterEmpty.hidden = visible !== 0;
    });
  });

  function fillModal(id) {
    const project = PROJECTS[id];
    if (!project) return;
    activeProjectId = id;
    modalImage.src = project.image;
    modalImage.alt = project.alt;
    modalKicker.textContent = project.kicker;
    modalTitle.textContent = project.title;
    modalPlace.textContent = project.place;
    modalDesc.textContent = project.desc;
    modalMeta.innerHTML =
      "<div><dt>Lot / floor</dt><dd>" + escapeHtml(project.area) + "</dd></div>" +
      "<div><dt>Scope</dt><dd>" + escapeHtml(project.scope) + "</dd></div>";
  }

  function openModal(id) {
    lastFocus = document.activeElement;
    fillModal(id);
    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
  }

  function closeModal() {
    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll("[data-open-project]").forEach(function (button) {
    button.addEventListener("click", function () {
      openModal(button.getAttribute("data-open-project"));
    });
  });

  document.querySelector(".modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) closeModal();
  });

  function prefillInquiry(id) {
    const project = PROJECTS[id];
    if (!project) return;
    document.getElementById("project-type").value = project.type;
    document.getElementById("project-area").value = project.area.replace("Sample ", "");
    document.getElementById("project-location").value = project.location;
    document.getElementById("project-brief").value =
      "Inquiry for a similar scope to " + project.title + " (" + project.scope + ").";
    document.getElementById("consult").scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("project-budget").focus();
  }

  document.querySelectorAll("[data-inquire]").forEach(function (button) {
    button.addEventListener("click", function () {
      prefillInquiry(button.getAttribute("data-inquire"));
    });
  });

  modalInquire.addEventListener("click", function () {
    const id = activeProjectId;
    closeModal();
    prefillInquiry(id);
  });

  document.querySelectorAll(".faq-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      const expanded = button.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".faq-btn").forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        document.getElementById(other.getAttribute("aria-controls")).hidden = true;
      });
      if (!expanded) {
        button.setAttribute("aria-expanded", "true");
        document.getElementById(button.getAttribute("aria-controls")).hidden = false;
      }
    });
  });

  function isContactValid(value) {
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobile = /^(?:\+63|0)9\d{9}$/;
    const compact = value.replace(/[\s-]/g, "");
    return email.test(value) || mobile.test(compact);
  }

  function showError(message) {
    formError.hidden = false;
    formError.textContent = message;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;

    const projectType = document.getElementById("project-type").value;
    const area = document.getElementById("project-area").value.trim();
    const budget = document.getElementById("project-budget").value;
    const location = document.getElementById("project-location").value.trim();
    const mode = document.getElementById("consult-mode").value;
    const name = document.getElementById("client-name").value.trim();
    const contact = document.getElementById("client-contact").value.trim();
    const brief = document.getElementById("project-brief").value.trim();

    if (!projectType) {
      showError("Please choose a project type.");
      document.getElementById("project-type").focus();
      return;
    }
    if (!area) {
      showError("Please enter an approximate lot or floor area.");
      document.getElementById("project-area").focus();
      return;
    }
    if (!budget) {
      showError("Please choose a sample budget range.");
      document.getElementById("project-budget").focus();
      return;
    }
    if (!location) {
      showError("Please enter the project location.");
      document.getElementById("project-location").focus();
      return;
    }
    if (!mode) {
      showError("Please choose a consultation mode.");
      document.getElementById("consult-mode").focus();
      return;
    }
    if (!name) {
      showError("Please enter your name.");
      document.getElementById("client-name").focus();
      return;
    }
    if (!isContactValid(contact)) {
      showError("Please enter a valid email address or Philippine mobile number.");
      document.getElementById("client-contact").focus();
      return;
    }
    if (brief.length < 12) {
      showError("Please add a short project brief.");
      document.getElementById("project-brief").focus();
      return;
    }

    const reference = "ARC-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-" + String(Math.floor(Math.random() * 9000) + 1000);
    const rows = [
      ["Reference", reference],
      ["Project type", projectType],
      ["Area", area],
      ["Budget", budget],
      ["Location", location],
      ["Consultation", mode],
      ["Name", name],
      ["Contact", contact],
      ["Brief", brief],
    ];

    confirmSummary.innerHTML = rows
      .map(function (row) {
        return "<div><dt>" + escapeHtml(row[0]) + "</dt><dd>" + escapeHtml(row[1]) + "</dd></div>";
      })
      .join("");

    form.hidden = true;
    confirmCard.hidden = false;
    confirmCard.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  resetConsult.addEventListener("click", function () {
    form.reset();
    form.hidden = false;
    confirmCard.hidden = true;
    formError.hidden = true;
  });

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("keydown", function (event) {
    if (!drawer.hidden && event.key === "Escape") {
      setDrawer(false);
    }
  });
})();
