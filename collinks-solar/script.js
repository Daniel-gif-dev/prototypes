(function () {
  "use strict";

  var WHATSAPP = "2348133175225";

  /* ---------- Mobile menu ---------- */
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

  /* ---------- Load calculator ---------- */
  var APPLIANCES = [
    { id: "led",    name: "LED Bulbs",                         watts: 15,   note: "15W each" },
    { id: "fan",    name: "Standing / Ceiling Fans",           watts: 75,   note: "75W each" },
    { id: "tv",     name: "Smart TVs",                         watts: 120,  note: "120W each" },
    { id: "fridge", name: "Refrigerator / Chest Freezer",      watts: 250,  note: "250W each" },
    { id: "laptop", name: "Laptops & Wi-Fi Router",            watts: 100,  note: "100W each" },
    { id: "ac",     name: "1.5HP Inverter Air Conditioner",    watts: 1200, note: "1200W each" },
    { id: "pump",   name: "Water Pumping Machine",             watts: 1000, note: "1000W each" }
  ];

  // Inverter tiers: max running watts each size should carry (about 80% of kVA rating)
  var TIERS = [
    { max: 1000, inverter: "1.5kVA", battery: "2.5kWh", bundle: "1.5kVA Basic Home & Office Backup" },
    { max: 2800, inverter: "3.5kVA", battery: "5kWh",   bundle: "3.5kVA / 5kWh Lithium Smart Home Bundle" },
    { max: 4000, inverter: "5kVA",   battery: "10kWh",  bundle: "5kVA / 10kWh Hybrid Executive Bundle" },
    { max: 8000, inverter: "10kVA",  battery: "15kWh",  bundle: "12kVA Heavy-Duty Commercial & Duplex System" },
    { max: 9600, inverter: "12kVA",  battery: "15kWh",  bundle: "12kVA Heavy-Duty Commercial & Duplex System" }
  ];

  var qty = {};
  APPLIANCES.forEach(function (a) { qty[a.id] = 0; });

  var list = document.getElementById("appliances");
  list.innerHTML = APPLIANCES.map(function (a) {
    return '<li>' +
      '<div class="ap-name">' + a.name.replace("&", "&amp;") + '<small>' + a.note + '</small></div>' +
      '<div class="qty">' +
        '<button type="button" data-id="' + a.id + '" data-step="-1" aria-label="Decrease ' + a.name.replace("&", "and") + '">&minus;</button>' +
        '<input type="number" id="q-' + a.id + '" min="0" max="99" value="0" inputmode="numeric" aria-label="' + a.name.replace("&", "and") + ' quantity">' +
        '<button type="button" data-id="' + a.id + '" data-step="1" aria-label="Increase ' + a.name.replace("&", "and") + '">+</button>' +
      '</div></li>';
  }).join("");

  var elWatts = document.getElementById("r-watts");
  var elInv = document.getElementById("r-inverter");
  var elBat = document.getElementById("r-battery");
  var elMatch = document.getElementById("r-match");
  var waCalc = document.getElementById("wa-calc");

  function clamp(n) {
    n = parseInt(n, 10);
    if (isNaN(n) || n < 0) return 0;
    return n > 99 ? 99 : n;
  }

  function sizeFor(watts) {
    for (var i = 0; i < TIERS.length; i++) {
      if (watts <= TIERS[i].max) return TIERS[i];
    }
    return { inverter: "12kVA or larger (custom system)", battery: "15kWh or more", bundle: "Custom system above 12kVA", custom: true };
  }

  function setValue(el, text, empty) {
    el.textContent = text;
    el.classList.toggle("empty-val", !!empty);
  }

  function update() {
    var total = 0, lines = [];
    APPLIANCES.forEach(function (a) {
      var n = qty[a.id];
      if (n > 0) {
        total += n * a.watts;
        lines.push("- " + n + " x " + a.name + " (" + a.watts + "W each) = " + (n * a.watts) + "W");
      }
    });

    elWatts.textContent = total.toLocaleString("en-NG") + " W";

    if (total === 0) {
      setValue(elInv, "Add appliances", true);
      setValue(elBat, "Add appliances", true);
      elMatch.hidden = true;
      waCalc.setAttribute("aria-disabled", "true");
      waCalc.href = "#calculator";
      return;
    }

    var t = sizeFor(total);
    setValue(elInv, t.inverter);
    setValue(elBat, t.battery + " Lithium");
    elMatch.hidden = false;
    elMatch.innerHTML = t.custom
      ? "Your load is above our standard bundles. <a href=\"#contact\">Contact us</a> for a custom system."
      : "Closest ready bundle: <a href=\"#bundles\">" + t.bundle.replace(/&/g, "&amp;") + "</a>";

    var msg =
      "Hello Collinks Solar,\n\n" +
      "This is my load estimate from your website:\n" +
      lines.join("\n") + "\n\n" +
      "Total running load: " + total + "W\n" +
      "Recommended inverter: " + t.inverter + "\n" +
      "Recommended lithium battery: " + t.battery + "\n\n" +
      "Please advise on the best package and price.";

    waCalc.removeAttribute("aria-disabled");
    waCalc.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
  }

  list.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-id]");
    if (!btn) return;
    var id = btn.dataset.id;
    qty[id] = clamp(qty[id] + parseInt(btn.dataset.step, 10));
    document.getElementById("q-" + id).value = qty[id];
    update();
  });

  list.addEventListener("input", function (e) {
    if (e.target.tagName !== "INPUT") return;
    var id = e.target.id.replace("q-", "");
    qty[id] = clamp(e.target.value);
    update();
  });

  list.addEventListener("change", function (e) {
    if (e.target.tagName !== "INPUT") return;
    var id = e.target.id.replace("q-", "");
    e.target.value = qty[id];
  });

  document.getElementById("reset").addEventListener("click", function () {
    APPLIANCES.forEach(function (a) {
      qty[a.id] = 0;
      document.getElementById("q-" + a.id).value = 0;
    });
    update();
  });

  /* ---------- Bundle filter ---------- */
  var chips = document.querySelectorAll(".chip");
  var bundles = document.querySelectorAll(".bundle[data-cat]");
  var emptyState = document.getElementById("empty-state");

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.dataset.filter, shown = 0;
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle("active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      bundles.forEach(function (b) {
        var show = f === "all" || b.dataset.cat === f;
        b.hidden = !show;
        if (show) shown++;
      });
      emptyState.hidden = shown !== 0;
    });
  });

  /* ---------- Bundle orders ---------- */
  document.getElementById("bundles-grid").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-bundle]");
    if (!btn) return;
    var msg =
      "Hello Collinks Solar,\n\n" +
      "I want to order: " + btn.dataset.bundle + "\n\n" +
      "Please send me the price, availability and delivery or installation details.";
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  update();
  document.getElementById("year").textContent = new Date().getFullYear();
})();
