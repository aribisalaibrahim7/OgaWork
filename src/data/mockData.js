export const mockArtisans = [
  {
    id: 1,
    name: "Tunde Balogun",
    category: "Electrician",
    rating: 4.9,
    reviewsCount: 38,
    hourlyRate: 4500,
    location: "Ikeja, Lagos",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tunde",
    verification: {
      identity: true, // BVN/NIN verified
      skill: true,    // Practical test passed
      guarantor: true // Verified community guarantor
    },
    bio: "Certified electrical engineer specializing in home automation, solar inverter setups, AC repair, and resolving complex wiring faults. Fast response times within Ikeja and environs.",
    skills: ["Inverter Setup", "House Wiring", "AC Installation", "Generator Repair", "Fault Diagnostics"],
    portfolio: [
      { title: "Solar Inverter Installation (5KVA)", description: "Completed a hybrid solar setup for a residential house in Gbagada." },
      { title: "Smart Home Smart Switch Wiring", description: "Wired up smart controls and automated sockets for an office in Ikeja." }
    ],
    reviews: [
      {
        id: 101,
        userName: "Femi A.",
        rating: 5,
        date: "2026-05-20",
        comment: "Oga Tunde did a fantastic job. He arrived on time and resolved our inverter charging issues. Very professional!",
        tags: ["Punctual", "Highly Skilled", "Clean Work"]
      },
      {
        id: 102,
        userName: "Sandra E.",
        rating: 4,
        date: "2026-05-12",
        comment: "Excellent service. He explained why the wiring was heating up and replaced it. No hidden charges.",
        tags: ["Honest Pricing", "Explains Well"]
      }
    ]
  },
  {
    id: 2,
    name: "Amina Bello",
    category: "Tutor",
    rating: 4.8,
    reviewsCount: 42,
    hourlyRate: 3500,
    location: "Wuse 2, Abuja",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amina",
    verification: {
      identity: true,
      skill: true,
      guarantor: true
    },
    bio: "Passionate mathematics and physics tutor with 5+ years of experience preparing students for WAEC, NECO, UTME (JAMB), and IGCSE. Focused on building strong foundational concepts.",
    skills: ["WAEC Prep", "JAMB Prep", "Further Mathematics", "Advanced Physics", "IGCSE Curricula"],
    portfolio: [
      { title: "JAMB Math Bootcamp", description: "Helped 15 students achieve a score of 80+ in JAMB Mathematics." },
      { title: "WAEC Preparation Classes", description: "Run private classes with 95% pass rate (A1-C6) in science subjects." }
    ],
    reviews: [
      {
        id: 201,
        userName: "Ibrahim K.",
        rating: 5,
        date: "2026-05-28",
        comment: "Amina is patient and extremely good. My son went from failing Further Maths to getting a B in WAEC. Highly recommend her!",
        tags: ["Patient", "Excellent Method", "Encouraging"]
      }
    ]
  },
  {
    id: 3,
    name: "Emeka Okafor",
    category: "Plumber",
    rating: 4.7,
    reviewsCount: 29,
    hourlyRate: 4000,
    location: "Surulere, Lagos",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emeka",
    verification: {
      identity: true,
      skill: true,
      guarantor: false
    },
    bio: "Reliable plumber for all residential plumbing needs: borehole connection, water pump repair, bathroom fittings, pipe leak detection, and sewage maintenance. Clean work guaranteed.",
    skills: ["Borehole Pump Repair", "Leak Detection", "Bathroom Fitout", "Drain Unclogging", "PPR Pipe Welding"],
    portfolio: [
      { title: "Borehole Water System Setup", description: "Connected a 2HP borehole pump to overhead tanks with auto-controllers." },
      { title: "Bathroom Modern Renovation", description: "Installed new showers, washbasins, and toilet systems in a flat." }
    ],
    reviews: [
      {
        id: 301,
        userName: "Tolani O.",
        rating: 5,
        date: "2026-05-18",
        comment: "Emeka sorted our plumbing leaks in the kitchen. Very tidy worker. I didn't have to clean up after him at all.",
        tags: ["Tidy Work", "Polite", "Reasonable Price"]
      }
    ]
  },
  {
    id: 4,
    name: "Chioma Nnaji",
    category: "Designer",
    rating: 5.0,
    reviewsCount: 56,
    hourlyRate: 8000,
    location: "Lekki, Lagos",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chioma",
    verification: {
      identity: true,
      skill: true,
      guarantor: true
    },
    bio: "Professional UI/UX and brand designer helping businesses build premium websites, mobile applications, and visual brand identities. Let's make your brand look world-class.",
    skills: ["UI/UX Design", "Figma", "Logo Design", "Brand Guidelines", "Pitch Deck Design"],
    portfolio: [
      { title: "Fintech App UI Design", description: "Designed full Figma mockup for a Nigerian savings and investment app." },
      { title: "Tech Startup Branding Package", description: "Created logos, typography systems, and pitch materials for a logistics firm." }
    ],
    reviews: [
      {
        id: 401,
        userName: "Dotun A.",
        rating: 5,
        date: "2026-05-25",
        comment: "Chioma is exceptionally creative. Her design blew the investors away. Her communication is 10/10.",
        tags: ["Creative Genius", "Super Fast", "Great Communication"]
      }
    ]
  },
  {
    id: 5,
    name: "Yusuf Ibrahim",
    category: "Mechanic",
    rating: 4.6,
    reviewsCount: 22,
    hourlyRate: 5000,
    location: "Garki, Abuja",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Yusuf",
    verification: {
      identity: true,
      skill: false,
      guarantor: true
    },
    bio: "Diagnostic specialist mechanic for Japanese and German cars (Toyota, Honda, Mercedes-Benz). Engine rebuilding, transmission repairs, electrical faults, and routine servicing.",
    skills: ["OBD2 Diagnostics", "Engine Servicing", "Brake Calibration", "Gearbox Repair", "Car Electrical Faults"],
    portfolio: [
      { title: "Engine Rebuild (Toyota Camry)", description: "Complete engine overhaul and tuning with a 6-month warranty." },
      { title: "Mercedes Benz ECU Programming", description: "Diagnosed electrical failure and reprogrammed ECU to restore drive power." }
    ],
    reviews: [
      {
        id: 501,
        userName: "Bala M.",
        rating: 5,
        date: "2026-05-15",
        comment: "Yusuf is a master mechanic. He used a computer scanner to find the check engine light issue that three other mechanics failed to solve.",
        tags: ["Computer Diagnostics", "Honest", "No Guesswork"]
      }
    ]
  },
  {
    id: 6,
    name: "Olumide Adebayo",
    category: "Electrician",
    rating: 4.7,
    reviewsCount: 15,
    hourlyRate: 3800,
    location: "Yaba, Lagos",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Olumide",
    verification: {
      identity: true,
      skill: true,
      guarantor: true
    },
    bio: "Domestic wiring specialist. Expert in installing lighting fixtures, distribution boards, conduits, and generators. Serving Yaba, Sabo, and Surulere areas.",
    skills: ["DB Box Setup", "Conduit Wiring", "Generator Maintenance", "Chandelier Installation"],
    portfolio: [
      { title: "Duplex Conduit Wiring", description: "Wired an entire 4-bedroom duplex with safety surge protectors." }
    ],
    reviews: [
      {
        id: 601,
        userName: "Nneka U.",
        rating: 4,
        date: "2026-05-01",
        comment: "Olumide was efficient. He rewired my salon after a power surge destroyed the mains. Recommended.",
        tags: ["Quick Response", "Reasonable Fee"]
      }
    ]
  }
];

