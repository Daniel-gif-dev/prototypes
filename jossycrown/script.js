(function () {
  "use strict";

  var WHATSAPP = "2348027219133";

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("open", open);
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  // Estimator
  var service = document.getElementById("service");
  var location_ = document.getElementById("location");
  var size = document.getElementById("size");
  var waBtn = document.getElementById("wa-btn");

  function setText(id, value) { document.getElementById(id).textContent = value; }

  function siteVisit(loc) {
    if (loc.indexOf("Ajah") === 0) return "within 24 hours";
    if (loc.indexOf("Sangotedo") === 0) return "within 1 to 2 working days";
    return "within 2 to 3 working days";
  }

  function followUp(svc, sz) {
    if (svc === "Building Material Supply") {
      return {
        title: "Delivery schedule",
        text: "We confirm prices and your delivery date after checking site access, usually within 1 to 2 working days."
      };
    }
    var span = sz.indexOf("Small") === 0 ? "1 to 2 working days"
             : sz.indexOf("Medium") === 0 ? "3 to 4 working days"
             : "5 to 7 working days";
    return {
      title: "Written quote",
      text: "Your itemised quote for materials and labour follows " + span + " after the site visit."
    };
  }

  function update() {
    var svc = service.value, loc = location_.value, sz = size.value;
    setText("r-service", svc);
    setText("r-location", loc);
    setText("r-size", sz);

    setText("t1-title", "Site visit");
    setText("t1-text", "We aim to visit your property " + siteVisit(loc) + " of confirming your request.");
    var f = followUp(svc, sz);
    setText("t2-title", f.title);
    setText("t2-text", f.text);

    var msg =
      "Hello Jossycrown Building Contractor,\n\n" +
      "I would like a free site estimate.\n\n" +
      "Service needed: " + svc + "\n" +
      "Property location: " + loc + "\n" +
      "Project size: " + sz + "\n\n" +
      "Please let me know a convenient time for a site visit.";
    waBtn.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
  }

  [service, location_, size].forEach(function (el) {
    el.addEventListener("change", update);
  });

  // Service cards preselect the estimator
  document.getElementById("cards").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-service]");
    if (!btn) return;
    service.value = btn.dataset.service;
    update();
    document.getElementById("estimator").scrollIntoView({ behavior: "smooth" });
    service.focus({ preventScroll: true });
  });

  update();
  document.getElementById("year").textContent = new Date().getFullYear();
})();
