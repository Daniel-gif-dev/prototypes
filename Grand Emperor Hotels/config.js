/**
 * ============================================================================
 * GRAND EMPEROR HOTELS — WEBSITE CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Edit only this file to update business details, colors, rooms, amenities,
 * testimonials, or your Web3Forms key.
 * You do NOT need to edit index.html, styles.css, or script.js.
 */
window.SITE_CONFIG = {
  // 1. Page Title, SEO Meta, and Prototype Settings
  meta: {
    title: "Grand Emperor Hotels | Website Prototype",
    description:
      "Grand Emperor Hotels in Lekki Phase 1, Lagos, Nigeria. Comfortable Deluxe and Double rooms near Elf Bus Stop on Akinyemi Avenue.",
    robots: "noindex", // Remove or change to "index, follow" when launching publicly
    ogImage:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80"
  },

  // 2. Brand Colors (automatically applied as CSS variables)
  colors: {
    primary: "#14213D",    // Deep Royal Navy
    accent: "#C9A227",     // Warm Imperial Gold
    background: "#FAF8F3", // Soft Warm Ivory
    text: "#1B1F2A"        // Deep Slate Charcoal
  },

  // 3. Core Business Details
  business: {
    name: "Grand Emperor Hotels",
    type: "Hotel in Lekki Phase 1, Lagos, Nigeria",
    tagline: "A comfortable, affordable stay in the heart of Lekki Phase 1.",
    address:
      "Plot 9, Block 129, Akinyemi Avenue, by Elf Bus Stop, behind Petrocam Petrol Station, Lekki Phase 1, Lagos 106104",
    city: "Lekki Phase 1, Lagos",
    phone: "+234 906 918 0163",
    whatsappNumber: "2349069180163", // Digits only with country code, no +
    hoursNote: {
      label: "Opening hours & check-in schedule",
      confirmWithClient: true
    },
    roomCountNote: {
      label: "About 44 rooms",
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
    eyebrow: "Lekki Phase 1, Lagos",
    headline: "A comfortable, affordable stay in the heart of Lekki Phase 1.",
    subheadline:
      "Located on Akinyemi Avenue by Elf Bus Stop, behind Petrocam Petrol Station—conveniently positioned for business visits and city stays in Lagos.",
    primaryCtaLabel: "Book on WhatsApp",
    primaryCtaMessage:
      "Hello Grand Emperor Hotels, I would like to enquire about room availability and current rates.",
    secondaryCtaLabel: "View Rooms",
    secondaryCtaHref: "#rooms",
    backgroundImage:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=80",
    backgroundAlt: "Comfortable hotel guest bedroom interior at Grand Emperor Hotels"
  },

  // 6. Trust Bar Highlights
  trustBar: [
    {
      id: "location",
      label: "Central Lekki Phase 1 location",
      icon: "pin",
      confirmWithClient: false
    },
    {
      id: "restaurant",
      label: "On-site restaurant",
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
    title: "Guest rooms designed for rest",
    subtitle:
      "Room specifications below reflect details listed on booking sites, alongside a sample third tier to confirm with hotel management.",
    fallbackImage: "./assets/room-fallback.svg",
    rooms: [
      {
        id: "deluxe-room",
        name: "Deluxe Room",
        specs: "About 28 sq m · Sleeps 2 · Queen bed",
        isSampleType: false,
        rateLabel: "Contact for rates",
        description:
          "Spacious 28 sq m guest room configured with a queen bed for up to 2 guests visiting Lekki Phase 1.",
        image:
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Deluxe Room with queen bed and warm bedside lighting"
      },
      {
        id: "double-room",
        name: "Double Room",
        specs: "Sleeps 2 · King bed",
        isSampleType: false,
        rateLabel: "Contact for rates",
        description:
          "Comfortable guest room furnished with a king bed for up to 2 guests seeking a restful night in Lagos.",
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Double Room with king bed and crisp white linens"
      },
      {
        id: "standard-room-sample",
        name: "Standard Room",
        specs: "Sample room category",
        isSampleType: true,
        sampleTag: "Sample type [Confirm with client]",
        rateLabel: "Contact for rates",
        description:
          "Placeholder room category—confirm with Grand Emperor Hotels whether additional room tiers should be listed here.",
        image:
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Clean minimalist hotel bedroom representing a sample room type"
      }
    ]
  },

  // 8. Amenities Section (6 cards with inline SVG icons)
  amenitiesSection: {
    eyebrow: "Hotel Amenities",
    title: "Essential guest facilities",
    subtitle:
      "Items tagged below require confirmation from Grand Emperor Hotels before publishing final details.",
    items: [
      {
        id: "wifi",
        title: "Free Wi-Fi",
        description: "Wireless internet access for remote work, calls, and browsing.",
        icon: "wifi",
        confirmWithClient: true
      },
      {
        id: "parking",
        title: "Free Parking",
        description: "On-site parking space for guests arriving by car.",
        icon: "car",
        confirmWithClient: true
      },
      {
        id: "restaurant",
        title: "On-Site Restaurant & Breakfast Options",
        description: "Dining on site and breakfast options available for staying guests.",
        icon: "utensils",
        confirmWithClient: true
      },
      {
        id: "ac",
        title: "Air Conditioning",
        description: "Climate-controlled guest rooms for comfort in Lagos.",
        icon: "snowflake",
        confirmWithClient: true
      },
      {
        id: "housekeeping",
        title: "Housekeeping",
        description: "Routine room cleaning and fresh linen service.",
        icon: "sparkles",
        confirmWithClient: true
      },
      {
        id: "front-desk",
        title: "24-Hour Front Desk",
        description: "Round-the-clock reception support for guest check-in and assistance.",
        icon: "clock",
        confirmWithClient: true
      }
    ]
  },

  // 9. How Booking Works (3 Steps)
  bookingStepsSection: {
    eyebrow: "Reservation Steps",
    title: "How booking works",
    subtitle: "Check availability and reserve directly with the hotel in three steps.",
    steps: [
      {
        number: "01",
        title: "Send an enquiry on WhatsApp",
        description:
          "Pick a room type and send us a quick WhatsApp message or submit your dates using the form below."
      },
      {
        number: "02",
        title: "Confirm your dates and room",
        description:
          "Our reception team confirms current room availability, applicable rates, and check-in details."
      },
      {
        number: "03",
        title: "Arrive and check in",
        description:
          "Head to Plot 9, Block 129, Akinyemi Avenue, by Elf Bus Stop, Lekki Phase 1 for a smooth check-in."
      }
    ]
  },

  // 10. Contact Us Section
  contactSection: {
    eyebrow: "Reach Us Anytime",
    title: "Contact Grand Emperor Hotels",
    whatsappPrompt: "Questions about your stay? Message us on WhatsApp.",
    whatsappButtonLabel: "Message Us on WhatsApp"
  },

  // 11. Testimonials (3 Placeholder Cards Only)
  testimonialsSection: {
    eyebrow: "Guest Feedback",
    title: "Guest reviews",
    subtitle:
      "Placeholder slots prepared for verified guest testimonials from Grand Emperor Hotels.",
    items: [
      {
        id: "sample-1",
        label: "Sample review, replace with client testimonial",
        body: "Reserved space for a verified guest review describing room cleanliness, bed comfort, and value in Lekki Phase 1.",
        meta: "Guest name & stay date — pending client input"
      },
      {
        id: "sample-2",
        label: "Sample review, replace with client testimonial",
        body: "Reserved space for a verified business traveller review highlighting convenient access near Elf Bus Stop.",
        meta: "Guest name & stay date — pending client input"
      },
      {
        id: "sample-3",
        label: "Sample review, replace with client testimonial",
        body: "Reserved space for a verified guest review covering front desk hospitality and stay experience.",
        meta: "Guest name & stay date — pending client input"
      }
    ]
  },

  // 12. Booking Enquiry Form (Web3Forms integration)
  enquiryForm: {
    eyebrow: "Direct Enquiry",
    title: "Send a booking enquiry",
    subtitle:
      "Fill in your stay dates and preferred room type below, or message us straight on WhatsApp.",
    // Replace YOUR_WEB3FORMS_ACCESS_KEY with a live key from https://web3forms.com
    formEndpoint: "https://api.web3forms.com/submit",
    web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
    subjectPrefix: "Booking Enquiry — Grand Emperor Hotels",
    submitButtonLabel: "Send Booking Enquiry",
    guestsOptions: ["1 Guest", "2 Guests", "3 Guests", "4+ Guests"]
  },

  // 13. Floating WhatsApp Button
  floatingWhatsapp: {
    label: "WhatsApp",
    ariaLabel: "Chat with Grand Emperor Hotels on WhatsApp",
    prefillMessage:
      "Hello Grand Emperor Hotels, I have a question about booking a room."
  },

  // 14. Footer
  footer: {
    note: "Website prototype by Sulien Web",
    disclaimer:
      "Prototype preview: items marked [Confirm with client] and sample testimonial slots await verification by Grand Emperor Hotels."
  }
};

