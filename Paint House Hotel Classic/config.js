/**
 * Single Source of Truth for Paint House Hotel Classic
 * Edit this file to rebrand or update content without modifying HTML, CSS, or JS logic.
 */
window.SITE_CONFIG = {
  meta: {
    title: "Paint House Hotel Classic | Website Prototype",
    description:
      "Paint House Hotel Classic in Gwarinpa, Abuja. Open 24 hours with Economy, Standard, Deluxe, and Suite accommodation. Enquire directly on WhatsApp.",
    robots: "noindex"
  },

  colors: {
    primary: "#0F4C5C",
    accent: "#E36414",
    background: "#FAF7F2",
    text: "#1F2933"
  },

  business: {
    name: "Paint House Hotel Classic",
    shortName: "Paint House Hotel",
    type: "Hotel in Gwarinpa, Abuja, Nigeria",
    tagline: "A comfortable, well-located stay in the heart of Gwarinpa.",
    address: "No.1 211 Rd, off 21 Road 2, Gwarinpa, Abuja 900108",
    city: "Gwarinpa, Abuja, Nigeria",
    phone: "+234 701 229 5293",
    phoneHref: "tel:+2347012295293",
    whatsappNumber: "2347012295293",
    hours: "Open 24 hours",
    roomCountNote: {
      label: "About 60 rooms",
      confirmWithClient: true
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=No.1+211+Rd+off+21+Road+2+Gwarinpa+Abuja+900108"
  },

  navigation: [
    { label: "Rooms", href: "#rooms" },
    { label: "Amenities", href: "#amenities" },
    { label: "How Booking Works", href: "#booking-steps" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Book / Contact", href: "#booking-enquiry" }
  ],

  hero: {
    eyebrow: "Gwarinpa, Abuja · Open 24 hours",
    headline: "A comfortable, well-located stay in Gwarinpa.",
    subheadline:
      "Welcome to Paint House Hotel Classic at No.1 211 Rd, off 21 Road 2. Quiet rooms, round-the-clock reception, and easy access across Abuja.",
    primaryCtaLabel: "Book on WhatsApp",
    primaryCtaMessage:
      "Hello Paint House Hotel Classic, I would like to enquire about room availability and rates.",
    secondaryCtaLabel: "View Rooms",
    secondaryCtaHref: "#rooms",
    backgroundImage:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1600&q=80",
    backgroundAlt: "Warm, welcoming hotel guest room interior at Paint House Hotel Classic"
  },

  trustBar: [
    {
      id: "reception",
      label: "24-hour reception",
      icon: "clock",
      confirmWithClient: false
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
    },
    {
      id: "location",
      label: "Central Gwarinpa location",
      icon: "pin",
      confirmWithClient: false
    }
  ],

  roomsSection: {
    eyebrow: "Accommodation",
    title: "Rooms tailored for rest and business",
    subtitle:
      "Four sample room categories to review with the hotel team. Rates and final room descriptions can be updated once confirmed.",
    fallbackImage: "./assets/room-fallback.svg",
    rooms: [
      {
        id: "economy",
        name: "Economy",
        description:
          "Practical, comfortable accommodation suited for solo travellers and short overnight stays in Gwarinpa.",
        rateLabel: "Contact for rates",
        image:
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Economy hotel room with neatly dressed bed and warm bedside lighting"
      },
      {
        id: "standard",
        name: "Standard",
        description:
          "Well-proportioned room offering a restful bed and quiet space to unwind after a day in Abuja.",
        rateLabel: "Contact for rates",
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Standard hotel bedroom with crisp white linens and soft natural light"
      },
      {
        id: "deluxe",
        name: "Deluxe",
        description:
          "Extra floor space and upgraded room layout designed for longer business or leisure visits.",
        rateLabel: "Contact for rates",
        image:
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Spacious Deluxe hotel room with king-size bed and contemporary seating"
      },
      {
        id: "suite",
        name: "Suite",
        description:
          "Our largest room category with generous space for guests seeking added privacy and comfort.",
        rateLabel: "Contact for rates",
        image:
          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Hotel Suite interior featuring a plush bed and lounge area"
      }
    ]
  },

  amenitiesSection: {
    eyebrow: "Guest Amenities",
    title: "Essential comforts for a smooth stay",
    subtitle:
      "Key hotel facilities are listed below. Items marked for confirmation will be verified directly with management before launch.",
    items: [
      {
        id: "breakfast",
        title: "Breakfast",
        description: "Morning meal options available for staying guests.",
        icon: "coffee",
        confirmWithClient: true,
        tagText: "Free breakfast — [Confirm with client]"
      },
      {
        id: "parking",
        title: "On-Site Parking",
        description: "Dedicated parking space for guests arriving by car.",
        icon: "car",
        confirmWithClient: true,
        tagText: "Free parking — [Confirm with client]"
      },
      {
        id: "wifi",
        title: "Wi-Fi Access",
        description: "Wireless internet access for remote work and browsing.",
        icon: "wifi",
        confirmWithClient: true,
        tagText: "Free Wi-Fi — [Confirm with client]"
      },
      {
        id: "reception",
        title: "24-Hour Reception",
        description: "Front desk support available day and night for check-ins and enquiries.",
        icon: "clock",
        confirmWithClient: false,
        tagText: "Open 24 hours"
      },
      {
        id: "ac",
        title: "Air Conditioning",
        description: "Climate-controlled guest rooms for Abuja's warm weather.",
        icon: "snowflake",
        confirmWithClient: true,
        tagText: "[Confirm with client]"
      },
      {
        id: "security",
        title: "Property Security",
        description: "Controlled guest access and round-the-clock on-site presence.",
        icon: "shield",
        confirmWithClient: true,
        tagText: "[Confirm with client]"
      }
    ]
  },

  bookingStepsSection: {
    eyebrow: "Simple Process",
    title: "How booking works",
    subtitle: "No complicated checkout—confirm availability directly with the hotel team in three steps.",
    steps: [
      {
        number: "01",
        title: "Send an enquiry",
        description:
          "Pick a room type and message us on WhatsApp or submit your dates using the booking enquiry form."
      },
      {
        number: "02",
        title: "Confirm your dates",
        description:
          "Our 24-hour front desk replies with current room availability, applicable rates, and reservation details."
      },
      {
        number: "03",
        title: "Arrive and check in",
        description:
          "Head to No.1 211 Rd, off 21 Road 2, Gwarinpa, Abuja and check in smoothly at reception."
      }
    ]
  },

  testimonialsSection: {
    eyebrow: "Guest Feedback",
    title: "Guest reviews",
    subtitle:
      "Placeholder slots prepared for verified guest feedback from Paint House Hotel Classic.",
    items: [
      {
        id: "placeholder-1",
        label: "Sample review, replace with client testimonial",
        placeholderBody:
          "Reserved space for a verified guest review highlighting room comfort, cleanliness, or check-in experience.",
        sourceNote: "Guest name & stay date — pending client input"
      },
      {
        id: "placeholder-2",
        label: "Sample review, replace with client testimonial",
        placeholderBody:
          "Reserved space for a verified guest review from a business or leisure visitor staying in Gwarinpa.",
        sourceNote: "Guest name & stay date — pending client input"
      },
      {
        id: "placeholder-3",
        label: "Sample review, replace with client testimonial",
        placeholderBody:
          "Reserved space for a verified guest review covering location convenience and front desk hospitality.",
        sourceNote: "Guest name & stay date — pending client input"
      }
    ]
  },

  bookingForm: {
    eyebrow: "Direct Enquiry",
    title: "Send a booking enquiry",
    subtitle:
      "Fill in your preferred dates and room type. You can submit directly or forward the enquiry straight to our 24-hour WhatsApp desk.",
    // Leave empty for client-side preview + WhatsApp handoff, or set a Formspree/Netlify/API endpoint URL.
    formEndpoint: "",
    submitButtonLabel: "Submit Booking Enquiry",
    guestsOptions: ["1 Guest", "2 Guests", "3 Guests", "4+ Guests"]
  },

  footer: {
    note: "Website prototype by Sulien Web",
    disclaimer:
      "Prototype preview: items marked [Confirm with client] and sample testimonial cards await final confirmation from Paint House Hotel Classic."
  }
};

