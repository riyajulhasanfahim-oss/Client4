export type Language = 'en' | 'bn';

export type VehicleCategory = 'all' | 'suv' | 'sedan' | 'mpv';
export type FuelFilter = 'all' | 'Hybrid' | 'Octane';

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  trim: string;
  year: number;
  category: Exclude<VehicleCategory, 'all'>;
  categoryLabel: { en: string; bn: string };
  fuel: 'Hybrid' | 'Octane';
  engineCc: number;
  transmission: string;
  drivetrain: string;
  mileageKm: number;
  exteriorColor: string;
  interiorColor: string;
  chassisCode: string;
  auctionGrade: string;
  interiorGrade: string;
  auctionHouse: string;
  priceBdt: number; // In Taka
  availability: { en: string; bn: string };
  image: string;
  imageAlt: string;
  summary: { en: string; bn: string };
  highlights: string[];
}

export interface ServicePillar {
  number: string;
  title: { en: string; bn: string };
  description: { en: string; bn: string };
  proof: { en: string; bn: string };
}

export interface ClientStory {
  id: string;
  name: string;
  role: string;
  location: string;
  vehicle: string;
  quote: { en: string; bn: string };
  deliveryDate: string;
}

export const SHOWROOM_INFO = {
  brandName: 'Classic Autos BD',
  logoImage: '/assets/aistudio/FB_IMG_1797139541077_ae75bb87.jpg',
  facebookUrl: 'https://www.facebook.com/bdclassicautos',
  facebookHandle: 'facebook.com/bdclassicautos',
  phoneDisplay: '+880 1958-369636',
  phoneRaw: '+8801958369636',
  whatsappLink:
    'https://wa.me/8801958369636?text=Hello%20Classic%20Autos%20BD%2C%20I%20would%20like%20to%20inquire%20about%20a%20vehicle.',
  address: {
    en: '33 Jahurul Islam Avenue, Aftabnagar, Dhaka, Bangladesh',
    bn: '৩৩ জহুরুল ইসলাম এভিনিউ, আফতাবনগর, ঢাকা, বাংলাদেশ',
  },
  shortAddress: {
    en: '33 Jahurul Islam Ave, Aftabnagar, Dhaka',
    bn: '৩৩ জহুরুল ইসলাম এভিনিউ, আফতাবনগর, ঢাকা',
  },
  hours: {
    en: 'Open Daily · 10:00 AM – 8:00 PM',
    bn: 'প্রতিদিন খোলা · সকাল ১০:০০ – রাত ৮:০০',
  },
  heroImage: '/src/assets/images/hero_classic_autos_showroom_1797137947613.jpg',
};

