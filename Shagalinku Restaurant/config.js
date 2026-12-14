/**
 * ============================================================================
 * SHAGALINKU RESTAURANT — WEBSITE CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Edit only this file to update business details, colors, menu items,
 * highlights, testimonials, or the Web3Forms key.
 * You do NOT need to touch index.html, styles.css, or script.js.
 */
window.SITE_CONFIG = {
  // 1. Page Title, SEO Meta, and Prototype Settings
  meta: {
    title: "Shagalinku Restaurant | Website Prototype",
    description:
      "Shagalinku Restaurant serving Northern Nigerian dishes in Garki, Abuja. Open every day from 8:30 AM to 10:00 PM at 559C Kapital Rd.",
    robots: "noindex", // Remove or change to "index, follow" when launching live
    ogImage:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
  },

  // 2. Brand Colors (automatically injected as CSS variables)
  colors: {
    primary: "#7A2E1D",    // Rich Clay Terracotta
    accent: "#E0A526",     // Warm Saffron Gold
    background: "#FBF5EA", // Soft Warm Parchment
    text: "#2A1D17"        // Deep Espresso Brown
  },

  // 3. Core Business Details
  business: {
    name: "Shagalinku Restaurant",
    type: "Restaurant serving Northern Nigerian dishes, Garki, Abuja, Nigeria",
    tagline: "Warm Northern Nigerian hospitality and meals in Garki, Abuja.",
    address: "559C Kapital Rd, Garki, Abuja 900103",
    city: "Garki, Abuja",
    phone: "+234 808 504 1701",
    whatsappNumber: "2348085041701", // Digits only with country code, no +
    hours: "8:30 AM to 10:00 PM, every day",
    carParkNote: {
      label: "Customer car park available",
      confirmWithClient: true
    }
  },

  // 4. Navigation Links (Sticky Header & Footer)
  navigation: [
    { label: "Menu", href: "#menu" },
    { label: "Why Choose Us", href: "#why-us" },
    { label: "How Ordering Works", href: "#ordering-steps" },
    { label: "Visit Us", href: "#visit-us" },
    { label: "Order / Enquire", href: "#order-form" }
  ],

  // 5. Hero Section
  hero: {
    eyebrow: "Garki, Abuja · 8:30 AM to 10:00 PM Daily",
    headline: "Authentic Northern Nigerian food in Garki.",
    subheadline:
      "Dine with us at 559C Kapital Rd, Garki, Abuja or message us directly on WhatsApp to ask about daily dishes and availability.",
    primaryCtaLabel: "Order on WhatsApp",
    primaryCtaMessage:
      "Hello Shagalinku Restaurant, I would like to enquire about today's menu and place an order.",
    secondaryCtaLabel: "See the Menu",
    secondaryCtaHref: "#menu",
    backgroundImage:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
    backgroundAlt: "Warm, welcoming dining room interior at Shagalinku Restaurant"
  },

  // 6. Trust Bar Highlights
  trustBar: [
    {
      id: "hours",
      label: "Open every day (8:30 AM – 10:00 PM)",
      icon: "clock",
      confirmWithClient: false
    },
    {
      id: "takeaway",
      label: "Take-away available",
      icon: "bag",
      confirmWithClient: true
    },
    {
      id: "car-park",
      label: "Customer car park",
      icon: "car",
      confirmWithClient: true
    },
    {
      id: "fresh-cooking",
      label: "Fresh daily cooking",
      icon: "flame",
      confirmWithClient: true
    }
  ],

  // 7. Menu Highlights Section (6 sample dishes + category filter buttons)
  menuSection: {
    eyebrow: "Menu Highlights",
    title: "Sample dishes & refreshments",
    subtitle:
      "All sample items below are marked for confirmation with the Shagalinku Restaurant team before final menu pricing and descriptions are published.",
    fallbackImage: "./assets/dish-fallback.svg",
    categories: ["All", "Meals", "Soups", "Drinks", "Snacks"],
    items: [
      {
        id: "jollof-rice-beans",
        name: "Jollof Rice & Beans",
        category: "Meals",
        priceLabel: "Ask for prices",
        confirmWithClient: true,
        description:
          "Hearty Northern Nigerian rice and beans pairing—confirm exact sides, protein choices, and portion options with the kitchen.",
        image:
          "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Plate of spiced rice and beans served warm"
      },
      {
        id: "tuwo",
        name: "Tuwo",
        category: "Meals",
        priceLabel: "Ask for prices",
        confirmWithClient: true,
        description:
          "Classic Northern Nigerian swallow dish—confirm available grain styles (such as Tuwo Shinkafa or Masara) and daily soup pairings.",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Traditional Northern Nigerian meal platter prepared for dining"
      },
      {
        id: "peppersoup",
        name: "Peppersoup",
        category: "Soups",
        priceLabel: "Ask for prices",
        confirmWithClient: true,
        description:
          "Aromatic, spiced Nigerian broth—confirm available proteins (goat meat, beef, chicken, or fish) with our front desk.",
        image:
          "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Steaming bowl of rich, spiced Nigerian peppersoup"
      },
      {
        id: "soup-pairing-sample",
        name: "Daily Swallow Soup (Sample)",
        category: "Soups",
        priceLabel: "Ask for prices",
        confirmWithClient: true,
        description:
          "Sample soup slot reserved for traditional Northern soups (such as Miyan Kuka or Miyan Taushe)—confirm daily selection with client.",
        image:
          "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Warm grilled meats and stew accompaniment for traditional soups"
      },
      {
        id: "zobo",
        name: "Chilled Zobo",
        category: "Drinks",
        priceLabel: "Ask for prices",
        confirmWithClient: true,
        description:
          "Refreshing chilled hibiscus drink—confirm bottle sizes, spice blends, and additional cold drinks on site.",
        image:
          "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Chilled ruby-red hibiscus drink served over ice"
      },
      {
        id: "snacks-pastries",
        name: "Snacks & Pastries",
        category: "Snacks",
        priceLabel: "Ask for prices",
        confirmWithClient: true,
        description:
          "Quick savoury bites and freshly baked pastries—confirm exact daily pastries and take-away packs with the restaurant.",
        image:
          "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Golden baked pastries and savoury snacks ready for take-away"
      }
    ]
  },

  // 8. Why Choose Us Section (4 cards)
  whyUsSection: {
    eyebrow: "Why Choose Us",
    title: "Welcoming dining in central Garki",
    subtitle:
      "Highlights below include items marked for final confirmation with Shagalinku Restaurant management.",
    items: [
      {
        id: "fresh-cooking",
        title: "Fresh Daily Cooking",
        description:
          "Traditional Northern Nigerian meals prepared daily during kitchen hours.",
        icon: "flame",
        confirmWithClient: true
      },
      {
        id: "take-away",
        title: "Take-Away Available",
        description:
          "Convenient packed meals and snacks for collection on Kapital Road.",
        icon: "bag",
        confirmWithClient: true
      },
      {
        id: "family-friendly",
        title: "Family-Friendly",
        description:
          "Comfortable, welcoming seating for solo lunches, families, and group dinners.",
        icon: "users",
        confirmWithClient: true
      },
      {
        id: "open-daily",
        title: "Open Every Day",
        description:
          "Serving guests seven days a week from 8:30 AM to 10:00 PM.",
        icon: "clock",
        confirmWithClient: false,
        statusLabel: "Confirmed"
      }
    ]
  },

  // 9. How Ordering Works (3 steps)
  orderingStepsSection: {
    eyebrow: "Simple Ordering",
    title: "How ordering works",
    subtitle: "Order or reserve a table directly with our team in three easy steps.",
    steps: [
      {
        number: "01",
        title: "Pick your meal",
        description:
          "Browse our sample menu highlights or decide what you would like to ask about for lunch or dinner."
      },
      {
        number: "02",
        title: "Message us on WhatsApp",
        description:
          "Tap any Order on WhatsApp button or submit the enquiry form to confirm daily availability and prices."
      },
      {
        number: "03",
        title: "Collect or dine in",
        description:
          "Visit 559C Kapital Rd, Garki, Abuja to dine in—or pick up your take-away order.",
        confirmNote: "Take-away [Confirm with client]"
      }
    ]
  },

  // 10. Testimonials (3 Placeholder Cards Only)
  testimonialsSection: {
    eyebrow: "Guest Feedback",
    title: "What guests say",
    subtitle:
      "Placeholder cards prepared for verified reviews from Shagalinku Restaurant customers.",
    items: [
      {
        id: "sample-1",
        label: "Sample review, replace with client testimonial",
        body: "Placeholder for a verified guest review sharing feedback on Northern Nigerian dishes and portion sizes.",
        meta: "Customer name & visit date — pending client input"
      },
      {
        id: "sample-2",
        label: "Sample review, replace with client testimonial",
        body: "Placeholder for a verified customer review mentioning dine-in hospitality, cleanliness, or take-away speed.",
        meta: "Customer name & visit date — pending client input"
      },
      {
        id: "sample-3",
        label: "Sample review, replace with client testimonial",
        body: "Placeholder for a verified Garki diner or catering client review once approved by management.",
        meta: "Customer name & visit date — pending client input"
      }
    ]
  },

  // 11. Order or Enquiry Form (Web3Forms integration)
  orderForm: {
    eyebrow: "Order & Enquiry",
    title: "Send an order or catering enquiry",
    subtitle:
      "Share what you would like to order or ask about. You can also send your message straight to our WhatsApp line.",
    // Replace YOUR_WEB3FORMS_ACCESS_KEY with a live key from https://web3forms.com
    formEndpoint: "https://api.web3forms.com/submit",
    web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
    subjectPrefix: "New Order / Enquiry — Shagalinku Restaurant",
    submitButtonLabel: "Send Order / Enquiry",
    orderTypes: ["Take-away", "Dine-in", "Event catering"]
  },

  // 12. Floating WhatsApp Button
  floatingWhatsapp: {
    label: "WhatsApp",
    ariaLabel: "Order from Shagalinku Restaurant on WhatsApp",
    prefillMessage: "Hello Shagalinku Restaurant, I would like to place an order or ask about today's menu."
  },

  // 13. Footer
  footer: {
    note: "Website prototype by Sulien Web",
    disclaimer:
      "Prototype preview: menu offerings, take-away, car park details marked [Confirm with client], and sample testimonials await final verification."
  }
};

