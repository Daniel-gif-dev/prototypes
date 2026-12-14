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
    utensils:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
    car:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17H3v-5l2.5-5h13L21 12v5h-2"/><circle cx="7.5" cy="17.5" r="2"/><circle cx="16.5" cy="17.5" r="2"/><path d="M9.5 17.5h5"/></svg>',
    wifi:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
    snowflake:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/></svg>',
    sparkles:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z"/><path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z"/></svg>',
    shirt:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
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
    const cleanNumber = String(config.business.whatsappNumber || "").replace(/\D/g, "");
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message || "")}`;
  }

  function buildPhoneHref(phone) {
    return `tel:${String(phone || "").replace(/[^\d+]/g, "")}`;
  }

  function buildGoogleMapsUrl(address) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address || "")}`;
  }

  function applyThemeAndMeta() {
    const root = document.documentElement;
    if (config.colors) {
      if (config.colors.primary) root.style.setProperty("--color-primary", config.colors.primary);
      if (config.colors.accent) root.style.setProperty("--color-accent", config.colors.accent);
      if (config.colors.background) root.style.setProperty("--color-background", config.colors.background);
      if (config.colors.text) root.style.setProperty("--color-text", config.colors.text);
    }

    if (config.meta) {
      if (config.meta.title) document.title = config.meta.title;
      const desc = document.querySelector('meta[name="description"]');
      if (desc && config.meta.description) desc.setAttribute("content", config.meta.description);
      const robots = document.querySelector('meta[name="robots"]');
      if (robots && config.meta.robots) robots.setAttribute("content", config.meta.robots);
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle && config.meta.title) ogTitle.setAttribute("content", config.meta.title);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc && config.meta.description) ogDesc.setAttribute("content", config.meta.description);
      const ogImage = document.querySelector('meta[property="og:image"]');
      if (ogImage && config.meta.ogImage) ogImage.setAttribute("content", config.meta.ogImage);
    }

    document.querySelectorAll("[data-icon]").forEach((node) => {
      const iconKey = node.getAttribute("data-icon");
      if (ICONS[iconKey]) node.innerHTML = ICONS[iconKey];
    });
  }

  function renderHeader() {
    document.getElementById("header-brand-name").textContent = config.business.name;
    document.getElementById("header-brand-city").textContent = config.business.city;

    const desktopNav = document.getElementById("desktop-nav");
    const mobileNav = document.getElementById("mobile-nav");
    desktopNav.innerHTML = "";
    mobileNav.innerHTML = "";

    (config.navigation || []).forEach((item) => {
      const dLink = el("a", "", item.label);
      dLink.href = item.href;
      desktopNav.appendChild(dLink);

      const mLink = el("a", "", item.label);
      mLink.href = item.href;
      mLink.addEventListener("click", closeMobileMenu);
      mobileNav.appendChild(mLink);
    });

    const waUrl = buildWhatsAppUrl(config.hero.primaryCtaMessage);
    document.getElementById("header-whatsapp-btn").href = waUrl;
    document.getElementById("mobile-whatsapp-btn").href = waUrl;
    document.getElementById("mobile-hours").textContent =
      `${config.business.hours} · ${config.business.phone}`;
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
        textWrap.appendChild(
          el("span", "confirm-badge confirm-badge--light", "[Confirm with client]")
        );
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

    const pill = document.getElementById("rooms-capacity-pill");
    pill.innerHTML = "";
    if (config.business.roomCountNote && config.business.roomCountNote.label) {
      pill.appendChild(document.createTextNode(config.business.roomCountNote.label));
      if (config.business.roomCountNote.confirmWithClient) {
        pill.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
      }
    }

    const grid = document.getElementById("rooms-grid");
    grid.innerHTML = "";

    (sec.rooms || []).forEach((room) => {
      const card = el("article", "room-card reveal");

      const media = el("div", "room-media");
      const img = el("img", "room-image");
      img.src = room.image;
      img.alt = room.imageAlt;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        if (img.src !== sec.fallbackImage) img.src = sec.fallbackImage;
      });
      media.appendChild(img);

      const body = el("div", "room-body");
      const header = el("div", "room-header");
      header.appendChild(el("h3", "room-name", room.name));
      header.appendChild(el("span", "room-rate", room.rateLabel));
      body.appendChild(header);

      if (room.isSampleType && room.sampleTag) {
        const sampleWrap = el("div", "room-sample-wrap");
        sampleWrap.appendChild(el("span", "confirm-badge", room.sampleTag));
        body.appendChild(sampleWrap);
      }

      const desc = el("p", "room-description", room.description);

      const actions = el("div", "room-actions");
      const waBtn = el("a", "btn btn-accent btn-block");
      waBtn.href = buildWhatsAppUrl(
        `Hello ${config.business.name}, I would like to enquire about availability and rates for the ${room.name}.`
      );
      waBtn.target = "_blank";
      waBtn.rel = "noopener noreferrer";
      const waIcon = el("span", "btn-icon");
      waIcon.setAttribute("aria-hidden", "true");
      waIcon.innerHTML = ICONS.whatsapp;
      waBtn.append(waIcon, el("span", "", "Enquire on WhatsApp"));

      const formLink = el("a", "btn btn-outline-primary btn-sm btn-block", "Select in Booking Form");
      formLink.href = "#enquiry";
      formLink.addEventListener("click", () => {
        const roomSelect = document.getElementById("room-type");
        if (roomSelect) roomSelect.value = room.name;
      });

      actions.append(waBtn, formLink);
      body.append(desc, actions);
      card.append(media, body);
      grid.appendChild(card);
    });
  }

  function renderRestaurant() {
    const sec = config.restaurantSection;
    const img = document.getElementById("restaurant-image");
    img.src = sec.image;
    img.alt = sec.imageAlt;
    img.addEventListener("error", () => {
      img.src = config.roomsSection.fallbackImage;
    });

    document.getElementById("restaurant-eyebrow").textContent = sec.eyebrow;
    const badge = document.getElementById("restaurant-badge");
    if (sec.confirmWithClient) {
      badge.textContent = sec.tagText || "[Confirm with client]";
    } else {
      badge.hidden = true;
    }

    document.getElementById("restaurant-title").textContent = sec.title;
    document.getElementById("restaurant-desc").textContent = sec.description;

    const list = document.getElementById("restaurant-highlights");
    list.innerHTML = "";
    (sec.highlights || []).forEach((item) => {
      const li = el("li");
      li.appendChild(document.createTextNode(item.label));
      if (item.confirmWithClient) {
        li.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
      }
      list.appendChild(li);
    });

    document.getElementById("restaurant-cta-label").textContent = sec.ctaLabel;
    document.getElementById("restaurant-whatsapp-btn").href = buildWhatsAppUrl(sec.ctaMessage);
  }

  function renderAmenities() {
    const sec = config.amenitiesSection;
    document.getElementById("amenities-eyebrow").textContent = sec.eyebrow;
    document.getElementById("amenities-title").textContent = sec.title;
    document.getElementById("amenities-subtitle").textContent = sec.subtitle;

    const grid = document.getElementById("amenities-grid");
    grid.innerHTML = "";

    (sec.items || []).forEach((item) => {
      const card = el("article", "amenity-card reveal");

      const top = el("div", "amenity-top");
      const iconWrap = el("div", "amenity-icon-wrap");
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.innerHTML = ICONS[item.icon] || ICONS.sparkles;
      top.appendChild(iconWrap);

      if (item.confirmWithClient) {
        top.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
      } else if (item.statusLabel) {
        top.appendChild(el("span", "confirmed-pill", item.statusLabel));
      }

      card.append(
        top,
        el("h3", "amenity-title", item.title),
        el("p", "amenity-desc", item.description)
      );
      grid.appendChild(card);
    });
  }

  function renderPolicies() {
    const sec = config.policiesSection;
    document.getElementById("policies-eyebrow").textContent = sec.eyebrow;
    document.getElementById("policies-title").textContent = sec.title;
    document.getElementById("policies-subtitle").textContent = sec.subtitle;

    const grid = document.getElementById("policies-grid");
    grid.innerHTML = "";

    (sec.items || []).forEach((item) => {
      const card = el("article", "policy-card reveal");
      const header = el("div", "policy-header");
      header.appendChild(el("h3", "policy-title", item.label));
      if (item.confirmWithClient) {
        header.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
      }
      card.append(header, el("p", "policy-value", item.value));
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
      const li = el("li", "step-card reveal");
      li.append(
        el("span", "step-number", step.number),
        el("h3", "step-title", step.title),
        el("p", "step-desc", step.description)
      );
      if (step.confirmNote) {
        li.appendChild(el("span", "confirm-badge", step.confirmNote));
      }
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
      const card = el("article", "testimonial-card reveal");
      card.append(
        el("span", "testimonial-label", item.label),
        el("p", "testimonial-body", item.body),
        el("p", "testimonial-meta", item.meta)
      );
      grid.appendChild(card);
    });
  }

  function renderEnquiryAndContact() {
    const formCfg = config.enquiryForm;
    document.getElementById("enquiry-eyebrow").textContent = formCfg.eyebrow;
    document.getElementById("enquiry-title").textContent = formCfg.title;
    document.getElementById("enquiry-subtitle").textContent = formCfg.subtitle;
    document.getElementById("form-submit-btn").textContent = formCfg.submitButtonLabel;
    document.getElementById("form-whatsapp-btn").href = buildWhatsAppUrl(
      `Hello ${config.business.name}, I would like to make a room booking enquiry.`
    );

    const guestSelect = document.getElementById("guest-count");
    guestSelect.innerHTML = "";
    (formCfg.guestsOptions || ["1 Guest", "2 Guests"]).forEach((opt) => {
      const option = el("option", "", opt);
      option.value = opt;
      guestSelect.appendChild(option);
    });

    const roomSelect = document.getElementById("room-type");
    roomSelect.innerHTML = "";
    (config.roomsSection.rooms || []).forEach((room) => {
      const label = room.isSampleType
        ? `${room.name} (Sample — ${room.rateLabel})`
        : `${room.name} (${room.rateLabel})`;
      const option = el("option", "", label);
      option.value = room.name;
      roomSelect.appendChild(option);
    });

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

    // Location & Contact
    document.getElementById("contact-title").textContent = config.business.name;
    document.getElementById("contact-type").textContent = config.business.type;

    const detailsList = document.getElementById("contact-details");
    detailsList.innerHTML = "";

    const addressRow = el("div", "contact-item");
    addressRow.append(el("dt", "", "Address"), el("dd", "", config.business.address));

    const phoneRow = el("div", "contact-item");
    const phoneDd = el("dd");
    const phoneLink = el("a", "", config.business.phone);
    phoneLink.href = buildPhoneHref(config.business.phone);
    phoneDd.appendChild(phoneLink);
    phoneRow.append(el("dt", "", "Phone & WhatsApp"), phoneDd);

    const hoursRow = el("div", "contact-item");
    hoursRow.append(el("dt", "", "Front Desk"), el("dd", "", config.business.hours));

    detailsList.append(addressRow, phoneRow, hoursRow);

    document.getElementById("contact-maps-btn").href = buildGoogleMapsUrl(config.business.address);
    const callBtn = document.getElementById("contact-call-btn");
    callBtn.href = buildPhoneHref(config.business.phone);
    callBtn.querySelector("span:last-child").textContent = `Call ${config.business.phone}`;
  }

  function renderFooterAndFloating() {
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
    const addrLi = el("li", "", config.business.address);
    const phoneLi = el("li");
    const phoneLink = el("a", "", config.business.phone);
    phoneLink.href = buildPhoneHref(config.business.phone);
    phoneLi.appendChild(phoneLink);

    const waLi = el("li");
    const waLink = el("a", "", "Chat on WhatsApp");
    waLink.href = buildWhatsAppUrl(config.floatingWhatsapp.prefillMessage);
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";
    waLi.appendChild(waLink);

    const hoursLi = el("li", "", config.business.hours);
    footerContact.append(addrLi, phoneLi, waLi, hoursLi);

    const year = new Date().getFullYear();
    document.getElementById("footer-copyright").textContent =
      `© ${year} ${config.business.name}. All rights reserved.`;
    document.getElementById("footer-prototype-note").textContent = config.footer.note;

    const floatBtn = document.getElementById("floating-whatsapp");
    floatBtn.href = buildWhatsAppUrl(config.floatingWhatsapp.prefillMessage);
    floatBtn.setAttribute("aria-label", config.floatingWhatsapp.ariaLabel);
    document.getElementById("floating-whatsapp-label").textContent =
      config.floatingWhatsapp.label;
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
      if (event.key === "Escape") closeMobileMenu();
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

  function setupEnquiryForm() {
    const form = document.getElementById("enquiry-form");
    const errorBox = document.getElementById("form-error");
    const statusBox = document.getElementById("form-status");
    const submitBtn = document.getElementById("form-submit-btn");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      errorBox.hidden = true;
      statusBox.hidden = true;

      const values = {
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        checkIn: form.checkIn.value,
        checkOut: form.checkOut.value,
        guests: form.guests.value,
        roomType: form.roomType.value,
        message: form.message.value.trim()
      };

      if (!values.name || !values.phone || !values.checkIn || !values.checkOut) {
        errorBox.textContent =
          "Please fill in your name, phone number, check-in date, and check-out date.";
        errorBox.hidden = false;
        return;
      }

      if (values.checkOut < values.checkIn) {
        errorBox.textContent = "Check-out date cannot be earlier than check-in date.";
        errorBox.hidden = false;
        return;
      }

      const whatsappSummary = [
        `Hello ${config.business.name}, I would like to make a booking enquiry:`,
        `Name: ${values.name}`,
        `Phone: ${values.phone}`,
        `Room Type: ${values.roomType}`,
        `Guests: ${values.guests}`,
        `Check-in: ${values.checkIn}`,
        `Check-out: ${values.checkOut}`,
        values.message ? `Message: ${values.message}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      const endpoint = (config.enquiryForm.formEndpoint || "").trim();
      const accessKey = (config.enquiryForm.web3formsAccessKey || "").trim();
      const isPlaceholderKey = !accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY";

      if (!endpoint || isPlaceholderKey) {
        renderStatusBox(
          statusBox,
          "Enquiry ready — add a Web3Forms key or send via WhatsApp",
          `Thank you, ${values.name}. Your ${values.roomType} enquiry (${values.checkIn} to ${values.checkOut}) is ready. Because the Web3Forms key in config.js is still a placeholder, click below to forward your enquiry directly to WhatsApp.`,
          whatsappSummary
        );
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `${config.enquiryForm.subjectPrefix}: ${values.roomType}`,
            from_name: values.name,
            name: values.name,
            phone: values.phone,
            check_in: values.checkIn,
            check_out: values.checkOut,
            guests: values.guests,
            room_type: values.roomType,
            message: values.message || "No additional notes provided."
          })
        });

        const result = await response.json();
        if (!response.ok || result.success === false) {
          throw new Error(result.message || "Submission failed");
        }

        renderStatusBox(
          statusBox,
          "Booking enquiry sent",
          `Thank you, ${values.name}. Your enquiry for ${values.roomType} (${values.checkIn} to ${values.checkOut}) has been submitted.`,
          whatsappSummary
        );
        form.reset();
      } catch (err) {
        errorBox.textContent =
          "Could not submit the enquiry right now. Please send your dates directly on WhatsApp below.";
        errorBox.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = config.enquiryForm.submitButtonLabel;
      }
    });
  }

  function renderStatusBox(container, title, bodyText, whatsappSummary) {
    container.innerHTML = "";
    const heading = el("h3", "", title);
    const para = el("p", "", bodyText);

    const waBtn = el("a", "btn btn-accent btn-sm");
    waBtn.href = buildWhatsAppUrl(whatsappSummary);
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
    const waIcon = el("span", "btn-icon");
    waIcon.setAttribute("aria-hidden", "true");
    waIcon.innerHTML = ICONS.whatsapp;
    waBtn.append(waIcon, el("span", "", "Send Enquiry on WhatsApp"));

    container.append(heading, para, waBtn);
    container.hidden = false;
  }

  function setupScrollReveal() {
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = document.querySelectorAll(".reveal");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("js-reveal");

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    elements.forEach((node) => observer.observe(node));
  }

  applyThemeAndMeta();
  renderHeader();
  renderHero();
  renderTrustBar();
  renderRooms();
  renderRestaurant();
  renderAmenities();
  renderPolicies();
  renderBookingSteps();
  renderTestimonials();
  renderEnquiryAndContact();
  renderFooterAndFloating();
  setupMobileMenu();
  setupEnquiryForm();
  setupScrollReveal();
})();

