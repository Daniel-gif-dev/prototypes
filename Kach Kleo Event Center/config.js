/**
 * ============================================================================
 * KACH KLEO EVENT CENTRE — WEBSITE CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Edit only this file to update business details, brand colors, spaces,
 * event types, gallery photos, testimonials, or the enquiry form key.
 * You do NOT need to touch index.html, styles.css, or script.js.
 */
window.SITE_CONFIG = {
  // 1. Page Title, SEO Meta, and Prototype Settings
  meta: {
    title: "Kach Kleo Event Centre | Website Prototype",
    description:
      "Kach Kleo Event Centre in Gwarinpa, Abuja. Event hall and on-site lodging for weddings, corporate events, birthdays, and conferences. Open 24 hours.",
    robots: "noindex", // Remove or change to "index, follow" when launching live
    ogImage:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80"
  },

  // 2. Brand Colors (automatically applied as CSS variables)
  colors: {
    primary: "#4B2E83",    // Deep Royal Purple
    accent: "#D4A24C",     // Warm Celebration Gold
    background: "#FFFBF2", // Warm Ivory
    text: "#231F2B"        // Deep Charcoal Plum
  },

  // 3. Core Business Details
  business: {
    name: "Kach Kleo Event Centre",
    shortName: "Kach Kleo",
    type: "Event hall and lodging for weddings and corporate events, Gwarinpa, Abuja, Nigeria",
    tagline: "Memorable weddings, celebrations, and corporate gatherings in Gwarinpa.",
    address: "Plot C81, 5221 off 1st Avenue, Gwarinpa, Abuja 900108",
    city: "Gwarinpa, Abuja",
    phone: "+234 811 146 1211",
    whatsappNumber: "2348111461211", // Digits only, country code first (no +)
    hours: "Open 24 hours",
    parkingNote: {
      label: "On-site parking available",
      confirmWithClient: true
    }
  },

  // 4. Header & Footer Navigation Links
  navigation: [
    { label: "Spaces", href: "#spaces" },
    { label: "Event Types", href: "#event-types" },
    { label: "How Booking Works", href: "#booking-steps" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Enquire", href: "#enquiry" }
  ],

  // 5. Hero Section
  hero: {
    eyebrow: "Gwarinpa, Abuja · Open 24 hours",
    headline: "Host memorable weddings and corporate events in Gwarinpa.",
    subheadline:
      "An accessible Abuja venue for weddings, receptions, conferences, and milestone celebrations—with on-site lodging options for your guests.",
    primaryCtaLabel: "Check Availability on WhatsApp",
    primaryCtaMessage:
      "Hello Kach Kleo Event Centre, I would like to check hall availability and event packages.",
    secondaryCtaLabel: "View Our Spaces",
    secondaryCtaHref: "#spaces",
    backgroundImage:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80",
    backgroundAlt:
      "Elegantly lit wedding and banquet hall interior prepared for a celebration at Kach Kleo Event Centre"
  },

  // 6. Trust Bar Highlights (set confirmWithClient: true for items awaiting confirmation)
  trustBar: [
    {
      id: "capacity",
      label: "About 300 guests capacity",
      icon: "users",
      confirmWithClient: true
    },
    {
      id: "location",
      label: "Central Gwarinpa location",
      icon: "pin",
      confirmWithClient: false
    },
    {
      id: "lodging",
      label: "On-site lodging rooms",
      icon: "bed",
      confirmWithClient: true
    },
    {
      id: "hours",
      label: "Open 24 hours",
      icon: "clock",
      confirmWithClient: false
    }
  ],

  // 7. Spaces and Packages
  spacesSection: {
    eyebrow: "Spaces & Packages",
    title: "Flexible spaces for celebrations and meetings",
    subtitle:
      "Review our sample space breakdown below. Final room capacities, parking details, and package inclusions will be confirmed directly with the venue team.",
    packageNotice: "Nature of event packages",
    packageNoticeConfirm: true,
    fallbackImage: "./assets/event-fallback.svg",
    spaces: [
      {
        id: "main-hall",
        name: "Main Hall",
        capacityLabel: "About 300 guests",
        capacityConfirm: true,
        rateLabel: "Contact for rates",
        packageTag: "Event package details",
        packageConfirm: true,
        description:
          "Spacious primary event hall suitable for wedding receptions, traditional ceremonies, gala dinners, and large conferences.",
        image:
          "https://images.unsplash.com/photo-1712314947761-a8d718bd8c32?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Grand banquet hall with chandelier lighting and formal round dining tables"
      },
      {
        id: "reception-setup",
        name: "Reception Setup",
        capacityLabel: "Custom layout capacity",
        capacityConfirm: true,
        rateLabel: "Contact for rates",
        packageTag: "Decor & setup options",
        packageConfirm: true,
        description:
          "Tailored banquet tables, sweetheart stage zone, and guest seating arrangements adapted to your celebration theme.",
        image:
          "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Festive reception hall decorated with dressed tables and warm ambient lighting"
      },
      {
        id: "corporate-meeting",
        name: "Corporate Meeting Space",
        capacityLabel: "Capacity TBD",
        capacityConfirm: true,
        rateLabel: "Contact for rates",
        packageTag: "Corporate package options",
        packageConfirm: true,
        description:
          "Focused setting for workshops, executive retreats, AGMs, and training sessions in central Gwarinpa.",
        image:
          "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Corporate conference and workshop space arranged for business presentations"
      },
      {
        id: "lodging-rooms",
        name: "Lodging Rooms",
        capacityLabel: "On-site rooms available",
        capacityConfirm: true,
        rateLabel: "Contact for rates",
        packageTag: "Room types & amenities",
        packageConfirm: true,
        description:
          "Convenient on-site accommodation so couples, bridal parties, speakers, and out-of-town guests can stay steps from the hall.",
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Clean, comfortable on-site lodging room with neatly dressed bed"
      }
    ]
  },

  // 8. Event Types
  eventTypesSection: {
    eyebrow: "What We Host",
    title: "Built for every milestone and gathering",
    subtitle:
      "Whether you are planning an intimate family celebration or a full-day corporate summit, our space adapts to your schedule.",
    items: [
      {
        id: "weddings",
        title: "Weddings",
        description:
          "Traditional engagements, white wedding receptions, and after-parties with convenient on-site lodging.",
        icon: "rings"
      },
      {
        id: "corporate",
        title: "Corporate Events",
        description:
          "Product launches, end-of-year dinners, board meetings, and company awards nights.",
        icon: "briefcase"
      },
      {
        id: "birthdays",
        title: "Birthdays",
        description:
          "Milestone birthday dinners, anniversary celebrations, and private family receptions.",
        icon: "sparkles"
      },
      {
        id: "conferences",
        title: "Conferences",
        description:
          "Seminars, workshops, religious conventions, and multi-session community gatherings.",
        icon: "mic"
      }
    ]
  },

  // 9. How Booking Works (3 Steps)
  bookingStepsSection: {
    eyebrow: "Booking Process",
    title: "How booking works",
    subtitle: "Reserve Kach Kleo Event Centre in three clear steps.",
    steps: [
      {
        number: "01",
        title: "Send your date",
        description:
          "Share your preferred event date, estimated guest count, and event type via WhatsApp or the enquiry form below."
      },
      {
        number: "02",
        title: "View the hall and agree on a package",
        description:
          "Schedule a site tour at Plot C81, 5221 off 1st Avenue, Gwarinpa and review package options with management.",
        confirmNote: "Nature of event packages [Confirm with client]"
      },
      {
        number: "03",
        title: "Confirm with a deposit",
        description:
          "Lock in your event date and any on-site lodging rooms once terms and deposit details are agreed."
      }
    ]
  },

  // 10. Event Gallery (6 Unsplash Images with Captions)
  gallerySection: {
    eyebrow: "Venue Inspiration",
    title: "Event gallery",
    subtitle:
      "Sample event photography illustrating banquet, conference, and celebration setups. Replace with venue-specific photos once provided.",
    fallbackImage: "./assets/event-fallback.svg",
    images: [
      {
        src: "https://images.unsplash.com/photo-1768851142332-75f3d1b47452?auto=format&fit=crop&w=900&q=80",
        alt: "Main banquet hall arranged with round dining tables and warm ceiling lights",
        caption: "Banquet Dining Layout (Sample)"
      },
      {
        src: "https://images.unsplash.com/photo-1768508947362-bca7a379e62a?auto=format&fit=crop&w=900&q=80",
        alt: "Wedding reception table settings with glassware and floral centrepieces",
        caption: "Wedding Reception Table Setup (Sample)"
      },
      {
        src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
        alt: "Attendees seated in a bright conference hall during a keynote presentation",
        caption: "Conferences & Seminars (Sample)"
      },
      {
        src: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=900&q=80",
        alt: "Corporate speaker addressing guests inside a modern event auditorium",
        caption: "Corporate Events & Briefings (Sample)"
      },
      {
        src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80",
        alt: "Festive celebration decor and balloons prepared for a birthday gathering",
        caption: "Birthdays & Milestones (Sample)"
      },
      {
        src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
        alt: "Comfortable guest suite prepared for wedding hosts or conference guests",
        caption: "On-Site Lodging Option (Sample)"
      }
    ]
  },

  // 11. Testimonials (Strictly Placeholder Cards — Do Not Invent Reviews)
  testimonialsSection: {
    eyebrow: "Client Feedback",
    title: "Testimonials",
    subtitle:
      "Placeholder cards prepared for verified client reviews from Kach Kleo Event Centre.",
    items: [
      {
        id: "sample-1",
        label: "Sample review, replace with client testimonial",
        body: "Placeholder for a verified wedding client review describing hall atmosphere, guest seating, and event coordination.",
        meta: "Client name & event type — pending client input"
      },
      {
        id: "sample-2",
        label: "Sample review, replace with client testimonial",
        body: "Placeholder for a verified corporate client review covering conference setup, accessibility in Gwarinpa, and support.",
        meta: "Organisation & event date — pending client input"
      },
      {
        id: "sample-3",
        label: "Sample review, replace with client testimonial",
        body: "Placeholder for a verified guest review highlighting birthday celebrations or on-site lodging convenience.",
        meta: "Client name & event date — pending client input"
      }
    ]
  },

  // 12. Event Enquiry Form (Web3Forms integration)
  enquiryForm: {
    eyebrow: "Plan Your Event",
    title: "Request dates and package details",
    subtitle:
      "Complete the form below to send an event enquiry. You can also message our 24-hour team directly on WhatsApp.",
    // Replace YOUR_WEB3FORMS_ACCESS_KEY with a real key from https://web3forms.com
    formEndpoint: "https://api.web3forms.com/submit",
    web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
    subjectPrefix: "New Event Enquiry — Kach Kleo Event Centre",
    submitButtonLabel: "Send Event Enquiry",
    extraEventOptions: ["Traditional Marriage", "Anniversary / Dinner", "Other Event"]
  },

  // 13. Floating WhatsApp Button
  floatingWhatsapp: {
    label: "WhatsApp",
    ariaLabel: "Chat with Kach Kleo Event Centre on WhatsApp",
    prefillMessage:
      "Hello Kach Kleo Event Centre, I would like to enquire about booking your event centre."
  },

  // 14. Footer
  footer: {
    note: "Website prototype by Sulien Web",
    disclaimer:
      "Prototype preview: items marked [Confirm with client] and sample testimonial slots await verification by Kach Kleo Event Centre."
  }
};

