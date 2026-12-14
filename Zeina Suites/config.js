/**
 * ============================================================================
 * ZEINA SUITES — WEBSITE CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Edit only this file to update business details, brand colors, rooms,
 * amenities, testimonials, or your Web3Forms key.
 * You do NOT need to modify index.html, styles.css, or script.js.
 */
window.SITE_CONFIG = {
  // 1. Page Title, SEO Meta, and Prototype Settings
  meta: {
    title: "Zeina Suites | Website Prototype",
    description:
      "Zeina Suites at 1 General Ogomudia Rd, Lekki Phase I, Lekki, Lagos 106104. Deluxe, Executive, and Classic rooms for business and leisure travellers.",
    robots: "noindex", // Remove or set to "index, follow" when launching publicly
    ogImage:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80"
  },

  // 2. Brand Colors (automatically applied as CSS variables)
  colors: {
    primary: "#0E4D45",    // Deep Forest Emerald
    accent: "#D98E32",     // Warm Amber Gold
    background: "#F7F5EF", // Soft Linen Cream
    text: "#1B2321"        // Deep Charcoal Spruce
  },

  // 3. Core Business Details
  business: {
    name: "Zeina Suites",
    type: "Hotel in Lekki Phase I, Lagos, Nigeria",
    tagline: "Refined accommodation for business and leisure stays in Lekki Phase I.",
    address: "1 General Ogomudia Rd, Lekki Phase I, Lekki, Lagos 106104",
    city: "Lekki Phase I, Lagos",
    phone: "+234 1 277 0298",
    whatsappNumber: "2348000000000", // Placeholder digits only — replace with client's WhatsApp number
    whatsappDisplay: "+234 800 000 0000",
    whatsappConfirm: true,
    roomCountNote: {
      label: "Number of rooms",
      confirmWithClient: true
    }
  },

  // 4. Header & Footer Navigation Links
  navigation: [
    { label: "Rooms", href: "#rooms" },
    { label: "Amenities", href: "#amenities" },
    { label: "How Booking Works", href: "#booking-steps" },
    { label: "Contact", href: "#contact" },
    { label: "Book Now", href: "#booking-enquiry" }
  ],

  // 5. Hero Section
  hero: {
    eyebrow: "Lekki Phase I · Lagos",
    headline: "Thoughtful comfort for business and leisure stays in Lekki Phase I.",
    subheadline:
      "Located on 1 General Ogomudia Rd, Lekki Phase I, Lagos 106104. Reach our desk directly to enquire about room availability and corporate or leisure stays.",
    primaryCtaLabel: "Book on WhatsApp",
    primaryCtaMessage:
      "Hello Zeina Suites, I would like to enquire about room availability and rates.",
    secondaryCtaLabel: "View Rooms",
    secondaryCtaHref: "#rooms",
    backgroundImage:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=80",
    backgroundAlt: "Contemporary hotel suite bedroom interior at Zeina Suites"
  },

  // 6. Trust Bar Highlights (strictly grounded in provided details)
  trustBar: [
    {
      id: "location",
      label: "Lekki Phase I, Lagos location",
      icon: "pin",
      confirmWithClient: false
    },
    {
      id: "front-desk",
      label: "24-hour front desk",
      icon: "clock",
      confirmWithClient: true
    },
    {
      id: "restaurant-bar",
      label: "On-site restaurant and bar",
      icon: "utensils",
      confirmWithClient: true
    },
    {
      id: "conference-gym",
      label: "Conference space & gym",
      icon: "briefcase",
      confirmWithClient: true
    }
  ],

  // 7. Rooms Section
  roomsSection: {
    eyebrow: "Accommodation",
    title: "Suites & rooms in Lekki Phase I",
    subtitle:
      "Room types listed below are based on booking site entries. Total room count and nightly rates will be confirmed with management.",
    fallbackImage: "./assets/room-fallback.svg",
    rooms: [
      {
        id: "deluxe-room",
        name: "Deluxe Room",
        specs: "Room specifications to be confirmed",
        rateLabel: "Contact for rates",
        description:
          "Well-appointed guest room suited for business travellers and short city stays in Lekki Phase I.",
        image:
          "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Deluxe Room interior with warm neutral tones and comfortable bedding"
      },
      {
        id: "executive-room",
        name: "Executive Room",
        specs: "King bed",
        rateLabel: "Contact for rates",
        description:
          "Furnished with a king bed for guests seeking extra space and comfort during work or leisure trips in Lagos.",
        image:
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Executive Room featuring a king bed and warm bedside lighting"
      },
      {
        id: "classic-room",
        name: "Classic Room",
        specs: "Double bed",
        rateLabel: "Contact for rates",
        description:
          "Comfortable accommodation equipped with a double bed for solo guests or couples visiting Lekki Phase I.",
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Classic Room with neatly dressed double bed and soft natural light"
      }
    ]
  },

  // 8. Amenities Section (5 cards from booking sites — every amenity marked [Confirm with client])
  amenitiesSection: {
    eyebrow: "On-Site Facilities",
    title: "Guest & business amenities",
    subtitle:
      "The facilities below appear on booking listings and are marked for direct confirmation with Zeina Suites management.",
    items: [
      {
        id: "restaurant-bar",
        title: "On-Site Restaurant and Bar",
        description: "Dining and bar service available within the hotel.",
        icon: "utensils",
        confirmWithClient: true
      },
      {
        id: "gym",
        title: "Gym",
        description: "Fitness space for guests maintaining their routine while travelling.",
        icon: "dumbbell",
        confirmWithClient: true
      },
      {
        id: "front-desk",
        title: "24-Hour Front Desk",
        description: "Round-the-clock reception desk support for guest check-in and enquiries.",
        icon: "clock",
        confirmWithClient: true
      },
      {
        id: "laundry",
        title: "Dry Cleaning and Laundry",
        description: "Garment care and laundry assistance for business and extended stays.",
        icon: "shirt",
        confirmWithClient: true
      },
      {
        id: "conference",
        title: "Conference Space",
        description: "Meeting and conference room availability for corporate gatherings.",
        icon: "briefcase",
        confirmWithClient: true
      }
    ]
  },

  // 9. How Booking Works (3 Steps)
  bookingStepsSection: {
    eyebrow: "Reservation Process",
    title: "How booking works",
    subtitle: "Enquire directly with the hotel team in three straightforward steps.",
    steps: [
      {
        number: "01",
        title: "Send your stay dates",
        description:
          "Select a room category and send an enquiry via WhatsApp, phone, or the booking form below."
      },
      {
        number: "02",
        title: "Confirm room & rates",
        description:
          "Our front desk confirms availability for your dates, current rates, and check-in arrangements."
      },
      {
        number: "03",
        title: "Arrive in Lekki Phase I",
        description:
          "Head to 1 General Ogomudia Rd, Lekki Phase I, Lekki, Lagos 106104 to check in."
      }
    ]
  },

  // 10. Contact Section
  contactSection: {
    eyebrow: "Location & Direct Contact",
    title: "Contact Zeina Suites",
    lead: "Reach our front desk by landline, WhatsApp, or visit us in Lekki Phase I."
  },

  // 11. Testimonials (3 Placeholder Cards Only)
  testimonialsSection: {
    eyebrow: "Guest Feedback",
    title: "Guest reviews",
    subtitle:
      "Placeholder cards reserved for verified guest testimonials from Zeina Suites.",
    items: [
      {
        id: "sample-1",
        label: "Sample review, replace with client testimonial",
        body: "Reserved space for a verified business guest review covering room comfort and Lekki Phase I convenience.",
        meta: "Guest name & stay date — pending client input"
      },
      {
        id: "sample-2",
        label: "Sample review, replace with client testimonial",
        body: "Reserved space for a verified leisure guest review highlighting hospitality and on-site dining.",
        meta: "Guest name & stay date — pending client input"
      },
      {
        id: "sample-3",
        label: "Sample review, replace with client testimonial",
        body: "Reserved space for a verified corporate event or conference client review once approved.",
        meta: "Guest name & stay date — pending client input"
      }
    ]
  },

  // 12. Booking Enquiry Form (Web3Forms integration)
  enquiryForm: {
    eyebrow: "Direct Enquiry",
    title: "Request room availability",
    subtitle:
      "Submit your preferred dates and room type below, or send a direct message on WhatsApp once the client number is confirmed.",
    // Replace YOUR_WEB3FORMS_ACCESS_KEY with a live key from https://web3forms.com
    formEndpoint: "https://api.web3forms.com/submit",
    web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
    subjectPrefix: "Booking Enquiry — Zeina Suites",
    submitButtonLabel: "Send Booking Enquiry",
    guestsOptions: ["1 Guest", "2 Guests", "3 Guests", "4+ Guests"]
  },

  // 13. Floating WhatsApp Button
  floatingWhatsapp: {
    label: "WhatsApp",
    ariaLabel: "Chat with Zeina Suites on WhatsApp",
    prefillMessage: "Hello Zeina Suites, I would like to enquire about booking a room."
  },

  // 14. Footer
  footer: {
    note: "Website prototype by Sulien Web",
    disclaimer:
      "Prototype preview: items marked [Confirm with client] (including amenities, room count, and placeholder WhatsApp number) and sample reviews await verification by Zeina Suites."
  }
};

