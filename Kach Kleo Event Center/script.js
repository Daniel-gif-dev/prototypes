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
    users:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    bed:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    rings:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="13" r="6"/><circle cx="15" cy="13" r="6"/><path d="M12 4l1.5 2h-3L12 4z"/></svg>',
    briefcase:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="2" y1="13" x2="22" y2="13"/></svg>',
    sparkles:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z"/><path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z"/></svg>',
    mic:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>'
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
      if (ICONS[iconKey]) {
        node.innerHTML = ICONS[iconKey];
      }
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
    document.getElementById("hero-headline").textContent = config.hero.headline;
    document.getElementById("hero-subheadline").textContent = config.hero.subheadline;
    document.getElementById("hero-primary-label").textContent = config.hero.primaryCtaLabel;
    document.getElementById("hero-secondary-label").textContent = config.hero.secondaryCtaLabel;
    document.getElementById("hero-whatsapp-btn").href = buildWhatsAppUrl(
      config.hero.primaryCtaMessage
    );
    document.getElementById("hero-spaces-btn").href = config.hero.secondaryCtaHref;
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

  function renderSpaces() {
    const sec = config.spacesSection;
    document.getElementById("spaces-eyebrow").textContent = sec.eyebrow;
    document.getElementById("spaces-title").textContent = sec.title;
    document.getElementById("spaces-subtitle").textContent = sec.subtitle;

    const pill = document.getElementById("spaces-package-pill");
    pill.innerHTML = "";
    pill.appendChild(document.createTextNode(sec.packageNotice));
    if (sec.packageNoticeConfirm) {
      pill.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
    }

    const grid = document.getElementById("spaces-grid");
    grid.innerHTML = "";

    (sec.spaces || []).forEach((space) => {
      const card = el("article", "space-card reveal");

      const media = el("div", "space-media");
      const img = el("img", "space-image");
      img.src = space.image;
      img.alt = space.imageAlt;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        if (img.src !== sec.fallbackImage) img.src = sec.fallbackImage;
      });
      media.appendChild(img);

      const body = el("div", "space-body");
      const header = el("div", "space-header");
      header.appendChild(el("h3", "space-name", space.name));
      header.appendChild(el("span", "space-rate", space.rateLabel));

      const metaRow = el("div", "space-meta-row");
      const capItem = el("div", "space-meta-item");
      capItem.appendChild(document.createTextNode(space.capacityLabel));
      if (space.capacityConfirm) {
        capItem.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
      }
      metaRow.appendChild(capItem);

      if (space.packageTag) {
        const pkgItem = el("div", "space-meta-item");
        pkgItem.appendChild(document.createTextNode(space.packageTag));
        if (space.packageConfirm) {
          pkgItem.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
        }
        metaRow.appendChild(pkgItem);
      }

      const desc = el("p", "space-description", space.description);

      const waBtn = el("a", "btn btn-accent btn-block");
      waBtn.href = buildWhatsAppUrl(
        `Hello ${config.business.name}, I would like to enquire about availability, packages, and rates for the ${space.name}.`
      );
      waBtn.target = "_blank";
      waBtn.rel = "noopener noreferrer";
      const waIcon = el("span", "btn-icon");
      waIcon.setAttribute("aria-hidden", "true");
      waIcon.innerHTML = ICONS.whatsapp;
      waBtn.append(waIcon, el("span", "", "Enquire on WhatsApp"));

      body.append(header, metaRow, desc, waBtn);
      card.append(media, body);
      grid.appendChild(card);
    });
  }

  function renderEventTypes() {
    const sec = config.eventTypesSection;
    document.getElementById("event-types-eyebrow").textContent = sec.eyebrow;
    document.getElementById("event-types-title").textContent = sec.title;
    document.getElementById("event-types-subtitle").textContent = sec.subtitle;

    const grid = document.getElementById("event-types-grid");
    grid.innerHTML = "";

    (sec.items || []).forEach((item) => {
      const card = el("article", "event-type-card reveal");
      const iconWrap = el("div", "event-icon-wrap");
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.innerHTML = ICONS[item.icon] || ICONS.sparkles;

      card.append(
        iconWrap,
        el("h3", "event-type-title", item.title),
        el("p", "event-type-desc", item.description)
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
      if (step.confirmNote) {
        const badge = el("span", "confirm-badge", step.confirmNote);
        li.appendChild(badge);
      }
      grid.appendChild(li);
    });
  }

  function renderGallery() {
    const sec = config.gallerySection;
    document.getElementById("gallery-eyebrow").textContent = sec.eyebrow;
    document.getElementById("gallery-title").textContent = sec.title;
    document.getElementById("gallery-subtitle").textContent = sec.subtitle;

    const grid = document.getElementById("gallery-grid");
    grid.innerHTML = "";

    (sec.images || []).forEach((photo) => {
      const figure = el("figure", "gallery-card reveal");
      const media = el("div", "gallery-media");
      const img = el("img", "gallery-image");
      img.src = photo.src;
      img.alt = photo.alt;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        if (img.src !== sec.fallbackImage) img.src = sec.fallbackImage;
      });
      media.appendChild(img);

      const caption = el("figcaption", "gallery-caption", photo.caption);
      figure.append(media, caption);
      grid.appendChild(figure);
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
      `Hello ${config.business.name}, I would like to enquire about an upcoming event.`
    );

    const eventSelect = document.getElementById("event-type");
    eventSelect.innerHTML = "";
    const placeholderOpt = el("option", "", "Select event type...");
    placeholderOpt.value = "";
    eventSelect.appendChild(placeholderOpt);

    const eventOptions = [
      ...(config.eventTypesSection.items || []).map((item) => item.title),
      ...(formCfg.extraEventOptions || [])
    ];
    eventOptions.forEach((label) => {
      const opt = el("option", "", label);
      opt.value = label;
      eventSelect.appendChild(opt);
    });

    const dateInput = document.getElementById("event-date");
    dateInput.min = new Date().toISOString().split("T")[0];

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
    hoursRow.append(el("dt", "", "Opening Hours"), el("dd", "", config.business.hours));

    detailsList.append(addressRow, phoneRow, hoursRow);

    if (config.business.parkingNote && config.business.parkingNote.label) {
      const parkingRow = el("div", "contact-item");
      const parkingDd = el("dd");
      parkingDd.appendChild(document.createTextNode(config.business.parkingNote.label));
      if (config.business.parkingNote.confirmWithClient) {
        parkingDd.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
      }
      parkingRow.append(el("dt", "", "Parking"), parkingDd);
      detailsList.appendChild(parkingRow);
    }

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

    // Floating WhatsApp button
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
        eventType: form.eventType.value,
        eventDate: form.eventDate.value,
        expectedGuests: form.expectedGuests.value.trim(),
        message: form.message.value.trim()
      };

      if (
        !values.name ||
        !values.phone ||
        !values.eventType ||
        !values.eventDate ||
        !values.expectedGuests
      ) {
        errorBox.textContent =
          "Please fill in your name, phone number, event type, event date, and expected guests.";
        errorBox.hidden = false;
        return;
      }

      const guestNum = Number(values.expectedGuests);
      if (!Number.isFinite(guestNum) || guestNum < 1) {
        errorBox.textContent = "Please enter a valid expected number of guests (1 or more).";
        errorBox.hidden = false;
        return;
      }

      const whatsappSummary = [
        `Hello ${config.business.name}, I would like to submit an event enquiry:`,
        `Name: ${values.name}`,
        `Phone: ${values.phone}`,
        `Event Type: ${values.eventType}`,
        `Event Date: ${values.eventDate}`,
        `Expected Guests: ${values.expectedGuests}`,
        values.message ? `Details: ${values.message}` : ""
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
          `Thank you, ${values.name}. Your ${values.eventType} enquiry for ${values.eventDate} (${values.expectedGuests} guests) is ready. Because the Web3Forms key in config.js is still a placeholder, you can send this enquiry straight to WhatsApp below.`,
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
            subject: `${config.enquiryForm.subjectPrefix}: ${values.eventType}`,
            from_name: values.name,
            name: values.name,
            phone: values.phone,
            event_type: values.eventType,
            event_date: values.eventDate,
            expected_guests: values.expectedGuests,
            message: values.message || "No additional notes provided."
          })
        });

        const result = await response.json();
        if (!response.ok || result.success === false) {
          throw new Error(result.message || "Submission failed");
        }

        renderStatusBox(
          statusBox,
          "Event enquiry sent",
          `Thank you, ${values.name}. Your ${values.eventType} enquiry for ${values.eventDate} (${values.expectedGuests} guests) has been submitted.`,
          whatsappSummary
        );
        form.reset();
      } catch (err) {
        errorBox.textContent =
          "We could not submit the form right now. Please use the WhatsApp button to send your enquiry directly.";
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
  renderSpaces();
  renderEventTypes();
  renderBookingSteps();
  renderGallery();
  renderTestimonials();
  renderEnquiryAndContact();
  renderFooterAndFloating();
  setupMobileMenu();
  setupEnquiryForm();
  setupScrollReveal();
})();

