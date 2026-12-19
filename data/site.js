export const phone = "095468 79098";
export const phoneLink = "tel:+919546879098";
export const email = "info@manviconstruction.com";
export const address = "Old Area Office Barora, Dhanbad, Jharkhand (India) - 828306";
export const menu = [
  ["होम", "Home", "home"], ["हमारे बारे में", "About Us", "about"],
  ["हमारी सेवाएं", "Our Services", "services"], ["हमारे प्रोजेक्ट्स", "Our Projects", "projects"],
  ["क्यों चुनें हमें", "Why Choose Us", "why-us"], ["संपर्क करें", "Contact Us", "contact"],
];
const photo = (id, w=900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
export const heroSlides = [
  {
    image: "/images/hero/jharkhand-collage.jpg",
    alt: "Jharkhand collage featuring Dhanbad coal mine, giant haul dump truck, conveyor belt tower, Bokaro Thermal plant, Maithon Dam, and Adivasi mandar drummers",
    tagHi: "धनबाद कोयलांचल • बोकारो थर्मल • मैथन डैम • आदिवासी संस्कृति",
    tagEn: "Dhanbad Mines • Bokaro Thermal • Maithon Dam • Jharkhand Heritage",
  },
  {
    image: "/images/hero/jharkhand-industrial.jpg",
    alt: "Giant mining excavator and haul truck, steel conveyor belt towers, thermal chimneys, and modern residential home in Jharkhand",
    tagHi: "औद्योगिक शक्ति और आधुनिक निर्माण • आपका सपना, हमारी ज़िम्मेदारी",
    tagEn: "Industrial Strength & Modern Homes Across Jharkhand",
  },
  {
    image: "/images/hero/jharkhand-landmarks.jpg",
    alt: "Parasnath Hill, Dhanbad coal mine, Bokaro Thermal cooling towers, Maithon Dam, and Hundru Falls in Jharkhand",
    tagHi: "पारसनाथ पहाड़ • कोयला खदान • मैथन डैम • हुंडरू जलप्रपात",
    tagEn: "Parasnath • Coalfields • Bokaro • Maithon • Hundru Falls",
  },
];
export const features = [
  ["◈", "उच्च गुणवत्ता", "High Quality Construction"], ["♙", "अनुभवी टीम", "Experienced Team"],
  ["◷", "समय पर पूर्णता", "On-Time Completion"], ["⚒", "सुरक्षित निर्माण", "Safe & Secure Construction"], ["⟷", "पूर्ण पारदर्शिता", "Complete Transparency"],
];
export const places = [
  ["पारसनाथ पहाड़", "Parasnath Hill", photo("photo-1519681393784-d120267933ba",500)],
  ["धनबाद कोयलांचल", "Dhanbad Coalfield", "/images/jharkhand/dhanbad-coalfield.jpg"],
  ["बोकारो थर्मल एवं मैथन डैम", "Bokaro Thermal & Maithon Dam", "/images/jharkhand/bokaro-maithon.jpg"],
  ["हुंडरू जलप्रपात, रांची", "Hundru Falls, Ranchi", photo("photo-1432405972618-c60b0225b8f9",500)],
  ["झारखंड आदिवासी संस्कृति", "Jharkhand Adivasi Heritage", "/images/jharkhand/adivasi-culture.jpg"],
];
export const serviceDetails = [
  {
    slug: "residential-construction",
    icon: "⌂",
    hi: "घर निर्माण",
    en: "Residential Construction",
    img: "/images/services/residential.jpg",
    heroImg: "/images/services/residential.jpg",
    taglineHi: "मजबूत नींव से सपनों के घर तक — वास्तु और आधुनिक डिज़ाइन के साथ",
    taglineEn: "From strong foundations to dream homes — crafted with Vastu & modern design",
    summaryHi: "Manvi Construction झारखंड में स्वतंत्र मकान, डुप्लेक्स, बंगला और अपार्टमेंट का संपूर्ण निर्माण करता है। हम 2D/3D नक्शा, नगर निगम/पंचायत प्लान अप्रूवल से लेकर चाबी सौंपने (Turnkey) तक पूरी गुणवत्ता सुनिश्चित करते हैं।",
    summaryEn: "Manvi Construction delivers end-to-end residential building across Dhanbad, Bokaro, Ranchi, and Jharkhand—from 2D/3D architectural plans and municipal approvals to turnkey handover.",
    highlights: [
      ["2D व 3D हाउस प्लान एवं एलिवेशन", "2D/3D Floor Plans & Front Elevation"],
      ["भूकंप-रोधी आरसीसी स्ट्रक्चर", "Earthquake-Resistant RCC Structure"],
      ["नगर निगम / पंचायत नक्शा पास सहायता", "Municipality & Panchayat Plan Approval"],
      ["मटेरियल एवं टर्नकी निर्माण पैकेज", "With-Material & Turnkey Construction"],
    ],
    gallery: [
      { img: "/images/services/residential.jpg", captionHi: "आधुनिक डुप्लेक्स घर", captionEn: "Modern Duplex Elevation" },
      { img: "/images/services/sample-elevation.jpg", captionHi: "3D एक्सटीरियर डिज़ाइन", captionEn: "3D Exterior Concept" },
      { img: "/images/services/sample-site.jpg", captionHi: "गुणवत्तापूर्ण साइट निर्माण", captionEn: "Quality Site Execution" },
    ],
  },
  {
    slug: "commercial-construction",
    icon: "▤",
    hi: "वाणिज्यिक निर्माण",
    en: "Commercial Construction",
    img: "/images/services/commercial.jpg",
    heroImg: "/images/services/commercial.jpg",
    taglineHi: "शोरूम, ऑफिस कॉम्प्लेक्स, होटल और व्यावसायिक इमारतों का भरोसेमंद निर्माण",
    taglineEn: "Reliable construction for showrooms, office complexes, retail plazas & commercial hubs",
    summaryHi: "हम व्यापारिक ज़रूरतों के अनुसार आकर्षक फ्रंट एलिवेशन, पर्याप्त पार्किंग, सुरक्षित इलेक्ट्रिकल/फायर लेआउट और तेज़ डिलीवरी के साथ वाणिज्यिक भवन बनाते हैं।",
    summaryEn: "We engineer commercial spaces designed for footfall, durability, and brand presence—combining modern glass-and-concrete facades with practical floor layouts and timely handover.",
    highlights: [
      ["शॉपिंग कॉम्प्लेक्स व शोरूम डिज़ाइन", "Retail Showrooms & Commercial Plazas"],
      ["ऑफिस बिल्डिंग व क्लिनिक स्पेस", "Corporate Offices, Clinics & Coaching Hubs"],
      ["ग्लास फसाड व आधुनिक एलिवेशन", "ACP, Glass Facade & Modern Exteriors"],
      ["समयबद्ध प्रोजेक्ट डिलीवरी", "Strict Milestone & Timeline Management"],
    ],
    gallery: [
      { img: "/images/services/commercial.jpg", captionHi: "कमर्शियल कॉम्प्लेक्स", captionEn: "Modern Commercial Complex" },
      { img: "/images/services/sample-elevation.jpg", captionHi: "कॉर्नर प्लॉट एलिवेशन", captionEn: "Contemporary Facade View" },
      { img: "/images/services/sample-site.jpg", captionHi: "स्ट्रक्चरल फ्रेमवर्क", captionEn: "RCC Structural Execution" },
    ],
  },
  {
    slug: "industrial-construction",
    icon: "⚙",
    hi: "औद्योगिक निर्माण",
    en: "Industrial Construction",
    img: "/images/services/industrial.jpg",
    heroImg: "/images/services/industrial.jpg",
    taglineHi: "झारखंड के औद्योगिक व कोयलांचल क्षेत्र के लिए हेवी-ड्यूटी निर्माण समाधान",
    taglineEn: "Heavy-duty warehouses, factory sheds & industrial civil works across Jharkhand",
    summaryHi: "धनबाद, बोकारो और जमशेदपुर जैसे औद्योगिक क्षेत्रों के लिए हम पीईबी (PEB) वेयरहाउस, फैक्ट्री शेड, हेवी मशीनरी फाउंडेशन और इंडस्ट्रियल फ्लोरिंग का सुरक्षित निर्माण करते हैं।",
    summaryEn: "Built for Jharkhand's industrial belt, we construct PEB steel sheds, logistics warehouses, heavy equipment foundations, boundary walls, and high-load industrial flooring.",
    highlights: [
      ["वेयरहाउस व PEB स्टील शेड", "Warehouses & Pre-Engineered Steel Sheds"],
      ["हेवी-लोड इंडस्ट्रियल फ्लोरिंग", "Trimix & Heavy-Duty Industrial Flooring"],
      ["मशीनरी फाउंडेशन एवं सिविल वर्क", "Plant Foundations & Industrial Civil Works"],
      ["सुरक्षा मानकों का पूर्ण पालन", "Strict Site Safety & Load Compliance"],
    ],
    gallery: [
      { img: "/images/services/industrial.jpg", captionHi: "इंडस्ट्रियल वेयरहाउस", captionEn: "Industrial Shed & Logistics Bay" },
      { img: "/images/services/sample-site.jpg", captionHi: "सिविल व कॉलम निर्माण", captionEn: "Heavy Civil Structure Work" },
      { img: "/images/jharkhand/dhanbad-coalfield.jpg", captionHi: "झारखंड औद्योगिक क्षेत्र", captionEn: "Jharkhand Coalfield & Industrial Belt" },
    ],
  },
  {
    slug: "interior-design",
    icon: "⌘",
    hi: "इंटीरियर डिज़ाइन",
    en: "Interior Design",
    img: "/images/services/interior-design-pic/interior4.jpg",
    heroImg: "/images/services/interior.jpg",
    taglineHi: "आपके घर और ऑफिस को सुंदर, आरामदायक और प्रीमियम रूप देने की कला",
    taglineEn: "Bespoke interiors combining elegance, space optimization & warm craftsmanship",
    summaryHi: "मॉड्यूलर किचन, फॉल्स सीलिंग, कस्टम वॉर्डरोब, लिविंग रूम वुडवर्क और 3D विज़ुअलाइज़ेशन के साथ हम हर कमरे को आपकी पसंद के अनुसार सजाते हैं।",
    summaryEn: "From 3D interior visualization to final lighting and woodwork, we craft modular kitchens, false ceilings, living rooms, wardrobes, and office interiors tailored to your budget.",
    highlights: [
      ["3D इंटीरियर विज़ुअलाइज़ेशन व वॉकथ्रू", "3D Interior Design & Walkthroughs"],
      ["मॉड्यूलर किचन व कस्टम वॉर्डरोब", "Modular Kitchens & Custom Wardrobes"],
      ["फॉल्स सीलिंग व कोव लाइटिंग", "False Ceiling, Cove Lighting & Wall Paneling"],
      ["प्रीमियम फिनिश और टिकाऊ मटेरियल", "Durable Hardware & Premium Finishes"],
    ],
    gallerySubEn: "Completed Interior Project Gallery — Manvi Construction",
    gallery: [
      { img: "/images/services/interior-design-pic/interior4.jpg", captionHi: "लिविंग हॉल व वुडन पार्टिशन", captionEn: "Living Hall, Wooden Ceiling & Partition" },
      { img: "/images/services/interior-design-pic/interior5.jpg", captionHi: "सीलिंग कोव लाइटिंग व डाइनिंग डिवाइडर", captionEn: "False Ceiling Lighting & Dining Divider" },
      { img: "/images/services/interior-design-pic/interior6.jpg", captionHi: "मॉड्यूलर किचन डिज़ाइन", captionEn: "Modern Modular Kitchen & Cabinets" },
      { img: "/images/services/interior-design-pic/interior7.jpg", captionHi: "बैक-लिट फ़ीचर वॉल व स्टेयरकेस", captionEn: "Backlit Feature Wall & Staircase View" },
      { img: "/images/services/interior-design-pic/interior2.jpg", captionHi: "वुडन स्लैट सीलिंग व पेंडेंट लाइट्स", captionEn: "Wooden Slat Ceiling & Staircase Railing" },
      { img: "/images/services/interior-design-pic/interior1.jpg", captionHi: "बेडरूम वॉर्डरोब व बाथ एंट्री", captionEn: "Bedroom Wardrobe & Bath Finish" },
      { img: "/images/services/interior-design-pic/interior3.jpg", captionHi: "मिरर वॉर्डरोब व मार्बल फ्लोरिंग", captionEn: "Wardrobe with Mirror & Tile Flooring" },
    ],
  },
  {
    slug: "exterior-design",
    icon: "❖",
    hi: "एक्सटीरियर डिज़ाइन",
    en: "Exterior Design",
    img: "/images/services/exterior-design-pic/exterior-pic4.jpg",
    heroImg: "/images/services/sample-elevation.jpg",
    taglineHi: "आकर्षक फ्रंट एलिवेशन, बाहरी फ़िनिशिंग और मज़बूत निर्माण की वास्तविक झलक",
    taglineEn: "Modern front elevations, exterior cladding, gates & ongoing site craftsmanship",
    summaryHi: "हम आधुनिक 2D/3D फ्रंट एलिवेशन, टेक्सचर पेंट, वुडन व स्टोन क्लैडिंग, बालकनी रेलिंग और आकर्षक मेन गेट डिज़ाइन के साथ मकान के बाहरी हिस्से को प्रीमियम पहचान देते हैं।",
    summaryEn: "From contemporary 3D front elevations and exterior cladding to balcony railings and designer gates, we build striking exteriors—documented from ongoing site work to final handover.",
    highlights: [
      ["आधुनिक 3D फ्रंट एलिवेशन डिज़ाइन", "Contemporary 3D Front Elevation Designs"],
      ["वुडन पैनल, स्टोन व टेक्सचर क्लैडिंग", "Wooden Louvers, Stone & Texture Cladding"],
      ["लेज़र-कट मेन गेट व बालकनी रेलिंग", "CNC Laser-Cut Gates & Steel/Glass Railings"],
      ["मज़बूत प्लास्टर, वॉटरप्रूफिंग व बाहरी पेंट", "Weatherproof Plaster, Priming & Exterior Paint"],
    ],
    gallerySubEn: "Completed Exterior Designs — Manvi Construction",
    designToWork: {
      titleEn: "From 3D Design to Real Construction",
      titleHi: "3D डिज़ाइन से वास्तविक निर्माण तक",
      subtitleEn: "Exact on-site execution matching our 3D architectural elevation",
      pairs: [
        {
          design: {
            img: "/images/services/exterior-design-pic/design-thenwork/Exteriordesign1.jpg",
            badge: "3D DESIGN • PROJECT 1",
            titleEn: "3D Exterior Elevation Design",
            titleHi: "3D एक्सटीरियर एलिवेशन डिज़ाइन",
          },
          work: {
            img: "/images/services/exterior-design-pic/design-thenwork/work-exteriordesign1.jpg",
            badge: "WORK IN PROGRESS",
            titleEn: "Actual On-Site Construction",
            titleHi: "साइट पर चल रहा वास्तविक निर्माण",
          },
        },
        {
          design: {
            img: "/images/services/exterior-design-pic/design-thenwork/exterior-design2.jpg",
            badge: "3D DESIGN • PROJECT 2",
            titleEn: "3D Modern Duplex Concept",
            titleHi: "3D मॉडर्न डुप्लेक्स डिज़ाइन",
          },
          work: {
            img: "/images/services/exterior-design-pic/design-thenwork/exterior-design2-works.jpg",
            badge: "WORK IN PROGRESS",
            titleEn: "On-Site Structure & Plaster Work",
            titleHi: "साइट पर स्ट्रक्चर व प्लास्टर कार्य",
          },
        },
      ],
    },
    gallery: [
      { img: "/images/services/exterior-design-pic/exterior-pic4.jpg", captionHi: "मॉडर्न डुप्लेक्स फ्रंट एलिवेशन", captionEn: "Modern Duplex Elevation & CNC Gate" },
      { img: "/images/services/exterior-design-pic/exterior-pic1.jpg", captionHi: "सिंगल-स्टोरी एक्सटीरियर व गेट डिज़ाइन", captionEn: "Single-Story Facade & Front Gate" },
      { img: "/images/services/exterior-design-pic/exterior-pic3.jpg", captionHi: "मल्टी-स्टोरी बिल्डिंग एक्सटीरियर", captionEn: "Multi-Story Completed Exterior" },
    ],
    ongoingSection: {
      titleHi: "निर्माणाधीन कार्य प्रगति",
      titleEn: "Ongoing Construction Progress",
      items: [
        { img: "/images/services/exterior-design-pic/exterior-pic2.jpg", captionHi: "एलिवेशन व प्लास्टर निर्माण प्रगति", captionEn: "Ongoing Elevation & Exterior Finishing", contain: true },
        { img: "/images/services/exterior-design-pic/exterior-pic5.jpg", captionHi: "निर्माणाधीन डुप्लेक्स स्ट्रक्चर व प्लास्टर", captionEn: "Ongoing Duplex Structure & Plastering" },
        { img: "/images/services/exterior-design-pic/exterior-pic6.jpg", captionHi: "ब्रिकवर्क, स्लैब व स्कैफ़ोल्डिंग कार्य", captionEn: "Brickwork, Slab & Scaffolding in Progress" },
      ],
    },
  },
  {
    slug: "floor-design",
    icon: "⊞",
    hi: "फ़्लोर डिज़ाइन एवं नक्शा",
    en: "Floor Design",
    img: "/images/services/floor-design-pic/floor-design5.jpg",
    heroImg: "/images/banners/floor-design-banner.jpg",
    containVisual: true,
    taglineHi: "वास्तु, कॉलम लेआउट और सटीक नाप के साथ 2D आर्किटेक्चरल फ़्लोर प्लान",
    taglineEn: "Vastu-compliant 2D floor plans, measured room layouts & structural column drawings",
    summaryEn: "Manvi Construction creates accurate 2D architectural floor plans, column & centerline layouts, parking-integrated ground plans, and municipal approval drawings tailored to your exact plot dimensions.",
    summaryHi: "Manvi Construction आपके प्लॉट के सटीक नाप और वास्तु के अनुसार 2D फ़्लोर प्लान, कॉलम लेआउट, पार्किंग डिज़ाइन और नगर निगम पास कराने योग्य नक्शे तैयार करता है।",
    highlights: [
      ["2D मेज़र्ड फ़्लोर प्लान व कमरों की सेटिंग", "2D Measured Floor Plans & Space Planning"],
      ["कॉलम लेआउट व स्ट्रक्चरल ग्रिड ड्रॉइंग", "Structural Column & Centerline Grid Layouts"],
      ["वास्तु के अनुसार किचन, पूजा व बेडरूम प्लान", "Vastu-Aligned Room, Kitchen & Puja Layouts"],
      ["नगर निगम व पंचायत नक्शा अप्रूवल ड्रॉइंग", "Submission Drawings for Plan Approval"],
    ],
    gallerySubEn: "Architectural Floor Plans & Column Layouts — Manvi Construction",
    gallery: [
      { img: "/images/services/floor-design-pic/floor-design1.jpg", captionEn: "Ground Floor with Column Layout (33' × 56')", captionHi: "ग्राउंड फ़्लोर व कॉलम लेआउट", contain: true },
      { img: "/images/services/floor-design-pic/floor-design2.jpg", captionEn: "First Floor with Column Layout (33' × 52'-9\")", captionHi: "फ़र्स्ट फ़्लोर व कॉलम लेआउट", contain: true },
      { img: "/images/services/floor-design-pic/floor-design3.jpg", captionEn: "Ground Floor Measured Layout (33' × 56')", captionHi: "ग्राउंड फ़्लोर मेज़र्ड नक्शा", contain: true },
      { img: "/images/services/floor-design-pic/floor-design4.jpg", captionEn: "First Floor Measured Layout (33' × 40'-11\")", captionHi: "फ़र्स्ट फ़्लोर मेज़र्ड नक्शा", contain: true },
      { img: "/images/services/floor-design-pic/floor-design5.jpg", captionEn: "3BHK Ground Floor & Column Grid (29' × 48')", captionHi: "3BHK ग्राउंड फ़्लोर व कॉलम ग्रिड", contain: true },
      { img: "/images/services/floor-design-pic/floor-design7.jpg", captionEn: "First Floor Plan with Balconies (28'-9\" × 46')", captionHi: "कवर्ड बालकनी सहित फ़र्स्ट फ़्लोर प्लान", contain: true },
      { img: "/images/services/floor-design-pic/floor-design8.jpg", captionEn: "Ground Floor 3BHK + Open Kitchen (28'-9\" × 46')", captionHi: "ओपन किचन व पूजा कक्ष सहित 3BHK प्लान", contain: true },
    ],
  },
  {
    slug: "renovation-remodeling",
    icon: "⚒",
    hi: "नवीनीकरण एवं मरम्मत",
    en: "Renovation & Remodeling",
    img: "/images/services/renovation.jpg",
    heroImg: "/images/services/renovation.jpg",
    taglineHi: "पुराने मकान और ऑफिस को नया आधुनिक स्वरूप, मजबूती और बेहतर स्पेस दें",
    taglineEn: "Upgrade existing homes & offices with modern layouts, waterproofing & fresh finishes",
    summaryHi: "मकान में अतिरिक्त फ्लोर जोड़ना, फ्रंट एलिवेशन बदलना, वॉटरप्रूफिंग, टाइल्स/मार्बल रिप्लेसमेंट और किचन-बाथरूम रीमॉडलिंग का पूरा समाधान।",
    summaryEn: "Whether adding a new floor, modernizing an old facade, fixing dampness/waterproofing, or remodeling kitchens and bathrooms, we transform existing structures safely.",
    highlights: [
      ["फ्रंट एलिवेशन व फ्लोर एक्सटेंशन", "Facade Upgrade & Extra Floor Extension"],
      ["सीपेज व वॉटरप्रूफिंग समाधान", "Structural Repair & Waterproofing"],
      ["किचन, बाथरूम व फ्लोरिंग अपग्रेड", "Kitchen, Bath & Tile/Marble Remodeling"],
      ["पेंटिंग, प्लंबिंग व इलेक्ट्रिकल रिन्यूअल", "Complete Electrical, Plumbing & Repainting"],
    ],
    gallery: [
      { img: "/images/services/renovation.jpg", captionHi: "किचन व लिविंग रीमॉडलिंग", captionEn: "Kitchen & Living Remodeling" },
      { img: "/images/services/interior.jpg", captionHi: "आधुनिक इंटीरियर मेकओवर", captionEn: "Modern Interior Makeover" },
      { img: "/images/services/sample-elevation.jpg", captionHi: "एक्सटीरियर रिनोवेशन लुक", captionEn: "Upgraded Exterior Look" },
    ],
  },
];
export const services = serviceDetails.map((s) => [s.icon, s.hi, s.en, s.img, s.slug]);
export const projects = [
  ["रांची", "Ranchi", photo("photo-1600607687939-ce8a6c25118c",900)],
  ["जमशेदपुर", "Jamshedpur", photo("photo-1600607687920-4e2a09cf159d",900)],
  ["धनबाद", "Dhanbad", photo("photo-1600566753086-00f18fb6b3ea",900)],
  ["बोकारो", "Bokaro", photo("photo-1600585154340-be6161a56a0c",900)],
  ["देवघर", "Deoghar", photo("photo-1600607687920-4e2a09cf159d",900)],
];
export const reasons = ["अनुभवी और कुशल टीम|Experienced & Skilled Team", "गुणवत्ता से कोई समझौता नहीं|No Compromise on Quality", "समय पर कार्य पूर्णता|On-Time Project Delivery", "पारदर्शिता और ईमानदारी|Transparency & Integrity", "ग्राहक संतुष्टि हमारी प्राथमिकता|Customer Satisfaction is Our Priority"];
