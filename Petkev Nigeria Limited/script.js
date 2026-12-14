(function () {
  "use strict";

  // Business WhatsApp number in international format, no plus sign
  var WHATSAPP_NUMBER = "2349023247583";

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
    if (e.target.tagName === "A") setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  // Enquiry form: validate, then open WhatsApp with the message filled in
  var form = document.getElementById("enquiry");
  var errorBox = document.getElementById("form-error");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var name = (data.get("name") || "").trim();
    var phone = (data.get("phone") || "").trim();
    var message = (data.get("message") || "").trim();
    var interest = data.get("interest");

    var ok = true;
    ["name", "phone", "message"].forEach(function (field) {
      var el = form.elements[field];
      var empty = !el.value.trim();
      el.classList.toggle("invalid", empty);
      if (empty) ok = false;
    });

    errorBox.hidden = ok;
    if (!ok) return;

    var text =
      "Hello Petkev Nigeria Limited,\n\n" +
      "Name: " + name + "\n" +
      "Phone: " + phone + "\n" +
      "Interested in: " + interest + "\n\n" +
      message;

    window.open(
      "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text),
      "_blank",
      "noopener"
    );
    form.reset();
  });

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();
})();
