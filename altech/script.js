(function () {
  "use strict";

  var WHATSAPP = "2347039327401";
  var EMAIL = "info@altechnigeria.com";

  // Lucide-style icon paths (inline, no library needed)
  var ICONS = {
    hammer: '<path d="m15 12-8.5 8.5a2.1 2.1 0 0 1-3-3L12 9"/><path d="M17.6 15 22 10.6l-3-3L14.6 12"/><path d="m14 7 3-3 4 4-3 3"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
    cabinet: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M9 11v2M15 11v2"/>',
    desk: '<path d="M3 8h18M5 8v12M19 8v12M8 8v5h8V8"/>',
    grid: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
    canopy: '<path d="M3 9h18M5 9v11M19 9v11M3 9l3-5h12l3 5"/>'
  };

  var SERVICES = [
    { id: "build", cat: "build", icon: "hammer", title: "Building Construction & Remodeling",
      short: "Structural reconstruction, renovations & waterproofing.",
      points: ["Structural reconstruction", "Full property renovations", "Waterproofing"] },
    { id: "finishes", cat: "interior", icon: "layers", title: "Architectural Finishes & POP",
      short: "Luxury POP ceilings, interior & exterior styling.",
      points: ["Luxury POP ceilings", "Interior styling", "Exterior styling"] },
    { id: "kitchens", cat: "interior", icon: "cabinet", title: "Bespoke Kitchens & Wardrobes",
      short: "Custom kitchen fit-outs, pre-laminated plywood & HDF wardrobes.",
      points: ["Custom kitchen fit-outs", "Pre-laminated plywood wardrobes", "HDF wardrobes"] },
    { id: "office", cat: "interior", icon: "desk", title: "Corporate & Co-Working Furniture",
      short: "Sleek, ergonomic office furniture for shared workspaces.",
      points: ["Ergonomic office furniture", "Shared workspace layouts", "Sleek, durable finishes"] },
    { id: "concrete", cat: "exterior", icon: "grid", title: "Stamped Concrete & Exteriors",
      short: "Durable stamped concrete compound flooring.",
      points: ["Stamped concrete compound flooring", "Durable exterior surfaces"] },
    { id: "pergolas", cat: "exterior", icon: "canopy", title: "Pergolas & Carports",
      short: "Custom-fabricated steel and polycarbonate pergolas & carports.",
      points: ["Custom steel fabrication", "Polycarbonate roofing", "Pergolas and carports"] }
  ];

  function icon(name) {
    return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + "</svg>";
  }

  // Service cards
  var cards = document.getElementById("cards");
  cards.innerHTML = SERVICES.map(function (s) {
    return '<button class="card" data-cat="' + s.cat + '" data-id="' + s.id + '">' +
      icon(s.icon) + "<h3>" + s.title.replace(/&/g, "&amp;") + "</h3><p>" + s.short +
      '</p><span class="more">View details</span></button>';
  }).join("");

  // Category filter
  var chips = document.querySelectorAll(".chip");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.dataset.filter;
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      cards.querySelectorAll(".card").forEach(function (card) {
        card.hidden = !(f === "all" || card.dataset.cat === f);
      });
    });
  });

  // Detail modal
  var modal = document.getElementById("modal");
  cards.addEventListener("click", function (e) {
    var card = e.target.closest(".card");
    if (!card) return;
    var s = SERVICES.filter(function (x) { return x.id === card.dataset.id; })[0];
    document.getElementById("modal-title").textContent = s.title;
    document.getElementById("modal-desc").textContent = s.short;
    document.getElementById("modal-list").innerHTML = s.points.map(function (p) { return "<li>" + p + "</li>"; }).join("");
    modal.showModal();
  });
  document.getElementById("modal-close").addEventListener("click", function () { modal.close(); });
  document.getElementById("modal-cta").addEventListener("click", function () { modal.close(); });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("open", open);
  }
  toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  // Estimator form: WhatsApp or email
  var form = document.getElementById("quote-form");
  var errorBox = document.getElementById("form-error");
  var channel = "whatsapp";
  form.querySelectorAll("button[type=submit]").forEach(function (b) {
    b.addEventListener("click", function () { channel = b.dataset.channel; });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var ok = true;
    ["name", "phone"].forEach(function (f) {
      var empty = !form.elements[f].value.trim();
      form.elements[f].classList.toggle("invalid", empty);
      if (empty) ok = false;
    });
    errorBox.hidden = ok;
    if (!ok) return;

    var body =
      "Hello Altech Nigeria Limited,\n\n" +
      "I would like a site inspection and estimate.\n\n" +
      "Project type: " + d.get("type") + "\n" +
      "Location: " + d.get("location") + "\n" +
      "Name: " + d.get("name").trim() + "\n" +
      "Phone: " + d.get("phone").trim() + "\n" +
      "Details: " + ((d.get("details") || "").trim() || "None provided");

    if (channel === "email") {
      window.location.href = "mailto:" + EMAIL +
        "?subject=" + encodeURIComponent("Estimate request: " + d.get("type") + ", " + d.get("location")) +
        "&body=" + encodeURIComponent(body);
    } else {
      window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(body), "_blank", "noopener");
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