export const VEHICLES: Vehicle[] = [
  {
    id: 'toyota-harrier-z-leather-2022',
    make: 'Toyota',
    model: 'Harrier Z Leather',
    trim: 'Z Leather Package · E-Four',
    year: 2022,
    category: 'suv',
    categoryLabel: { en: 'SUV & Crossover', bn: 'এসইউভি ও ক্রসওভার' },
    fuel: 'Hybrid',
    engineCc: 2500,
    transmission: 'e-CVT Automatic',
    drivetrain: '2WD / Hybrid',
    mileageKm: 18400,
    exteriorColor: 'Precious Black / Pearl White',
    interiorColor: 'Black Perforated Leather',
    chassisCode: 'AXUH80-0048219',
    auctionGrade: '4.5',
    interiorGrade: 'A',
    auctionHouse: 'USS Tokyo',
    priceBdt: 9850000,
    availability: { en: 'Ready in Aftabnagar Showroom', bn: 'আফতাবনগর শোরুমে প্রস্তুত' },
    image: '/src/assets/images/car_toyota_harrier_z_1797137947714.jpg',
    imageAlt: '2022 Pearl White Toyota Harrier Z Leather Package hybrid SUV in studio view',
    summary: {
      en: 'Flagship Japanese coupe-SUV featuring panoramic dimming sunroof, JBL 9-speaker acoustics, 360° surround view monitor, and genuine USS Tokyo Grade 4.5 verification.',
      bn: 'প্যানোরামিক ডাইমিং সানরুফ, জেবিএল ৯-স্পিকার সাউন্ড, ৩৬০° ক্যামেরা এবং ইউএসএস টোকিও গ্রেড ৪.৫ ভেরিফায়েড জাপানি হাইব্রিড লাক্সারি এসইউভি।',
    },
    highlights: [
      'Electrochromic Panoramic Sunroof',
      'JBL Premium 9-Speaker Audio & 12.3" Display',
      'Head-Up Display (HUD) & Digital Rearview Mirror',
      'Ventilated & Heated Leather Memory Seats',
      'Toyota Safety Sense 2.0 & 360° View Camera',
      'Hands-Free Power Tailgate & 19" Factory Alloys',
    ],
  },
  {
    id: 'toyota-prado-txl-2021',
    make: 'Toyota',
    model: 'Land Cruiser Prado',
    trim: 'TX-L Package · 7-Seater',
    year: 2021,
    category: 'suv',
    categoryLabel: { en: 'SUV & 4x4', bn: 'এসইউভি ও ৪x৪' },
    fuel: 'Octane',
    engineCc: 2700,
    transmission: '6-Speed Super ECT',
    drivetrain: 'Full-Time 4WD',
    mileageKm: 24600,
    exteriorColor: 'Attitude Black Mica',
    interiorColor: 'Beige Genuine Leather',
    chassisCode: 'TRJ150-0119482',
    auctionGrade: '4.5',
    interiorGrade: 'A',
    auctionHouse: 'TAA Kinki',
    priceBdt: 14800000,
    availability: { en: 'Ready in Aftabnagar Showroom', bn: 'আফতাবনগর শোরুমে প্রস্তুত' },
    image: '/src/assets/images/car_land_cruiser_prado_1797137948605.jpg',
    imageAlt: '2021 Attitude Black Toyota Land Cruiser Prado TX-L SUV in studio view',
    summary: {
      en: 'Commanding 7-seat body-on-frame flagship built for Dhaka roads and highway touring, complete with factory sunroof, beige leather cabin, and Modellista aero accents.',
      bn: 'ঢাকার রাস্তা ও দূরপাল্লার ভ্রমণের জন্য আদর্শ ৭-সিটের ফ্ল্যাগশিপ ৪x৪ এসইউভি — ফ্যাক্টরি সানরুফ, বেইজ লেদার ইন্টেরিয়র এবং ভেরিফায়েড গ্রেড ৪.৫।',
    },
    highlights: [
      'Factory Tilt & Slide Moonroof',
      '7-Seater Power-Folding Third Row',
      'Tri-Beam LED Headlamps & Daytime Running Lights',
      'Beige Perforated Leather with Seat Cooling',
      '360° Multi-Terrain Camera & Parking Sensors',
      '19-Inch Two-Tone Machined Factory Alloys',
    ],
  },
  {
    id: 'toyota-crown-rs-advance-2021',
    make: 'Toyota',
    model: 'Crown RS Advance',
    trim: '2.5L Hybrid · Executive',
    year: 2021,
    category: 'sedan',
    categoryLabel: { en: 'Executive Sedan', bn: 'এক্সিকিউটিভ সেডান' },
    fuel: 'Hybrid',
    engineCc: 2500,
    transmission: 'e-CVT with Paddle Shift',
    drivetrain: 'Rear-Wheel Drive',
    mileageKm: 21300,
    exteriorColor: 'Precious Black Pearl',
    interiorColor: 'Obsidian Leather & Brushed Trim',
    chassisCode: 'AZSH20-1039411',
    auctionGrade: '4.5',
    interiorGrade: 'A',
    auctionHouse: 'USS Nagoya',
    priceBdt: 8400000,
    availability: { en: 'Ready in Aftabnagar Showroom', bn: 'আফতাবনগর শোরুমে প্রস্তুত' },
    image: '/src/assets/images/car_toyota_crown_rs_1797137948864.jpg',
    imageAlt: '2021 Obsidian Black Toyota Crown RS Advance luxury sedan in studio view',
    summary: {
      en: 'Rear-wheel-drive Japanese executive benchmark pairing whisper-quiet hybrid efficiency with adaptive variable suspension, sequential LED indicators, and executive rear comfort.',
      bn: 'অ্যাডাপ্টিভ সাসপেনশন, রিয়ার-হুইল ড্রাইভ ব্যালেন্স এবং নিঃশব্দ হাইব্রিড পারফরম্যান্স সমৃদ্ধ জাপানি এক্সিকিউটিভ লাক্সারি সেডান।',
    },
    highlights: [
      'Adaptive Variable Suspension (AVS) Drive Modes',
      'Triple-Beam LED Headlights with Sequential Turn Signals',
      'Rear Executive Console & Power Sunshade',
      'Blind Spot Monitor & Radar Cruise Control',
      'RS Sport 18-Inch Dark Sputtering Alloys',
      'Dual-Zone Climate & Nanoe Air Purification',
    ],
  },
  {
    id: 'honda-vezel-ehev-z-2023',
    make: 'Honda',
    model: 'Vezel e:HEV Z',
    trim: 'e:HEV Z · Sensing',
    year: 2023,
    category: 'suv',
    categoryLabel: { en: 'Compact Hybrid SUV', bn: 'কম্প্যাক্ট হাইব্রিড এসইউভি' },
    fuel: 'Hybrid',
    engineCc: 1500,
    transmission: 'e-CVT Dual-Motor Hybrid',
    drivetrain: 'Front-Wheel Drive',
    mileageKm: 9200,
    exteriorColor: 'Platinum White Pearl',
    interiorColor: 'Charcoal Half-Leather',
    chassisCode: 'RV5-1084520',
    auctionGrade: '5.0',
    interiorGrade: 'A',
    auctionHouse: 'Honda Auto Auction',
    priceBdt: 5250000,
    availability: { en: 'Ready in Aftabnagar Showroom', bn: 'আফতাবনগর শোরুমে প্রস্তুত' },
    image: '/src/assets/images/car_honda_vezel_ehev_1797137949442.jpg',
    imageAlt: '2023 Platinum White Pearl Honda Vezel e:HEV Z hybrid crossover in studio view',
    summary: {
      en: 'Nearly-new Grade 5.0 urban hybrid crossover with body-colored slatted grille, dual-motor electric torque, hands-free power tailgate, and class-leading city fuel economy.',
      bn: 'প্রায় নতুন গ্রেড ৫.০ আরবান হাইব্রিড ক্রসওভার — ডুয়াল-মোটর ইলেকট্রিক টর্ক, হ্যান্ডস-ফ্রি টেইলগেট এবং দারুণ ফুয়েল ইকোনমি।',
    },
    highlights: [
      'Verified Grade 5.0 / Interior A Condition',
      'Honda Sensing Suite with Adaptive Cruise',
      'Hands-Free Walk-Away Close Power Tailgate',
      'Wireless Smartphone Charger & Heated Steering',
      'Air Diffusion System & Dual-Zone Climate Control',
      '18-Inch Two-Tone Factory Cut Alloys',
    ],
  },
  {
    id: 'toyota-noah-wxb-2021',
    make: 'Toyota',
    model: 'Noah Hybrid Si WxB',
    trim: 'WxB III · 7-Seater Captain',
    year: 2021,
    category: 'mpv',
    categoryLabel: { en: 'Luxury Family MPV', bn: 'ফ্যামিলি এমপিভি' },
    fuel: 'Hybrid',
    engineCc: 1800,
    transmission: 'e-CVT Hybrid',
    drivetrain: 'Front-Wheel Drive',
    mileageKm: 31500,
    exteriorColor: 'Sparkling Black Pearl',
    interiorColor: 'Black Synthetic Leather & Suede',
    chassisCode: 'ZWR80-0482910',
    auctionGrade: '4.5',
    interiorGrade: 'A',
    auctionHouse: 'USS Osaka',
    priceBdt: 4980000,
    availability: { en: 'Ready in Aftabnagar Showroom', bn: 'আফতাবনগর শোরুমে প্রস্তুত' },
    image: '/src/assets/images/car_toyota_noah_hybrid_1797137953143.jpg',
    imageAlt: '2021 Sparkling Black Toyota Noah Hybrid Si WxB family MPV in studio view',
    summary: {
      en: 'Dhaka’s premier 7-seat hybrid family lounge featuring dual power sliding doors, second-row captain chairs, rear ceiling climate vents, and proven 1.8L Toyota hybrid reliability.',
      bn: 'ডুয়াল পাওয়ার স্লাইডিং ডোর, ক্যাপ্টেন সিট, রিয়ার এসি এবং ১.৮ লিটার টয়োটা হাইব্রিড ইঞ্জিন সহ পরিবারের জন্য সেরা ৭-সিটের এমপিভি।',
    },
    highlights: [
      'Dual One-Touch Power Sliding Doors',
      'Second-Row Long-Slide Captain Chairs',
      'WxB III Smoked Chrome Exterior Package',
      'Rear Overhead Independent Climate Control',
      'Pre-Collision Safety & Lane Departure Alert',
      'Original Japanese Alpine Rear Flip-Down Monitor',
    ],
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01.',
    title: {
      en: 'Auction-Verified Ready Stock',
      bn: 'অকশন-ভেরিফায়েড রেডি স্টক',
    },
    description: {
      en: 'Every vehicle on our Aftabnagar showroom floor comes with an original, verifiable Japanese auction sheet (USS, TAA, Honda AA) and documented mileage history before you commit.',
      bn: 'আমাদের আফতাবনগর শোরুমের প্রতিটি গাড়ির সাথে আসল জাপানি অকশন শিট (USS, TAA, Honda AA) এবং সত্যিকারের মাইলেজ যাচাইয়ের পূর্ণ নিশ্চয়তা থাকে।',
    },
    proof: {
      en: '100% chassis-matched auction verification prior to booking',
      bn: 'বুকিংয়ের আগেই ১০০% চেসিস-ম্যাচড অকশন ভেরিফিকেশন',
    },
  },
  {
    number: '02.',
    title: {
      en: 'Direct Japan Auction Pre-Order',
      bn: 'সরাসরি জাপান অকশন প্রি-অর্ডার',
    },
    description: {
      en: 'Looking for a specific trim, exterior color, or low-mileage unit? Bid directly with our Tokyo & Yokohama sourcing partners with transparent CNF, customs duty, and port clearance breakdown.',
      bn: 'নির্দিষ্ট রঙ, ট্রিম বা কম মাইলেজের গাড়ি খুঁজছেন? জাপানের সরাসরি অকশন থেকে স্বচ্ছ সিএনএফ ও কাস্টমস খরচসহ পছন্দের গাড়ি প্রি-অর্ডার করুন।',
    },
    proof: {
      en: '45–60 day port-to-showroom delivery via Mongla or Chattogram',
      bn: 'মোংলা বা চট্টগ্রাম বন্দর হয়ে ৪৫–৬০ দিনে শোরুম ডেলিভারি',
    },
  },
  {
    number: '03.',
    title: {
      en: 'Bank Auto Loan & BRTA Assistance',
      bn: 'ব্যাংক অটো লোন ও বিআরটিএ সাপোর্ট',
    },
    description: {
      en: 'We coordinate documentation directly with leading Bangladeshi private banks and NBFIs for competitive financing, alongside complete BRTA registration, digital plate, and smart card processing.',
      bn: 'দেশের শীর্ষস্থানীয় বেসরকারি ব্যাংক ও এনবিএফআই থেকে দ্রুত অটো লোন প্রসেসিং এবং সম্পূর্ণ বিআরটিএ রেজিস্ট্রেশন ও স্মার্ট কার্ড সহায়তা।',
    },
    proof: {
      en: 'Up to 70% financing coordination · 7-working-day approval support',
      bn: 'সর্বোচ্চ ৭০% পর্যন্ত ব্যাংক লোন ও দ্রুত কাগজপত্র প্রসেসিং',
    },
  },
  {
    number: '04.',
    title: {
      en: 'Fair Trade-In & After-Sales Support',
      bn: 'ট্রেড-ইন এক্সচেঞ্জ ও আফটার-সেলস কেয়ার',
    },
    description: {
      en: 'Upgrade seamlessly by exchanging your existing Dhaka-registered vehicle at transparent market value, backed by our post-delivery hybrid battery and diagnostic care guidance.',
      bn: 'আপনার বর্তমান ব্যবহৃত গাড়ি ন্যায্য মূল্যে এক্সচেঞ্জ করে নতুন গাড়িতে আপগ্রেড করুন, সাথে থাকছে ডেলিভারি-পরবর্তী হাইব্রিড সার্ভিসিং গাইডেন্স।',
    },
    proof: {
      en: 'Same-day physical inspection & valuation at 33 Jahurul Islam Ave',
      bn: 'একই দিনে গাড়ি পরিদর্শন এবং ন্যায্য মূল্যায়ন সুবিধা',
    },
  },
];

