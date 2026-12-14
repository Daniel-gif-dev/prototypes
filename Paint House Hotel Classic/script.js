(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config) {
    console.error("SITE_CONFIG is missing. Ensure config.js is loaded before script.js.");
    return;
  }

  const ICONS = {
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    car:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17H3v-5l2.5-5h13L21 12v5h-2"/><circle cx="7.5" cy="17.5" r="2"/><circle cx="16.5" cy="17.5" r="2"/><path d="M9.5 17.5h5"/></svg>',
    wifi:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    coffee:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>',
    snowflake:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function buildWhatsAppUrl(message) {
    const num = String(config.business.whatsappNumber || "").replace(/\D/g, "");
    const encoded = encodeURIComponent(message || "");
    return `https://wa.me/${num}?text=${encoded}`;
  }

  function applyThemeAndMeta() {
    const root = document.documentElement;
    if (config.colors) {
      if (config.colors.primary) root.style.setProperty("--color-primary", config.colors.primary);
      if (config.colors.accent) root.style.setProperty("--color-accent", config.colors.accent);
      if (config.colors.background) root.style.setProperty("--color-background", config.colors.background);
      if (config.colors.text) root.style.setProperty("--color-text", config.colors.text);
    }

    if (config.meta && config.meta.title) {
      document.title = config.meta.title;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && config.meta && config.meta.description) {
      metaDesc.setAttribute("content", config.meta.description);
    }

    document.querySelectorAll("[data-icon]").forEach((node) => {
      const key = node.getAttribute("data-icon");
      if (ICONS[key]) {
        node.innerHTML = ICONS[key];
      }
    });
  }

  function renderHeader() {
    document.querySelectorAll('[data-config="business-name"]').forEach((node) => {
      node.textContent = config.business.name;
    });
    document.querySelectorAll('[data-config="business-city"]').forEach((node) => {
      node.textContent = config.business.city;
    });

    const desktopNav = document.getElementById("desktop-nav");
    const mobileNav = document.getElementById("mobile-nav");
    desktopNav.innerHTML = "";
    mobileNav.innerHTML = "";

    (config.navigation || []).forEach((item) => {
      const desktopLink = el("a", "", item.label);
      desktopLink.href = item.href;
      desktopNav.appendChild(desktopLink);

      const mobileLink = el("a", "", item.label);
      mobileLink.href = item.href;
      mobileLink.addEventListener("click", closeMobileMenu);
      mobileNav.appendChild(mobileLink);
    });

    const waUrl = buildWhatsAppUrl(config.hero.primaryCtaMessage);
    const headerWaBtn = document.getElementById("header-whatsapp-btn");
    const mobileWaBtn = document.getElementById("mobile-whatsapp-btn");
    headerWaBtn.href = waUrl;
    mobileWaBtn.href = waUrl;

    const mobileHours = document.getElementById("mobile-hours");
    mobileHours.textContent = `${config.business.hours} · ${config.business.phone}`;
  }

  function renderHero() {
    const heroImg = document.getElementById("hero-image");
    heroImg.src = config.hero.backgroundImage;
    heroImg.alt = config.hero.backgroundAlt;
    heroImg.addEventListener("error", () => {
      heroImg.style.display = "none";
    });

    document.getElementById("hero-eyebrow").textContent = config.hero.eyebrow;

    const roomCountBadge = document.getElementById("hero-room-count");
    if (config.business.roomCountNote && config.business.roomCountNote.label) {
      const suffix = config.business.roomCountNote.confirmWithClient ? " [Confirm with client]" : "";
      roomCountBadge.textContent = `${config.business.roomCountNote.label}${suffix}`;
    } else {
      roomCountBadge.hidden = true;
    }

    document.getElementById("hero-headline").textContent = config.hero.headline;
    document.getElementById("hero-subheadline").textContent = config.hero.subheadline;
    document.getElementById("hero-primary-label").textContent = config.hero.primaryCtaLabel;
    document.getElementById("hero-secondary-label").textContent = config.hero.secondaryCtaLabel;

    document.getElementById("hero-whatsapp-btn").href = buildWhatsAppUrl(
      config.hero.primaryCtaMessage
    );
    document.getElementById("hero-rooms-btn").href = config.hero.secondaryCtaHref;
  }

  function renderTrustBar() {
    const grid = document.getElementById("trust-grid");
    grid.innerHTML = "";

    (config.trustBar || []).forEach((item) => {
      const li = el("li", "trust-item");
      const iconWrap = el("span", "trust-icon");
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.innerHTML = ICONS[item.icon] || ICONS.clock;

      const textWrap = el("span", "trust-text");
      textWrap.appendChild(document.createTextNode(item.label));

      if (item.confirmWithClient) {
        textWrap.appendChild(el("span", "confirm-badge confirm-badge--light", "[Confirm with client]"));
      }

      li.append(iconWrap, textWrap);
      grid.appendChild(li);
    });
  }

  function renderRooms() {
    const sec = config.roomsSection;
    document.getElementById("rooms-eyebrow").textContent = sec.eyebrow;
    document.getElementById("rooms-title").textContent = sec.title;
    document.getElementById("rooms-subtitle").textContent = sec.subtitle;

    const capacityPill = document.getElementById("rooms-capacity-pill");
    capacityPill.innerHTML = "";
    if (config.business.roomCountNote && config.business.roomCountNote.label) {
      capacityPill.appendChild(document.createTextNode(config.business.roomCountNote.label));
      if (config.business.roomCountNote.confirmWithClient) {
        capacityPill.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
      }
    }

    const grid = document.getElementById("rooms-grid");
    grid.innerHTML = "";

    (sec.rooms || []).forEach((room) => {
      const card = el("article", "room-card");

      const media = el("div", "room-media");
      const img = el("img", "room-image");
      img.src = room.image;
      img.alt = room.imageAlt;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        if (img.src !== sec.fallbackImage) {
          img.src = sec.fallbackImage;
        }
      });
      media.appendChild(img);

      const body = el("div", "room-body");
      const header = el("div", "room-header");
      header.appendChild(el("h3", "room-name", room.name));
      header.appendChild(el("span", "room-rate", room.rateLabel));

      const desc = el("p", "room-description", room.description);

      const actions = el("div", "room-actions");
      const waLink = el("a", "btn btn-accent btn-block");
      waLink.href = buildWhatsAppUrl(
        `Hello ${config.business.name}, I would like to enquire about availability and rates for the ${room.name} room.`
      );
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";

      const waIcon = el("span", "btn-icon");
      waIcon.setAttribute("aria-hidden", "true");
      waIcon.innerHTML = ICONS.whatsapp;
      waLink.append(waIcon, el("span", "", "Enquire on WhatsApp"));

      const formLink = el("a", "btn btn-outline-primary btn-sm btn-block", "Use Booking Form");
      formLink.href = "#booking-enquiry";
      formLink.addEventListener("click", () => {
        const roomSelect = document.getElementById("room-type");
        if (roomSelect) {
          roomSelect.value = room.name;
        }
      });

      actions.append(waLink, formLink);
      body.append(header, desc, actions);
      card.append(media, body);
      grid.appendChild(card);
    });
  }

  function renderAmenities() {
    const sec = config.amenitiesSection;
    document.getElementById("amenities-eyebrow").textContent = sec.eyebrow;
    document.getElementById("amenities-title").textContent = sec.title;
    document.getElementById("amenities-subtitle").textContent = sec.subtitle;

    const grid = document.getElementById("amenities-grid");
    grid.innerHTML = "";

    (sec.items || []).forEach((item) => {
      const card = el("article", "amenity-card");

      const top = el("div", "amenity-top");
      const iconWrap = el("div", "amenity-icon-wrap");
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.innerHTML = ICONS[item.icon] || ICONS.shield;
      top.appendChild(iconWrap);

      if (item.confirmWithClient) {
        top.appendChild(el("span", "confirm-badge", item.tagText || "[Confirm with client]"));
      } else if (item.tagText) {
        top.appendChild(el("span", "confirmed-pill", item.tagText));
      }

      const title = el("h3", "amenity-title", item.title);
      const desc = el("p", "amenity-desc", item.description);

      card.append(top, title, desc);
      grid.appendChild(card);
    });
  }

  function renderBookingSteps() {
    const sec = config.bookingStepsSection;
    document.getElementById("steps-eyebrow").textContent = sec.eyebrow;
    document.getElementById("steps-title").textContent = sec.title;
    document.getElementById("steps-subtitle").textContent = sec.subtitle;

    const grid = document.getElementById("steps-grid");
    grid.innerHTML = "";

    (sec.steps || []).forEach((step) => {
      const li = el("li", "step-card");
      li.append(
        el("span", "step-number", step.number),
        el("h3", "step-title", step.title),
        el("p", "step-desc", step.description)
      );
      grid.appendChild(li);
    });
  }

  function renderTestimonials() {
    const sec = config.testimonialsSection;
    document.getElementById("testimonials-eyebrow").textContent = sec.eyebrow;
    document.getElementById("testimonials-title").textContent = sec.title;
    document.getElementById("testimonials-subtitle").textContent = sec.subtitle;

    const grid = document.getElementById("testimonials-grid");
    grid.innerHTML = "";

    (sec.items || []).forEach((item) => {
      const card = el("article", "testimonial-card");
      card.append(
        el("span", "testimonial-label", item.label),
        el("p", "testimonial-body", item.placeholderBody),
        el("p", "testimonial-source", item.sourceNote)
      );
      grid.appendChild(card);
    });
  }

  function renderContactAndForm() {
    document.getElementById("contact-hotel-name").textContent = config.business.name;
    document.getElementById("contact-hotel-type").textContent = config.business.type;

    const detailsList = document.getElementById("contact-details");
    detailsList.innerHTML = "";

    const rows = [
      { label: "Address", value: config.business.address },
      { label: "Phone & WhatsApp", value: config.business.phone, href: config.business.phoneHref },
      { label: "Reception Hours", value: config.business.hours }
    ];

    rows.forEach((row) => {
      const wrapper = el("div", "contact-item");
      const dt = el("dt", "", row.label);
      const dd = el("dd");
      if (row.href) {
        const link = el("a", "", row.value);
        link.href = row.href;
        dd.appendChild(link);
      } else {
        dd.textContent = row.value;
      }
      wrapper.append(dt, dd);
      detailsList.appendChild(wrapper);
    });

    document.getElementById("contact-directions-btn").href = config.business.mapsUrl;
    document.getElementById("contact-call-btn").href = config.business.phoneHref;

    // Form texts & options
    document.getElementById("enquiry-eyebrow").textContent = config.bookingForm.eyebrow;
    document.getElementById("enquiry-title").textContent = config.bookingForm.title;
    document.getElementById("enquiry-subtitle").textContent = config.bookingForm.subtitle;
    document.getElementById("form-submit-btn").textContent = config.bookingForm.submitButtonLabel;
    document.getElementById("form-direct-whatsapp").href = buildWhatsAppUrl(
      `Hello ${config.business.name}, I would like to make a booking enquiry.`
    );

    const guestSelect = document.getElementById("guest-count");
    guestSelect.innerHTML = "";
    (config.bookingForm.guestsOptions || ["1 Guest", "2 Guests"]).forEach((opt) => {
      const option = el("option", "", opt);
      option.value = opt;
      guestSelect.appendChild(option);
    });

    const roomSelect = document.getElementById("room-type");
    roomSelect.innerHTML = "";
    (config.roomsSection.rooms || []).forEach((room) => {
      const option = el("option", "", `${room.name} (${room.rateLabel})`);
      option.value = room.name;
      roomSelect.appendChild(option);
    });

    // Set default date minimum to today
    const today = new Date().toISOString().split("T")[0];
    const checkInInput = document.getElementById("check-in");
    const checkOutInput = document.getElementById("check-out");
    checkInInput.min = today;
    checkOutInput.min = today;

    checkInInput.addEventListener("change", () => {
      if (checkInInput.value) {
        checkOutInput.min = checkInInput.value;
        if (checkOutInput.value && checkOutInput.value < checkInInput.value) {
          checkOutInput.value = checkInInput.value;
        }
      }
    });
  }

  function renderFooter() {
    document.getElementById("footer-business-name").textContent = config.business.name;
    document.getElementById("footer-tagline").textContent = config.business.tagline;
    document.getElementById("footer-disclaimer").textContent = config.footer.disclaimer;

    const footerNav = document.getElementById("footer-nav");
    footerNav.innerHTML = "";
    (config.navigation || []).forEach((item) => {
      const li = el("li");
      const link = el("a", "", item.label);
      link.href = item.href;
      li.appendChild(link);
      footerNav.appendChild(li);
    });

    const footerContact = document.getElementById("footer-contact");
    footerContact.innerHTML = "";

    const addressLi = el("li", "", config.business.address);
    const phoneLi = el("li");
    const phoneLink = el("a", "", config.business.phone);
    phoneLink.href = config.business.phoneHref;
    phoneLi.appendChild(phoneLink);

    const waLi = el("li");
    const waLink = el("a", "", "Chat on WhatsApp");
    waLink.href = buildWhatsAppUrl(config.hero.primaryCtaMessage);
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";
    waLi.appendChild(waLink);

    const hoursLi = el("li", "", config.business.hours);
    footerContact.append(addressLi, phoneLi, waLi, hoursLi);

    const year = new Date().getFullYear();
    document.getElementById("footer-copyright").textContent =
      `© ${year} ${config.business.name}. All rights reserved.`;
    document.getElementById("footer-prototype-note").textContent = config.footer.note;
  }

  function setupMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("mobile-menu");

    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isExpanded));
      menu.hidden = isExpanded;
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    });
  }

  function closeMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("mobile-menu");
    if (toggle && menu) {
      toggle.setAttribute("aria-expanded", "false");
      menu.hidden = true;
    }
  }

  function setupBookingForm() {
    const form = document.getElementById("booking-form");
    const errorBox = document.getElementById("form-error");
    const statusBox = document.getElementById("form-status");
    const submitBtn = document.getElementById("form-submit-btn");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      errorBox.hidden = true;
      statusBox.hidden = true;

      const data = {
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        checkIn: form.checkIn.value,
        checkOut: form.checkOut.value,
        guests: form.guests.value,
        roomType: form.roomType.value,
        message: form.message.value.trim()
      };

      if (!data.name || !data.phone || !data.checkIn || !data.checkOut) {
        errorBox.textContent =
          "Please enter your name, phone number, check-in date, and check-out date.";
        errorBox.hidden = false;
        return;
      }

      if (data.checkOut < data.checkIn) {
        errorBox.textContent = "Check-out date cannot be earlier than check-in date.";
        errorBox.hidden = false;
        return;
      }

      const whatsappSummary = [
        `Hello ${config.business.name}, I would like to request a booking:`,
        `Name: ${data.name}`,
        `Phone: ${data.phone}`,
        `Room Type: ${data.roomType}`,
        `Guests: ${data.guests}`,
        `Check-in: ${data.checkIn}`,
        `Check-out: ${data.checkOut}`,
        data.message ? `Notes: ${data.message}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      const endpoint = (config.bookingForm.formEndpoint || "").trim();

      if (endpoint) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data)
          });

          if (!response.ok) {
            throw new Error(`Submission failed with status ${response.status}`);
          }

          showSuccessStatus(statusBox, data, whatsappSummary, true);
          form.reset();
        } catch (err) {
          errorBox.textContent =
            "Could not reach the form server right now. Please send your enquiry directly on WhatsApp below.";
          errorBox.hidden = false;
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = config.bookingForm.submitButtonLabel;
        }
      } else {
        showSuccessStatus(statusBox, data, whatsappSummary, false);
      }
    });
  }

  function showSuccessStatus(container, data, whatsappSummary, sentToServer) {
    container.innerHTML = "";
    const heading = el(
      "h3",
      "",
      sentToServer
        ? "Booking enquiry sent"
        : "Enquiry ready — send via WhatsApp to confirm"
    );
    const summary = el(
      "p",
      "",
      sentToServer
        ? `Thank you, ${data.name}. Your enquiry for ${data.roomType} (${data.checkIn} to ${data.checkOut}) has been submitted.`
        : `Thank you, ${data.name}. This prototype has no backend endpoint configured yet—click below to send your ${data.roomType} enquiry (${data.checkIn} to ${data.checkOut}) directly to WhatsApp.`
    );

    const waBtn = el("a", "btn btn-accent btn-sm");
    waBtn.href = buildWhatsAppUrl(whatsappSummary);
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
    const waIcon = el("span", "btn-icon");
    waIcon.setAttribute("aria-hidden", "true");
    waIcon.innerHTML = ICONS.whatsapp;
    waBtn.append(waIcon, el("span", "", "Send Enquiry on WhatsApp"));

    container.append(heading, summary, waBtn);
    container.hidden = false;
  }

  applyThemeAndMeta();
  renderHeader();
  renderHero();
  renderTrustBar();
  renderRooms();
  renderAmenities();
  renderBookingSteps();
  renderTestimonials();
  renderContactAndForm();
  renderFooter();
  setupMobileMenu();
  setupBookingForm();
})();

