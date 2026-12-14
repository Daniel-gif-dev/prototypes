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
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    utensils:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
    briefcase:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="2" y1="13" x2="22" y2="13"/></svg>',
    dumbbell:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5h11"/><path d="M6.5 17.5h11"/><path d="M6 4v16"/><path d="M18 4v16"/><path d="M3 7v10"/><path d="M21 7v10"/></svg>',
    shirt:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>',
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
    document.getElementById("mobile-phone").textContent =
      `${config.business.city} · ${config.business.phone}`;
  }

  function renderHero() {
    const heroImg = document.getElementById("hero-image");
    heroImg.src = config.hero.backgroundImage;
    heroImg.alt = config.hero.backgroundAlt;
    heroImg.addEventListener("error", () => {
      heroImg.style.display = "none";
    });

    document.getElementById("hero-eyebrow").textContent = config.hero.eyebrow;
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
      iconWrap.innerHTML = ICONS[item.icon] || ICONS.pin;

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
      header.append(el("h3", "room-name", room.name), el("span", "room-rate", room.rateLabel));
      body.appendChild(header);

      if (room.specs) {
        body.appendChild(el("p", "room-specs", room.specs));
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
      formLink.href = "#booking-enquiry";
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
      iconWrap.innerHTML = ICONS[item.icon] || ICONS.briefcase;
      top.appendChild(iconWrap);

      if (item.confirmWithClient) {
        top.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
      }

      card.append(
        top,
        el("h3", "amenity-title", item.title),
        el("p", "amenity-desc", item.description)
      );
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
      grid.appendChild(li);
    });
  }

  function renderContactSection() {
    const sec = config.contactSection;
    document.getElementById("contact-eyebrow").textContent = sec.eyebrow;
    document.getElementById("contact-title").textContent = sec.title;
    document.getElementById("contact-lead").textContent = sec.lead;

    const detailsList = document.getElementById("contact-details");
    detailsList.innerHTML = "";

    const addressRow = el("div", "contact-item");
    addressRow.append(el("dt", "", "Address"), el("dd", "", config.business.address));

    const phoneRow = el("div", "contact-item");
    const phoneDd = el("dd");
    const phoneLink = el("a", "", config.business.phone);
    phoneLink.href = buildPhoneHref(config.business.phone);
    phoneDd.appendChild(phoneLink);
    phoneRow.append(el("dt", "", "Phone (Listed Line)"), phoneDd);

    const waRow = el("div", "contact-item");
    const waDd = el("dd");
    const waLink = el("a", "", config.business.whatsappDisplay || config.business.whatsappNumber);
    waLink.href = buildWhatsAppUrl(config.hero.primaryCtaMessage);
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";
    waDd.appendChild(waLink);
    if (config.business.whatsappConfirm) {
      waDd.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
    }
    waRow.append(el("dt", "", "WhatsApp"), waDd);

    detailsList.append(addressRow, phoneRow, waRow);

    const callBtn = document.getElementById("contact-call-btn");
    callBtn.href = buildPhoneHref(config.business.phone);
    callBtn.querySelector("span:last-child").textContent = `Call ${config.business.phone}`;

    document.getElementById("contact-whatsapp-btn").href = buildWhatsAppUrl(
      `Hello ${config.business.name}, I would like to ask about booking a room.`
    );
    document.getElementById("contact-maps-btn").href = buildGoogleMapsUrl(config.business.address);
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

  function renderEnquiryForm() {
    const formCfg = config.enquiryForm;
    document.getElementById("enquiry-eyebrow").textContent = formCfg.eyebrow;
    document.getElementById("enquiry-title").textContent = formCfg.title;
    document.getElementById("enquiry-subtitle").textContent = formCfg.subtitle;
    document.getElementById("form-submit-btn").textContent = formCfg.submitButtonLabel;
    document.getElementById("form-whatsapp-btn").href = buildWhatsAppUrl(
      `Hello ${config.business.name}, I would like to submit a booking enquiry.`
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
      const option = el("option", "", `${room.name} (${room.rateLabel})`);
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

    const waLi = el("li", "footer-contact-item");
    const waLink = el(
      "a",
      "",
      `WhatsApp: ${config.business.whatsappDisplay || config.business.whatsappNumber}`
    );
    waLink.href = buildWhatsAppUrl(config.floatingWhatsapp.prefillMessage);
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";
    waLi.appendChild(waLink);
    if (config.business.whatsappConfirm) {
      waLi.appendChild(el("span", "confirm-badge confirm-badge--light", "[Confirm with client]"));
    }

    footerContact.append(addrLi, phoneLi, waLi);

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
          "Please enter your name, phone number, check-in date, and check-out date.";
        errorBox.hidden = false;
        return;
      }

      if (values.checkOut < values.checkIn) {
        errorBox.textContent = "Check-out date cannot be earlier than check-in date.";
        errorBox.hidden = false;
        return;
      }

      const whatsappSummary = [
        `Hello ${config.business.name}, I would like to submit a booking enquiry:`,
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
          "Enquiry prepared — add a Web3Forms key or send via WhatsApp",
          `Thank you, ${values.name}. Your ${values.roomType} enquiry (${values.checkIn} to ${values.checkOut}) is ready. Because the Web3Forms key in config.js is still a placeholder, you can test the WhatsApp handoff below (update the placeholder WhatsApp number once confirmed with the client).`,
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
          "Could not submit the enquiry right now. Please call our reception line or use WhatsApp below.";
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
  renderAmenities();
  renderBookingSteps();
  renderContactSection();
  renderTestimonials();
  renderEnquiryForm();
  renderFooterAndFloating();
  setupMobileMenu();
  setupEnquiryForm();
  setupScrollReveal();
})();

