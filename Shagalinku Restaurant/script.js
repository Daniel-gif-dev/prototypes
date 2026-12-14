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
    bag:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    car:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17H3v-5l2.5-5h13L21 12v5h-2"/><circle cx="7.5" cy="17.5" r="2"/><circle cx="16.5" cy="17.5" r="2"/><path d="M9.5 17.5h5"/></svg>',
    flame:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    users:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
  };

  let activeCategory = "All";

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
    document.getElementById("hero-headline").textContent = config.hero.headline;
    document.getElementById("hero-subheadline").textContent = config.hero.subheadline;
    document.getElementById("hero-primary-label").textContent = config.hero.primaryCtaLabel;
    document.getElementById("hero-secondary-label").textContent = config.hero.secondaryCtaLabel;
    document.getElementById("hero-whatsapp-btn").href = buildWhatsAppUrl(
      config.hero.primaryCtaMessage
    );
    document.getElementById("hero-menu-btn").href = config.hero.secondaryCtaHref;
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

  function renderMenuSection() {
    const sec = config.menuSection;
    document.getElementById("menu-eyebrow").textContent = sec.eyebrow;
    document.getElementById("menu-title").textContent = sec.title;
    document.getElementById("menu-subtitle").textContent = sec.subtitle;

    const filterBar = document.getElementById("menu-filters");
    filterBar.innerHTML = "";

    (sec.categories || ["All"]).forEach((category) => {
      const btn = el("button", "filter-btn", category);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(category === activeCategory));
      btn.addEventListener("click", () => {
        activeCategory = category;
        renderMenuFilterButtons();
        renderMenuCards();
      });
      filterBar.appendChild(btn);
    });

    renderMenuCards();
  }

  function renderMenuFilterButtons() {
    const buttons = document.querySelectorAll("#menu-filters .filter-btn");
    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.textContent === activeCategory));
    });
  }

  function renderMenuCards() {
    const sec = config.menuSection;
    const grid = document.getElementById("menu-grid");
    grid.innerHTML = "";

    const filtered = (sec.items || []).filter(
      (dish) => activeCategory === "All" || dish.category === activeCategory
    );

    filtered.forEach((dish) => {
      const card = el("article", "dish-card");

      const media = el("div", "dish-media");
      const img = el("img", "dish-image");
      img.src = dish.image;
      img.alt = dish.imageAlt;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        if (img.src !== sec.fallbackImage) img.src = sec.fallbackImage;
      });
      media.append(img, el("span", "dish-category-tag", dish.category));

      const body = el("div", "dish-body");
      const header = el("div", "dish-header");
      header.append(el("h3", "dish-name", dish.name), el("span", "dish-price", dish.priceLabel));
      body.appendChild(header);

      if (dish.confirmWithClient) {
        const badgeRow = el("div", "dish-badge-row");
        badgeRow.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
        body.appendChild(badgeRow);
      }

      const desc = el("p", "dish-description", dish.description);

      const waBtn = el("a", "btn btn-accent btn-block");
      waBtn.href = buildWhatsAppUrl(
        `Hello ${config.business.name}, I would like to ask about prices and order ${dish.name}.`
      );
      waBtn.target = "_blank";
      waBtn.rel = "noopener noreferrer";
      const waIcon = el("span", "btn-icon");
      waIcon.setAttribute("aria-hidden", "true");
      waIcon.innerHTML = ICONS.whatsapp;
      waBtn.append(waIcon, el("span", "", "Order on WhatsApp"));

      body.append(desc, waBtn);
      card.append(media, body);
      grid.appendChild(card);
    });
  }

  function renderWhyUs() {
    const sec = config.whyUsSection;
    document.getElementById("why-us-eyebrow").textContent = sec.eyebrow;
    document.getElementById("why-us-title").textContent = sec.title;
    document.getElementById("why-us-subtitle").textContent = sec.subtitle;

    const grid = document.getElementById("why-grid");
    grid.innerHTML = "";

    (sec.items || []).forEach((item) => {
      const card = el("article", "why-card reveal");

      const top = el("div", "why-top");
      const iconWrap = el("div", "why-icon-wrap");
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.innerHTML = ICONS[item.icon] || ICONS.flame;
      top.appendChild(iconWrap);

      if (item.confirmWithClient) {
        top.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
      } else if (item.statusLabel) {
        top.appendChild(el("span", "confirmed-pill", item.statusLabel));
      }

      card.append(
        top,
        el("h3", "why-title", item.title),
        el("p", "why-desc", item.description)
      );
      grid.appendChild(card);
    });
  }

  function renderOrderingSteps() {
    const sec = config.orderingStepsSection;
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

  function renderVisitUs() {
    document.getElementById("visit-title").textContent = config.business.name;
    document.getElementById("visit-type").textContent = config.business.type;

    const detailsList = document.getElementById("visit-details");
    detailsList.innerHTML = "";

    const addressRow = el("div", "contact-item");
    addressRow.append(el("dt", "", "Address"), el("dd", "", config.business.address));

    const hoursRow = el("div", "contact-item");
    hoursRow.append(el("dt", "", "Opening Hours"), el("dd", "", config.business.hours));

    const phoneRow = el("div", "contact-item");
    const phoneDd = el("dd");
    const phoneLink = el("a", "", config.business.phone);
    phoneLink.href = buildPhoneHref(config.business.phone);
    phoneDd.appendChild(phoneLink);
    phoneRow.append(el("dt", "", "Phone & WhatsApp"), phoneDd);

    detailsList.append(addressRow, hoursRow, phoneRow);

    if (config.business.carParkNote && config.business.carParkNote.label) {
      const parkRow = el("div", "contact-item");
      const parkDd = el("dd");
      parkDd.appendChild(document.createTextNode(config.business.carParkNote.label));
      if (config.business.carParkNote.confirmWithClient) {
        parkDd.appendChild(el("span", "confirm-badge", "[Confirm with client]"));
      }
      parkRow.append(el("dt", "", "Parking"), parkDd);
      detailsList.appendChild(parkRow);
    }

    document.getElementById("visit-maps-btn").href = buildGoogleMapsUrl(config.business.address);
    const callBtn = document.getElementById("visit-call-btn");
    callBtn.href = buildPhoneHref(config.business.phone);
    callBtn.querySelector("span:last-child").textContent = `Call ${config.business.phone}`;
    document.getElementById("visit-whatsapp-btn").href = buildWhatsAppUrl(
      config.hero.primaryCtaMessage
    );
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

  function renderOrderForm() {
    const formCfg = config.orderForm;
    document.getElementById("order-form-eyebrow").textContent = formCfg.eyebrow;
    document.getElementById("order-form-title").textContent = formCfg.title;
    document.getElementById("order-form-subtitle").textContent = formCfg.subtitle;
    document.getElementById("form-submit-btn").textContent = formCfg.submitButtonLabel;
    document.getElementById("form-whatsapp-btn").href = buildWhatsAppUrl(
      `Hello ${config.business.name}, I would like to place an order or enquire.`
    );

    const typeSelect = document.getElementById("order-type");
    typeSelect.innerHTML = "";
    (formCfg.orderTypes || ["Take-away", "Dine-in", "Event catering"]).forEach((optLabel) => {
      const option = el("option", "", optLabel);
      option.value = optLabel;
      typeSelect.appendChild(option);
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
    const hoursLi = el("li", "", config.business.hours);
    const phoneLi = el("li");
    const phoneLink = el("a", "", config.business.phone);
    phoneLink.href = buildPhoneHref(config.business.phone);
    phoneLi.appendChild(phoneLink);

    const waLi = el("li");
    const waLink = el("a", "", "Order on WhatsApp");
    waLink.href = buildWhatsAppUrl(config.floatingWhatsapp.prefillMessage);
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";
    waLi.appendChild(waLink);

    footerContact.append(addrLi, hoursLi, phoneLi, waLi);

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

  function setupOrderForm() {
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
        orderType: form.orderType.value,
        message: form.message.value.trim()
      };

      if (!values.name || !values.phone || !values.orderType || !values.message) {
        errorBox.textContent =
          "Please enter your name, phone number, order type, and your order or enquiry message.";
        errorBox.hidden = false;
        return;
      }

      const whatsappSummary = [
        `Hello ${config.business.name}, I would like to send an order / enquiry:`,
        `Name: ${values.name}`,
        `Phone: ${values.phone}`,
        `Order Type: ${values.orderType}`,
        `Details: ${values.message}`
      ].join("\n");

      const endpoint = (config.orderForm.formEndpoint || "").trim();
      const accessKey = (config.orderForm.web3formsAccessKey || "").trim();
      const isPlaceholderKey = !accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY";

      if (!endpoint || isPlaceholderKey) {
        renderStatusBox(
          statusBox,
          "Enquiry prepared — add a Web3Forms key or send via WhatsApp",
          `Thank you, ${values.name}. Your ${values.orderType} enquiry is ready. Since the Web3Forms key in config.js is still a placeholder, you can send it straight to WhatsApp below.`,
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
            subject: `${config.orderForm.subjectPrefix}: ${values.orderType}`,
            from_name: values.name,
            name: values.name,
            phone: values.phone,
            order_type: values.orderType,
            message: values.message
          })
        });

        const result = await response.json();
        if (!response.ok || result.success === false) {
          throw new Error(result.message || "Submission failed");
        }

        renderStatusBox(
          statusBox,
          "Order / enquiry sent",
          `Thank you, ${values.name}. Your ${values.orderType} message has been sent to Shagalinku Restaurant.`,
          whatsappSummary
        );
        form.reset();
      } catch (err) {
        errorBox.textContent =
          "Could not submit the form right now. Please send your order directly on WhatsApp below.";
        errorBox.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = config.orderForm.submitButtonLabel;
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
    waBtn.append(waIcon, el("span", "", "Send Order on WhatsApp"));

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
  renderMenuSection();
  renderWhyUs();
  renderOrderingSteps();
  renderVisitUs();
  renderTestimonials();
  renderOrderForm();
  renderFooterAndFloating();
  setupMobileMenu();
  setupOrderForm();
  setupScrollReveal();
})();