export const locations = [
  "Ikeja, Lagos",
  "Yaba, Lagos",
  "Surulere, Lagos",
  "Lekki, Lagos",
  "Gbagada, Lagos",
  "Victoria Island, Lagos",
  "Wuse 2, Abuja",
  "Garki, Abuja",
  "Maitama, Abuja"
];

export const categories = [
  { name: "Electrician", icon: "⚡" },
  { name: "Plumber", icon: "🔧" },
  { name: "Tutor", icon: "📚" },
  { name: "Designer", icon: "🎨" },
  { name: "Mechanic", icon: "🚗" }
];

export const mockJobs = [
  {
    id: 1001,
    clientName: "Ngozi Obi",
    category: "Electrician",
    title: "Burnt Distribution Box & AC Power Line Repair",
    description: "My AC tripped off the power. Now the main distribution box has a burnt plastic smell and the fuse is damaged. I need a qualified electrician to rewire the line and replace the fuse. I have a running solar system for lighting/testing.",
    budget: 18000,
    location: "Ikeja, Lagos",
    powerPref: "🔌 I have backup Generator / Solar power",
    datePosted: "2026-06-01"
  },
  {
    id: 1002,
    clientName: "Kunle Alabi",
    category: "Plumber",
    title: "Leaking Bathroom Pipes & Water Tank Connection",
    description: "Our overhead water tank is leaking from the union joints. Also, the kitchen sink drain is clogged and dripping. Need standard PPR pipes replacement. No power needed for this job, just hand tools.",
    budget: 12000,
    location: "Surulere, Lagos",
    powerPref: "🛠️ Not applicable (Hand tools only)",
    datePosted: "2026-06-02"
  },
  {
    id: 1003,
    clientName: "Fatima Musa",
    category: "Tutor",
    title: "JAMB Mathematics & Physics Preparatory Private Classes",
    description: "Looking for an expert female tutor to prepare my daughter for the upcoming JAMB exam. Focus is on solving past question papers and time management. Classes are online or physical in Wuse. Requires active grid power or strong solar for laptops.",
    budget: 35000,
    location: "Wuse 2, Abuja",
    powerPref: "⚡ Requires NEPA/Grid power active",
    datePosted: "2026-05-30"
  },
  {
    id: 1004,
    clientName: "Alhaji Ibrahim",
    category: "Mechanic",
    title: "Toyota Camry 2018 Engine Overheating Check",
    description: "My car engine starts overheating after driving for about 15 minutes. Checked the radiator, seems clean but coolant is drying up fast. Might need cylinder head gasket replacement or hose sealing. Bring your computer diagnostics scanner.",
    budget: 25000,
    location: "Garki, Abuja",
    powerPref: "🛠️ Not applicable (Hand tools only)",
    datePosted: "2026-06-02"
  },
  {
    id: 1005,
    clientName: "Kemi Adeyemi",
    category: "Designer",
    title: "Logo & Brand Packaging for Local Spices Business",
    description: "I need a beautiful, clean label design for my local food spices product line (packaged garlic, ginger, and soup mixes). Need mockups for jars and social media banner. Can be done remotely.",
    budget: 40000,
    location: "Lekki, Lagos",
    powerPref: "🛠️ Not applicable (Hand tools only)",
    datePosted: "2026-06-01"
  }
];