export const CLIENT_STORIES: ClientStory[] = [
  {
    id: 'story-1',
    name: 'Engr. Mahmudul Hasan',
    role: 'Director, Civil Infrastructure Group',
    location: 'Bashundhara R/A, Dhaka',
    vehicle: '2022 Toyota Harrier Z Leather',
    quote: {
      en: 'They showed me the live Japanese auction sheet and port inspection photos before I even placed my token. Registration and bank loan disbursement finished within two weeks.',
      bn: 'টোকেন দেওয়ার আগেই তারা আসল জাপানি অকশন শিট ও পোর্টের ছবি দেখিয়েছে। দুই সপ্তাহের মধ্যেই ব্যাংক লোন ও রেজিস্ট্রেশন সম্পন্ন হয়েছে।',
    },
    deliveryDate: 'Delivered October 2026',
  },
  {
    id: 'story-2',
    name: 'Dr. Farhana Rahman',
    role: 'Consultant Physician',
    location: 'Banani, Dhaka',
    vehicle: '2023 Honda Vezel e:HEV Z',
    quote: {
      en: 'I exchanged my older Premio for a Grade 5.0 Vezel e:HEV at their Aftabnagar showroom. Transparent valuation, zero hidden fees, and attentive delivery handover.',
      bn: 'আফতাবনগর শোরুমে আমার পুরনো প্রিমিও এক্সচেঞ্জ করে গ্রেড ৫.০ ভেজেল নিয়েছি। কোনো গোপন খরচ ছাড়াই খুব স্বচ্ছ ও আন্তরিক সেবা পেয়েছি।',
    },
    deliveryDate: 'Delivered September 2026',
  },
  {
    id: 'story-3',
    name: 'Tariqul Islam Chowdhury',
    role: 'Managing Partner, Apparel Exports',
    location: 'Gulshan-2, Dhaka',
    vehicle: '2021 Land Cruiser Prado TX-L',
    quote: {
      en: 'Sourced our Attitude Black Prado TX-L via direct Japan pre-order. Every milestone from Yokohama shipment to Mongla clearance was shared promptly over WhatsApp.',
      bn: 'সরাসরি জাপান প্রি-অর্ডারের মাধ্যমে আমাদের প্রাডো টিএক্স-এল এনেছি। শিপমেন্ট থেকে ক্লিয়ারেন্স পর্যন্ত প্রতিটি আপডেট সময়মতো পেয়েছি।',
    },
    deliveryDate: 'Delivered August 2026',
  },
];

