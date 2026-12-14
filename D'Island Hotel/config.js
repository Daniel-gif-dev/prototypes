/**
 * ============================================================================
 * D'ISLAND HOTEL — WEBSITE CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Edit only this file to update business details, colors, rooms, amenities,
 * testimonials, or your Web3Forms key.
 * You do NOT need to modify index.html, styles.css, or script.js.
 */
window.SITE_CONFIG = {
  // 1. Page Title, SEO Meta, and Prototype Settings
  meta: {
    title: "D'Island Hotel | Website Prototype",
    description:
      "D'Island Hotel on Addo Road, Eti-Osa, Ajah, Lekki, Lagos 106104 (Plus Code FHQJ+94M). Hotel accommodation with an on-site bar and club.",
    robots: "noindex", // Remove or set to "index, follow" when launching publicly
    ogImage:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80"
  },

  // 2. Brand Colors (automatically applied as CSS variables)
  colors: {
    primary: "#0B3C49",    // Deep Lagoon Teal
    accent: "#F2A541",     // Warm Sunset Gold
    background: "#F5F8F8", // Crisp Mist Off-White
    text: "#12262C"        // Deep Marine Ink
  },

  // 3. Core Business Details
  business: {
    name: "D'Island Hotel",
    type: "Hotel with on-site bar and club, Ajah, Lekki, Lagos",
    tagline: "Rooms, bar, and nightlife on Addo Road, Ajah, Lekki.",
    address: "Addo Road, Eti-Osa, Ajah, Lekki, Lagos 106104",
    plusCode: "FHQJ+94M",
    city: "Ajah, Lekki, Lagos",
    phone: "+234 905 399 1431",
    whatsappNumber: "2349053991431", // Digits only with country code, no +
    hoursNote: {
      label: "Hotel, bar & club opening hours",
      confirmWithClient: true
    }
  },

  // 4. Header & Footer Navigation Links
  navigation: [
    { label: "Rooms", href: "#rooms" },
    { label: "Amenities", href: "#amenities" },
    { label: "How Booking Works", href: "#booking-steps" },
    { label: "Contact", href: "#contact" },
    { label: "Enquiry Form", href: "#booking-enquiry" }
  ],

  // 5. Hero Section
  hero: {
    eyebrow: "Addo Road, Ajah · Lekki, Lagos",
    headline: "Your Ajah stay with a lively bar and club on site.",
    subheadline:
      "Located on Addo Road, Eti-Osa, Ajah, Lekki, Lagos 106104. Message us directly on WhatsApp to confirm room availability, current rates, and bar or club schedules.",
    primaryCtaLabel: "Book on WhatsApp",
    primaryCtaMessage:
      "Hello D'Island Hotel, I would like to enquire about room availability and current rates.",
    secondaryCtaLabel: "View Rooms",
    secondaryCtaHref: "#rooms",
    backgroundImage:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80",
    backgroundAlt: "Warmly lit bar and lounge interior representing D'Island Hotel in Ajah"
  },

  // 6. Trust Bar Highlights (strictly grounded in provided details)
  trustBar: [
    {
      id: "location",
      label: "Addo Road, Ajah, Lekki (FHQJ+94M)",
      icon: "pin",
      confirmWithClient: false
    },
    {
      id: "rooms",
      label: "Guest rooms",
      icon: "bed",
      confirmWithClient: true
    },
    {
      id: "bar",
      label: "On-site bar",
      icon: "glass",
      confirmWithClient: true
    },
    {
      id: "club",
      label: "On-site club",
      icon: "music",
      confirmWithClient: true
    }
  ],

  // 7. Rooms Section (Placeholder sample tiers — all tagged [Confirm with client])
  roomsSection: {
    eyebrow: "Accommodation",
    title: "Sample room categories",
    subtitle:
      "Room types and rates are not yet confirmed with D'Island Hotel. Use the cards below as placeholders to update once management shares exact room tiers and pricing.",
    fallbackImage: "./assets/room-fallback.svg",
    rooms: [
      {
        id: "standard-sample",
        name: "Standard Room",
        confirmTag: "Sample room type & details [Confirm with client]",
        rateLabel: "Contact for rates",
        rateConfirm: true,
        description:
          "Placeholder category for entry-level guest rooms—confirm exact bed type, room size, and features with the hotel.",
        image:
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Clean modern hotel bedroom representing a sample Standard Room"
      },
      {
        id: "deluxe-sample",
        name: "Deluxe Room",
        confirmTag: "Sample room type & details [Confirm with client]",
        rateLabel: "Contact for rates",
        rateConfirm: true,
        description:
          "Placeholder category for mid-tier guest rooms—confirm exact layout, inclusions, and nightly rate with D'Island Hotel.",
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Warm hotel bedroom with crisp white linens representing a sample Deluxe Room"
      },
      {
        id: "executive-sample",
        name: "Executive Suite",
        confirmTag: "Sample room type & details [Confirm with client]",
        rateLabel: "Contact for rates",
        rateConfirm: true,
        description:
          "Placeholder category for larger guest rooms or suites—confirm exact room tier name and rates with management.",
        image:
          "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Spacious contemporary hotel room interior representing a sample Executive Suite"
      }
    ]
  },

  // 8. Amenities Section (strictly limited to known property elements, all tagged [Confirm with client])
  amenitiesSection: {
    eyebrow: "On the Property",
    title: "Hotel, bar & club highlights",
    subtitle:
      "Only property details listed for D'Island Hotel are shown below. Every detail requires confirmation with the owner before launch.",
    items: [
      {
        id: "bar",
        title: "On-Site Bar",
        description:
          "Bar located on the same hotel property—confirm drink menu, seating, and service hours with the client.",
        icon: "glass",
        confirmWithClient: true
      },
      {
        id: "club",
        title: "On-Site Club",
        description:
          "Club situated on the same property—confirm operating nights, entry details, and sound/guest arrangements.",
        icon: "music",
        confirmWithClient: true
      },
      {
        id: "accommodation",
        title: "Guest Rooms",
        description:
          "Overnight hotel stays on Addo Road—confirm exact room tiers, nightly rates, and in-room features.",
        icon: "bed",
        confirmWithClient: true
      },
      {
        id: "hours",
        title: "Opening Hours & Check-In",
        description:
          "Hotel reception, check-in/check-out schedule, and bar/club hours to be confirmed with management.",
        icon: "clock",
        confirmWithClient: true
      }
    ]
  },

  // 9. How Booking Works (3 Steps)
  bookingStepsSection: {
    eyebrow: "Simple Booking",
    title: "How booking works",
    subtitle: "Enquire directly with the D'Island Hotel team in three steps.",
    steps: [
      {
        number: "01",
        title: "Send an enquiry",
        description:
          "Message us on WhatsApp or complete the enquiry form below with your preferred dates and room choice."
      },
      {
        number: "02",
        title: "Confirm room & rates",
        description:
          "The hotel team confirms available room types, current rates, and check-in timing directly with you.",
        confirmNote: "Prices & opening hours [Confirm with client]"
      },
      {
        number: "03",
        title: "Arrive on Addo Road",
        description:
          "Visit D'Island Hotel at Addo Road, Eti-Osa, Ajah, Lekki, Lagos 106104 (Plus Code FHQJ+94M)."
      }
    ]
  },

  // 10. Contact Section
  contactSection: {
    eyebrow: "Location & Contact",
    title: "Contact D'Island Hotel",
    lead: "Reach out by phone or WhatsApp, or navigate straight to Addo Road using Google Maps."
  },

  // 11. Testimonials (3 Placeholder Cards Only)
  testimonialsSection: {
    eyebrow: "Guest Feedback",
    title: "Guest reviews",
    subtitle:
      "Placeholder cards reserved for verified guest reviews from D'Island Hotel.",
    items: [
      {
        id: "sample-1",
        label: "Sample review, replace with client testimonial",
        body: "Reserved space for a verified guest review describing stay comfort and location in Ajah, Lekki.",
        meta: "Guest name & stay date — pending client input"
      },
      {
        id: "sample-2",
        label: "Sample review, replace with client testimonial",
        body: "Reserved space for a verified guest review covering the on-site bar, club atmosphere, or hospitality.",
        meta: "Guest name & stay date — pending client input"
      },
      {
        id: "sample-3",
        label: "Sample review, replace with client testimonial",
        body: "Reserved space for a verified weekend or business guest testimonial once approved by management.",
        meta: "Guest name & stay date — pending client input"
      }
    ]
  },

  // 12. Booking Enquiry Form (Web3Forms integration)
  enquiryForm: {
    eyebrow: "Direct Enquiry",
    title: "Request room availability",
    subtitle:
      "Share your dates and preferred sample room category below, or chat directly on WhatsApp.",
    // Replace YOUR_WEB3FORMS_ACCESS_KEY with a live key from https://web3forms.com
    formEndpoint: "https://api.web3forms.com/submit",
    web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
    subjectPrefix: "Booking Enquiry — D'Island Hotel",
    submitButtonLabel: "Send Booking Enquiry",
    guestsOptions: ["1 Guest", "2 Guests", "3 Guests", "4+ Guests"]
  },

  // 13. Floating WhatsApp Button
  floatingWhatsapp: {
    label: "WhatsApp",
    ariaLabel: "Chat with D'Island Hotel on WhatsApp",
    prefillMessage: "Hello D'Island Hotel, I would like to enquire about booking a room."
  },

  // 14. Footer
  footer: {
    note: "Website prototype by Sulien Web",
    disclaimer:
      "Prototype preview: items marked [Confirm with client] (bar and club details, room types, prices, opening hours, and amenities) and sample reviews await verification by D'Island Hotel."
  }
};

