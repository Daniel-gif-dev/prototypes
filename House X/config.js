/**
 * ============================================================================
 * HOUSE X — WEBSITE CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Edit only this file to update business details, brand colors, rooms,
 * restaurant & bar copy, amenities, policies, testimonials, or Web3Forms key.
 * You do NOT need to edit index.html, styles.css, or script.js.
 */
window.SITE_CONFIG = {
  // 1. Page Title, SEO Meta, and Prototype Settings
  meta: {
    title: "House X | Website Prototype",
    description:
      "House X is a boutique guest house with a restaurant and bar in Plot A25, Faplins Estate, Dakwo / Lokogoma area, Abuja. 24-hour front desk.",
    robots: "noindex", // Remove or set to "index, follow" when launching publicly
    ogImage:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80"
  },

  // 2. Brand Colors (automatically injected as CSS variables)
  colors: {
    primary: "#1E1E24",    // Deep Obsidian Charcoal
    accent: "#C77D4A",     // Warm Terracotta Copper
    background: "#F6F2EC", // Warm Limestone Cream
    text: "#222222"        // Charcoal Ink
  },

  // 3. Core Business Details
  business: {
    name: "House X",
    type: "Guest house with a restaurant and bar, Abuja, Nigeria",
    tagline: "A calm, understated boutique stay in Dakwo / Lokogoma, Abuja.",
    address: "Plot A25, Faplins Estate, Dakwo / Lokogoma area, Abuja",
    city: "Dakwo / Lokogoma, Abuja",
    phone: "+234 810 001 2853",
    whatsappNumber: "2348100012853", // Digits only with country code, no +
    hours: "24-hour front desk",
    roomCountNote: {
      label: "6 air-conditioned rooms",
      confirmWithClient: true
    }
  },

  // 4. Navigation Links (Sticky Header & Footer)
  navigation: [
    { label: "Rooms", href: "#rooms" },
    { label: "Restaurant & Bar", href: "#restaurant-bar" },
    { label: "Amenities", href: "#amenities" },
    { label: "Policies", href: "#policies" },
    { label: "Book", href: "#enquiry" }
  ],

  // 5. Hero Section
  hero: {
    eyebrow: "Faplins Estate, Dakwo / Lokogoma · Abuja",
    headline: "A calm, comfortable stay in Abuja.",
    subheadline:
      "House X offers quiet boutique accommodation in Faplins Estate with a 24-hour front desk and convenient access across the Lokogoma corridor.",
    primaryCtaLabel: "Book on WhatsApp",
    primaryCtaMessage:
      "Hello House X, I would like to enquire about room availability and rates.",
    secondaryCtaLabel: "View Rooms",
    secondaryCtaHref: "#rooms",
    backgroundImage:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1600&q=80",
    backgroundAlt: "Calm boutique guest room interior with warm natural tones at House X"
  },

  // 6. Trust Bar Highlights
  trustBar: [
    {
      id: "front-desk",
      label: "24-hour front desk",
      icon: "clock",
      confirmWithClient: false
    },
    {
      id: "restaurant-bar",
      label: "On-site restaurant and bar",
      icon: "utensils",
      confirmWithClient: true
    },
    {
      id: "parking",
      label: "Free parking",
      icon: "car",
      confirmWithClient: true
    },
    {
      id: "wifi",
      label: "Free Wi-Fi",
      icon: "wifi",
      confirmWithClient: true
    }
  ],

  // 7. Rooms Section
  roomsSection: {
    eyebrow: "Accommodation",
    title: "Thoughtfully kept rooms for quiet rest",
    subtitle:
      "Sample room categories prepared for client review. Final room names, descriptions, and nightly rates will be updated once confirmed.",
    fallbackImage: "./assets/room-fallback.svg",
    rooms: [
      {
        id: "double-room",
        name: "Double Room",
        isSampleType: false,
        description:
          "Comfortable guest room suited for solo travellers or couples seeking a quiet night in the Dakwo / Lokogoma area.",
        rateLabel: "Contact for rates",
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Double Room with neatly made bed and warm boutique lighting"
      },
      {
        id: "executive-room",
        name: "Executive Room",
        isSampleType: false,
        description:
          "More spacious layout tailored for business guests or extended stays in Abuja who want extra room to unwind.",
        rateLabel: "Contact for rates",
        image:
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Executive Room featuring a generous bed, clean lines, and soft bedding"
      },
      {
        id: "standard-room-sample",
        name: "Standard Room",
        isSampleType: true,
        sampleTag: "Sample room type [Confirm with client]",
        description:
          "Placeholder third room category—confirm with House X whether the 6 rooms include a Standard tier or another layout.",
        rateLabel: "Contact for rates",
        image:
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Minimalist boutique bedroom setup representing a sample room category"
      }
    ]
  },

  // 8. Restaurant and Bar Section
  restaurantSection: {
    eyebrow: "Dining & Lounge",
    title: "Restaurant and bar on site",
    confirmWithClient: true,
    tagText: "[Confirm with client]",
    description:
      "Placeholder description: House X features an on-site restaurant and bar for guests and visitors to enjoy meals and evening drinks without leaving Faplins Estate. Confirm menu details, opening hours, and room service options with the client.",
    highlights: [
      { label: "Meals & refreshments on site", confirmWithClient: true },
      { label: "Bar & lounge seating", confirmWithClient: true },
      { label: "Restaurant hours", confirmWithClient: true }
    ],
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Warmly lit restaurant and bar dining area at a boutique guest house",
    ctaLabel: "Ask About Dining on WhatsApp",
    ctaMessage: "Hello House X, I would like to enquire about your on-site restaurant and bar."
  },

  // 9. Amenities Section (6 cards with inline SVG icons)
  amenitiesSection: {
    eyebrow: "Guest Amenities",
    title: "Practical comforts for every stay",
    subtitle:
      "Items below are marked where final confirmation from House X management is still required.",
    items: [
      {
        id: "wifi",
        title: "Free Wi-Fi",
        description: "Wireless internet access for remote work, calls, and streaming.",
        icon: "wifi",
        confirmWithClient: true
      },
      {
        id: "parking",
        title: "Free Parking",
        description: "On-site parking space within the guest house premises.",
        icon: "car",
        confirmWithClient: true
      },
      {
        id: "ac",
        title: "Air Conditioning",
        description: "6 air-conditioned guest rooms designed for year-round comfort.",
        icon: "snowflake",
        confirmWithClient: true
      },
      {
        id: "front-desk",
        title: "24-Hour Front Desk",
        description: "Round-the-clock reception support for arrivals, enquiries, and check-ins.",
        icon: "clock",
        confirmWithClient: false,
        statusLabel: "Confirmed"
      },
      {
        id: "housekeeping",
        title: "Housekeeping",
        description: "Regular room care and fresh linen service during your stay.",
        icon: "sparkles",
        confirmWithClient: true
      },
      {
        id: "laundry",
        title: "Laundry Service",
        description: "Optional guest laundry assistance on request.",
        icon: "shirt",
        confirmWithClient: true
      }
    ]
  },

  // 10. Booking and Policies (every item marked [Confirm with client])
  policiesSection: {
    eyebrow: "Before You Book",
    title: "Booking & house policies",
    subtitle:
      "Clear expectations help every stay go smoothly. All policy details below are placeholders awaiting confirmation from the owner.",
    items: [
      {
        label: "Check-in time",
        value: "Placeholder (e.g. from 2:00 PM) — exact check-in window to be confirmed.",
        confirmWithClient: true
      },
      {
        label: "Check-out time",
        value: "Placeholder (e.g. by 12:00 PM) — exact check-out and late departure terms to be confirmed.",
        confirmWithClient: true
      },
      {
        label: "Payment method",
        value: "Payment by bank transfer before arrival — account details and deposit rules to be confirmed.",
        confirmWithClient: true
      },
      {
        label: "Damage or stain charges",
        value: "Placeholder policy for room damage, linen stains, or smoking rules — exact terms to be confirmed.",
        confirmWithClient: true
      }
    ]
  },

  // 11. How Booking Works (3 Steps)
  bookingStepsSection: {
    eyebrow: "Reservation Flow",
    title: "How booking works",
    subtitle: "Simple, direct reservation with our front desk in three steps.",
    steps: [
      {
        number: "01",
        title: "Send an enquiry",
        description:
          "Choose your room type and share your check-in and check-out dates via WhatsApp or the enquiry form."
      },
      {
        number: "02",
        title: "Confirm and pay by bank transfer",
        description:
          "Receive availability confirmation and complete payment by bank transfer before arrival.",
        confirmNote: "Payment by bank transfer before arrival [Confirm with client]"
      },
      {
        number: "03",
        title: "Arrive and check in",
        description:
          "Visit House X at Plot A25, Faplins Estate, Dakwo / Lokogoma area, Abuja—our 24-hour front desk will welcome you."
      }
    ]
  },

  // 12. Testimonials (3 Placeholder Cards Only)
  testimonialsSection: {
    eyebrow: "Guest Impressions",
    title: "Guest reviews",
    subtitle: "Placeholder slots reserved for verified guest reviews from House X.",
    items: [
      {
        id: "review-1",
        label: "Sample review, replace with client testimonial",
        body: "Reserved space for a verified guest review describing room comfort, quiet atmosphere, and front desk welcome.",
        meta: "Guest name & stay date — pending client input"
      },
      {
        id: "review-2",
        label: "Sample review, replace with client testimonial",
        body: "Reserved space for a verified guest review highlighting the restaurant and bar or Dakwo / Lokogoma convenience.",
        meta: "Guest name & stay date — pending client input"
      },
      {
        id: "review-3",
        label: "Sample review, replace with client testimonial",
        body: "Reserved space for a verified business or weekend guest testimonial once approved by management.",
        meta: "Guest name & stay date — pending client input"
      }
    ]
  },

  // 13. Booking Enquiry Form (Web3Forms integration)
  enquiryForm: {
    eyebrow: "Direct Enquiry",
    title: "Request room availability",
    subtitle:
      "Send your stay dates and room preference below, or message our 24-hour front desk directly on WhatsApp.",
    // Replace YOUR_WEB3FORMS_ACCESS_KEY with a live key from https://web3forms.com
    formEndpoint: "https://api.web3forms.com/submit",
    web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
    subjectPrefix: "Booking Enquiry — House X",
    submitButtonLabel: "Send Booking Enquiry",
    guestsOptions: ["1 Guest", "2 Guests", "3 Guests", "4+ Guests"]
  },

  // 14. Floating WhatsApp Button
  floatingWhatsapp: {
    label: "WhatsApp",
    ariaLabel: "Chat with House X on WhatsApp",
    prefillMessage: "Hello House X, I would like to enquire about booking a room."
  },

  // 15. Footer
  footer: {
    note: "Website prototype by Sulien Web",
    disclaimer:
      "Prototype preview: details marked [Confirm with client] and sample review cards await final confirmation from House X."
  }
};