export const COPY = {
  en: {
    nav: {
      inventory: 'Inventory',
      services: 'Services',
      financing: 'Financing',
      about: 'About',
      contact: 'Contact',
      bookVisit: 'Book a Visit',
    },
    hero: {
      locationTag: 'Aftabnagar, Dhaka · Verified Japanese Imports',
      headline: 'Auction-Verified Japanese & Luxury Automobiles in Dhaka',
      subheadline:
        'Curated ready-stock hybrids, SUVs, and executive sedans backed by genuine Japanese auction sheets, transparent pricing, and tailored bank financing.',
      primaryCta: 'Explore Inventory',
      secondaryCta: 'Direct Japan Pre-Order',
      facebookCta: 'Visit Official Facebook',
    },
    inventory: {
      kicker: 'Curated Showroom Stock',
      title: 'Vehicles Available for Immediate Inspection',
      subtitle:
        'Every car on our Aftabnagar floor is physically inspectable with chassis-matched Japanese auction records.',
      searchPlaceholder: 'Search model, chassis, or trim...',
      allCategories: 'All Vehicles',
      suv: 'SUV & 4x4',
      sedan: 'Executive Sedan',
      mpv: 'MPV & Family',
      allFuel: 'All Fuel',
      hybrid: 'Hybrid',
      octane: 'Octane',
      viewDetails: 'Inspect Specs & Grade',
      emptyTitle: 'No ready-stock vehicles match your filter',
      emptyDesc:
        'Try clearing your search filter or request a direct Japan auction pre-order for this exact model.',
      resetFilters: 'Reset Filters',
      preorderCardKicker: 'Bespoke Sourcing',
      preorderCardTitle: 'Looking for a Specific Grade or Color?',
      preorderCardDesc:
        'Order directly from USS & TAA Japan auctions with verified inspection sheets, full duty transparency, and 45–60 day delivery to Dhaka.',
      preorderCardCta: 'Request Japan Pre-Order',
    },
    services: {
      kicker: 'Showroom Assurance',
      title: 'Transparent From Japan Auction to Dhaka Handover',
      subtitle:
        'Buying a reconditioned or luxury vehicle should never involve guesswork. Every step is documented and verifiable.',
      emiTitle: 'Auto Loan & Monthly EMI Estimator',
      emiSubtitle:
        'Estimate monthly installments with standard Bangladeshi bank auto-loan terms (up to 70% LTV, 12–60 months).',
      selectVehicle: 'Select Showroom Vehicle or Custom Budget',
      customBudget: 'Custom Vehicle Price',
      vehiclePriceLabel: 'Vehicle Price (BDT)',
      downPaymentLabel: 'Down Payment',
      interestLabel: 'Annual Interest Rate',
      tenureLabel: 'Loan Tenure',
      monthsUnit: 'Months',
      monthlyEmi: 'Estimated Monthly EMI',
      loanAmount: 'Loan Principal',
      downPaymentAmount: 'Down Payment',
      totalInterest: 'Total Interest',
      applyFinancing: 'Request Financing Consultation',
    },
    about: {
      kicker: 'Showroom & Client Trust',
      title: 'Visit Classic Autos BD at Aftabnagar',
      subtitle:
        'Inspect our vehicles in person, verify original auction records at our desk, and speak directly with our sourcing specialists.',
      addressLabel: 'Showroom Address',
      hotlineLabel: 'Direct Hotline & WhatsApp',
      hoursLabel: 'Visiting Hours',
      socialLabel: 'Official Facebook Page',
      followFacebook: 'View Daily Stock Updates on Facebook',
      clientHeading: 'Recent Dhaka Deliveries',
    },
    contact: {
      title: 'Book a Showroom Visit or Inquiry',
      subtitle:
        'Reserve an inspection slot at 33 Jahurul Islam Avenue, request a Japan pre-order quote, or appraise your trade-in.',
      tabVisit: 'Showroom Visit',
      tabPreorder: 'Japan Pre-Order',
      tabTradeIn: 'Trade-In',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Tanvir Ahmed',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: '+880 1XXX-XXXXXX',
      vehicleLabel: 'Interested Vehicle or Model',
      vehiclePlaceholder: 'e.g. 2022 Toyota Harrier Z Leather',
      dateLabel: 'Preferred Date',
      notesLabel: 'Notes or Specifications (Optional)',
      notesPlaceholder: 'Share preferred color, financing requirement, or exchange car details...',
      submitVisit: 'Confirm Showroom Appointment',
      submitPreorder: 'Request Pre-Order Quote',
      submitTradeIn: 'Request Trade-In Valuation',
      confirmedTitle: 'Inquiry Registered',
      confirmedDesc:
        'Our showroom specialist will contact you shortly on your phone number. You may also message us directly on WhatsApp or Facebook.',
      sendAnother: 'Submit Another Request',
      callDirectly: 'Call Hotline Now',
    },
    footer: {
      tagline: 'Curated Japanese reconditioned & luxury automobiles in Dhaka.',
      rights: 'Classic Autos BD. All rights reserved.',
    },
  },
  bn: {
    nav: {
      inventory: 'গাড়ির কালেকশন',
      services: 'সেবাসমূহ',
      financing: 'ইএমআই হিসাব',
      about: 'আমাদের সম্পর্কে',
      contact: 'যোগাযোগ',
      bookVisit: 'ভিজিট বুক করুন',
    },
    hero: {
      locationTag: 'আফতাবনগর, ঢাকা · ভেরিফায়েড জাপানি ইমপোর্ট',
      headline: 'ঢাকায় অকশন-ভেরিফায়েড জাপানি ও লাক্সারি গাড়ির বিশ্বস্ত শোরুম',
      subheadline:
        'আসল জাপানি অকশন শিট, স্বচ্ছ মূল্য এবং সহজ ব্যাংক অটো লোন সুবিধাসহ রেডি-স্টক হাইব্রিড, এসইউভি ও এক্সিকিউটিভ সেডান।',
      primaryCta: 'গাড়ির কালেকশন দেখুন',
      secondaryCta: 'জাপান প্রি-অর্ডার করুন',
      facebookCta: 'অফিশিয়াল ফেসবুক পেজ',
    },
    inventory: {
      kicker: 'রেডি শোরুম স্টক',
      title: 'সরাসরি পরিদর্শনের জন্য প্রস্তুত গাড়িসমূহ',
      subtitle:
        'আমাদের আফতাবনগর শোরুমে থাকা প্রতিটি গাড়ি চেসিস-ভেরিফায়েড জাপানি অকশন শিটসহ সরাসরি দেখে যাচাই করতে পারবেন।',
      searchPlaceholder: 'মডেল, ব্র্যান্ড বা চেসিস খুঁজুন...',
      allCategories: 'সব গাড়ি',
      suv: 'এসইউভি ও ৪x৪',
      sedan: 'এক্সিকিউটিভ সেডান',
      mpv: 'ফ্যামিলি এমপিভি',
      allFuel: 'সব ফুয়েল',
      hybrid: 'হাইব্রিড',
      octane: 'অকটেন',
      viewDetails: 'বিস্তারিত ও গ্রেড দেখুন',
      emptyTitle: 'আপনার সার্চ অনুযায়ী কোনো রেডি স্টক পাওয়া যায়নি',
      emptyDesc:
        'ফিল্টার পরিবর্তন করুন অথবা এই নির্দিষ্ট মডেলটি সরাসরি জাপান অকশন থেকে প্রি-অর্ডার করতে অনুরোধ পাঠান।',
      resetFilters: 'ফিল্টার রিসেট করুন',
      preorderCardKicker: 'কাস্টম সোর্সিং',
      preorderCardTitle: 'নির্দিষ্ট গ্রেড বা রঙের গাড়ি খুঁজছেন?',
      preorderCardDesc:
        'জাপানের USS ও TAA অকশন থেকে সরাসরি পছন্দের গাড়ি প্রি-অর্ডার করুন — স্বচ্ছ ডিউটি হিসাব এবং ৪৫–৬০ দিনে ডেলিভারি।',
      preorderCardCta: 'প্রি-অর্ডার অনুরোধ পাঠান',
    },
    services: {
      kicker: 'ক্লাসিক অটোস বিডি নিশ্চয়তা',
      title: 'জাপান অকশন থেকে ঢাকা হ্যান্ডওভার পর্যন্ত সম্পূর্ণ স্বচ্ছতা',
      subtitle:
        'রিকন্ডিশন্ড বা লাক্সারি গাড়ি কেনার প্রতিটি ধাপ থাকে কাগজে-কলমে প্রমাণিত ও যাচাইযোগ্য।',
      emiTitle: 'ব্যাংক অটো লোন ও মাসিক ইএমআই ক্যালকুলেটর',
      emiSubtitle:
        'বাংলাদেশের শীর্ষ ব্যাংকগুলোর স্ট্যান্ডার্ড শর্ত অনুযায়ী মাসিক কিস্তির আনুমানিক হিসাব দেখুন।',
      selectVehicle: 'শোরুমের গাড়ি বা কাস্টম বাজেট নির্বাচন করুন',
      customBudget: 'কাস্টম গাড়ির মূল্য',
      vehiclePriceLabel: 'গাড়ির মূল্য (টাকা)',
      downPaymentLabel: 'ডাউন পেমেন্ট',
      interestLabel: 'বার্ষিক সুদের হার',
      tenureLabel: 'লোনের মেয়াদ',
      monthsUnit: 'মাস',
      monthlyEmi: 'আনুমানিক মাসিক ইএমআই',
      loanAmount: 'লোনের পরিমাণ',
      downPaymentAmount: 'ডাউন পেমেন্ট',
      totalInterest: 'মোট সুদ',
      applyFinancing: 'লোন পরামর্শের জন্য যোগাযোগ করুন',
    },
    about: {
      kicker: 'শোরুম ও গ্রাহক আস্থা',
      title: 'সরাসরি ভিজিট করুন ক্লাসিক অটোস বিডি — আফতাবনগর',
      subtitle:
        'শোরুমে এসে গাড়ি দেখুন, আমাদের ডেস্কে আসল অকশন শিট যাচাই করুন এবং সরাসরি এক্সপার্টদের সাথে কথা বলুন।',
      addressLabel: 'শোরুমের ঠিকানা',
      hotlineLabel: 'হটলাইন ও হোয়াটসঅ্যাপ',
      hoursLabel: 'খোলা থাকার সময়',
      socialLabel: 'অফিশিয়াল ফেসবুক পেজ',
      followFacebook: 'প্রতিদিনের স্টক আপডেট দেখুন ফেসবুকে',
      clientHeading: 'সাম্প্রতিক গ্রাহক ডেলিভারি অভিজ্ঞতা',
    },
    contact: {
      title: 'শোরুম ভিজিট বা গাড়ির ইনকোয়ারি বুক করুন',
      subtitle:
        '৩৩ জহুরুল ইসলাম এভিনিউতে গাড়ি দেখার সময় নির্ধারণ করুন, প্রি-অর্ডার কোট নিন অথবা এক্সচেঞ্জ মূল্যায়ন করান।',
      tabVisit: 'শোরুম ভিজিট',
      tabPreorder: 'জাপান প্রি-অর্ডার',
      tabTradeIn: 'গাড়ি এক্সচেঞ্জ',
      nameLabel: 'আপনার নাম',
      namePlaceholder: 'যেমন: তানভীর আহমেদ',
      phoneLabel: 'ফোন / হোয়াটসঅ্যাপ নম্বর',
      phonePlaceholder: '+880 1XXX-XXXXXX',
      vehicleLabel: 'পছন্দের গাড়ি বা মডেল',
      vehiclePlaceholder: 'যেমন: 2022 Toyota Harrier Z Leather',
      dateLabel: 'পছন্দের তারিখ',
      notesLabel: 'অতিরিক্ত তথ্য বা চাহিদা (ঐচ্ছিক)',
      notesPlaceholder: 'পছন্দের রঙ, ব্যাংক লোন বা এক্সচেঞ্জ গাড়ির বিবরণ লিখুন...',
      submitVisit: 'ভিজিট অ্যাপয়েন্টমেন্ট নিশ্চিত করুন',
      submitPreorder: 'প্রি-অর্ডার কোটেশন চান',
      submitTradeIn: 'এক্সচেঞ্জ মূল্যায়ন অনুরোধ পাঠান',
      confirmedTitle: 'আপনার অনুরোধ গ্রহণ করা হয়েছে',
      confirmedDesc:
        'আমাদের শোরুম প্রতিনিধি শীঘ্রই আপনার নম্বরে যোগাযোগ করবেন। তাৎক্ষণিক যোগাযোগের জন্য হোয়াটসঅ্যাপ বা ফেসবুকে মেসেজ করতে পারেন।',
      sendAnother: 'আরেকটি অনুরোধ পাঠান',
      callDirectly: 'সরাসরি কল করুন',
    },
    footer: {
      tagline: 'ঢাকায় ভেরিফায়েড জাপানি রিকন্ডিশন্ড ও লাক্সারি গাড়ির বিশ্বস্ত শোরুম।',
      rights: 'ক্লাসিক অটোস বিডি। সর্বস্বত্ব সংরক্ষিত।',
    },
  },
};

export function formatBdt(amount: number): string {
  // Indian / Bangladeshi numbering format: e.g. 98,50,000
  const str = Math.round(amount).toString();
  if (str.length <= 3) return `৳ ${str}`;
  const lastThree = str.slice(-3);
  const rest = str.slice(0, -3);
  const formattedRest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `৳ ${formattedRest},${lastThree}`;
}

export function formatBdtLakh(amount: number, lang: Language): string {
  const lakhs = amount / 100000;
  if (lakhs >= 100) {
    const crore = lakhs / 100;
    return lang === 'bn'
      ? `৳ ${crore.toFixed(2)} কোটি`
      : `BDT ${crore.toFixed(2)} Cr`;
  }
  return lang === 'bn'
    ? `৳ ${lakhs.toFixed(2)} লক্ষ`
    : `BDT ${lakhs.toFixed(2)} Lakh`;
}
