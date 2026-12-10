import { IMAGES } from './images';
import type {
  BillingCycle,
  BusinessListing,
  InstagramReel,
  LocalizedText,
  SubscriptionPlan,
} from '../types/content';

export const DEMO_BUSINESSES: BusinessListing[] = [
  // =========================================================================
  // STAYS: HOTELS, RESORTS & HOMESTAYS (STRICTLY DEMO / SAMPLE PREVIEWS)
  // =========================================================================
  {
    id: 'DEMO-STAY-001',
    slug: 'demo-sahyadri-courtyard-homestay-igatpuri',
    isDemo: true,
    domain: 'stay',
    subCategory: 'homestay',
    name: {
      mr: 'सह्याद्री कोर्टयार्ड होमस्टे (नमुना नोंद)',
      hi: 'सह्याद्रि कोर्टयार्ड होमस्टे (नमूना प्रविष्टि)',
      en: 'Sahyadri Courtyard Homestay (Demo Listing)',
    },
    category: 'homestays',
    region: 'north-maharashtra',
    district: 'nashik',
    location: {
      mr: 'इगतपुरी परिसर, जि. नाशिक',
      hi: 'इगतपुरी क्षेत्र, जिला नाशिक',
      en: 'Igatpuri Area, Nashik District',
    },
    planTier: 'premium',
    coverImage: IMAGES.myanmarGate,
    galleryImages: [
      {
        src: IMAGES.myanmarGate,
        caption: { mr: 'इगतपुरी परिसरातील निसर्गरम्य परिसर (नमुना दृश्य)', hi: 'इगतपुरी क्षेत्र की प्राकृतिक झलक (नमूना)', en: 'Surrounding misty hills of Igatpuri (Sample context)' },
      },
      {
        src: IMAGES.sahyadriWaterfall,
        caption: { mr: 'पावसाळ्यातील जवळील सह्याद्री परिसर (नमुना)', hi: 'मानसून में आसपास की सह्याद्रि वादियाँ (नमूना)', en: 'Monsoon valleys nearby in the Igatpuri belt (Sample)' },
      },
    ],
    shortSummary: {
      mr: 'पावसाळी इगतपुरी व सह्याद्री परिसरातील स्वतंत्र होमस्टे प्रोफाइल कशी दिसेल याचे प्रात्यक्षिक.',
      hi: 'इगतपुरी व सह्याद्रि क्षेत्र में स्वतंत्र होमस्टे प्रोफाइल की प्रस्तुति का नमूना।',
      en: 'Sample profile illustrating how an independent monsoon-hill homestay will present rooms, meals, and direct enquiries.',
    },
    description: {
      mr: 'ही केवळ नमुना होमस्टे प्रोफाइल आहे. प्रत्यक्ष सदस्यत्व नोंदणीनंतर स्वतंत्र मालक त्यांच्या स्वतःच्या खोल्यांचे फोटो, घरगुती भोजनाची माहिती आणि थेट संपर्क येथे प्रकाशित करतील.',
      hi: 'यह केवल एक नमूना होमस्टे प्रोफाइल है। वास्तविक सदस्यता के बाद स्वामी स्वयं विवरण और संपर्क साझा करेंगे।',
      en: 'Demonstration stay profile only. When directory onboarding opens, independent homestay owners will publish verified room photos, meal options, and direct phone/WhatsApp links.',
    },
    services: [
      { mr: 'कुटुंबासाठी शांत खोल्या (नमुना)', hi: 'परिवार के लिए शांत कमरे (नमूना)', en: 'Family-friendly quiet rooms (Sample)' },
      { mr: 'स्थानिक महाराष्ट्रीयन घरगुती जेवण (नमुना)', hi: 'स्थानीय महाराष्ट्रीयन भोजन (नमूना)', en: 'Home-style regional meals on prior request (Sample)' },
      { mr: 'खाजगी वाहन पार्किंग (नमुना)', hi: 'निजी वाहन पार्किंग (नमूना)', en: 'Private vehicle parking (Sample)' },
    ],
    highlights: [
      { mr: 'इगतपुरी स्टेशनजवळ (नमुना अंतर)', hi: 'इगतपुरी स्टेशन के निकट (नमूना)', en: 'Near Igatpuri corridor (Sample)' },
      { mr: '०% बुकिंग कमिशन', hi: '०% बुकिंग कमीशन', en: '0% platform booking commission' },
    ],
    checkInOut: {
      mr: 'चेक-इन: दुपारी १२:०० · चेक-आउट: सकाळी ११:०० (नमुना वेळ)',
      hi: 'चेक-इन: दोपहर १२:०० · चेक-आउट: सुबह ११:०० (नमूना)',
      en: 'Check-in: 12:00 PM · Check-out: 11:00 AM (Sample timing)',
    },
    propertyAmenities: [
      { mr: 'मोफत खाजगी पार्किंग', hi: 'निःशुल्क पार्किंग', en: 'Free private parking' },
      { mr: 'गरम पाणी व पॉवर बॅकअप', hi: 'गर्म पानी व पावर बैकअप', en: 'Hot water & power backup' },
      { mr: 'मोकळे अंगण व डोंगर दृश्य', hi: 'खुला आँगन व पर्वत दृश्य', en: 'Open courtyard & hill view' },
      { mr: 'घरगुती शाकाहारी भोजन (आगाऊ विनंतीवर)', hi: 'घरेलू शाकाहारी भोजन', en: 'Home-cooked veg meals on request' },
    ],
    roomTypes: [
      {
        id: 'room-courtyard-deluxe',
        image: IMAGES.roomDeluxeCourtyard,
        name: { mr: 'कोर्टयार्ड डिलक्स खोली (नमुना)', hi: 'कोर्टयार्ड डीलक्स रूम (नमूना)', en: 'Courtyard Deluxe Room (Sample)' },
        bedType: { mr: '१ किंग साईझ बेड', hi: '१ किंग साइज़ बेड', en: '1 King Size Bed' },
        maxGuests: { mr: '२ प्रौढ + १ लहान मूल', hi: '२ वयस्क + १ बच्चा', en: '2 Adults + 1 Child' },
        acType: { mr: 'एसी / नॉन-एसी पर्याय', hi: 'एसी / नॉन-एसी विकल्प', en: 'AC / Non-AC Option' },
        viewOrSize: { mr: 'बाग व सह्याद्री डोंगर दृश्य · २६० चौ.फूट', hi: 'गार्डन व पहाड़ दृश्य · २६० वर्ग फुट', en: 'Garden & Hill View · 260 sq.ft' },
        mealPlan: { mr: 'नाश्ता पर्याय उपलब्ध (नमुना)', hi: 'नाश्ता विकल्प उपलब्ध (नमूना)', en: 'Breakfast option available (Sample)' },
        amenities: [
          { mr: 'संलग्न स्वच्छतागृह', hi: 'अटैच्ड बाथरूम', en: 'Attached bathroom' },
          { mr: 'वाय-फाय व बाल्कनी', hi: 'वाई-फाई व बालकनी', en: 'Wi-Fi & sit-out balcony' },
        ],
        sampleRateNote: { mr: 'नमुना दर: थेट मालकाकडून निश्चित', hi: 'नमूना: सीधे स्वामी से पुष्टि', en: 'Sample tier — confirm live tariff directly' },
      },
      {
        id: 'room-family-veranda',
        image: IMAGES.roomFamilySuite,
        name: { mr: 'फॅमिली व्हरांडा सूट (नमुना)', hi: 'फैमिली बरामदा सुइट (नमूना)', en: 'Family Veranda Suite (Sample)' },
        bedType: { mr: '२ डबल बेड', hi: '२ डबल बेड', en: '2 Double Beds' },
        maxGuests: { mr: '४ ते ५ पाहुणे', hi: '४ से ५ अतिथि', en: '4 to 5 Guests' },
        acType: { mr: 'पूर्ण एसी (AC)', hi: 'पूर्ण एसी (AC)', en: 'Air Conditioned (AC)' },
        viewOrSize: { mr: 'खाजगी व्हरांडा · ४२० चौ.फूट', hi: 'निजी बरामदा · ४२० वर्ग फुट', en: 'Private Veranda · 420 sq.ft' },
        mealPlan: { mr: 'सकाळचा नाश्ता व पारंपरिक थाळी पर्याय', hi: 'नाश्ता व पारंपरिक थाली विकल्प', en: 'Breakfast & regional thali option' },
        amenities: [
          { mr: 'कुटुंबासाठी प्रशस्त बैठक', hi: 'परिवार हेतु बैठक क्षेत्र', en: 'Family seating area' },
          { mr: '२४ तास गरम पाणी', hi: '२४ घंटे गर्म पानी', en: '24-hour hot water' },
        ],
        sampleRateNote: { mr: 'नमुना दर: हंगामानुसार बदल', hi: 'नमूना: मौसम के अनुसार दरें', en: 'Sample tier — seasonal owner tariff' },
      },
    ],
    policiesNote: {
      mr: 'ओळखपत्र (आधार/पॅन) चेक-इन वेळी आवश्यक. प्रत्यक्ष नियम व रद्द करण्याच्या अटी मालकाशी थेट निश्चित कराव्यात.',
      hi: 'चेक-इन के समय वैध पहचान पत्र आवश्यक। वास्तविक नियम सीधे मेजबान से पुष्टि करें।',
      en: 'Valid government ID required at check-in. Confirm actual house rules and cancellation terms directly with the independent host.',
    },
    contactDisplay: {
      phonePlaceholder: '+91 98220 10001 (Demo)',
      whatsappNumber: '919822010001',
      ownerEmail: 'sahyadri.courtyard.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '@sample_sahyadri_stay',
    },
    sampleTariffNote: {
      mr: 'नमुना नोंद — प्रत्यक्ष दर व उपलब्धता मालकाशी थेट बोलून निश्चित केली जाईल.',
      hi: 'नमूना प्रविष्टि — वास्तविक दरें सीधे स्वामी से पूछी जाएंगी।',
      en: 'Demo listing — actual tariffs and check-in rules are confirmed directly with the independent owner.',
    },
  },
  {
    id: 'DEMO-STAY-002',
    slug: 'demo-godavari-heritage-retreat-nashik',
    isDemo: true,
    domain: 'stay',
    subCategory: 'heritage-hotel',
    name: {
      mr: 'गोदावरी हेरिटेज हॉटेल, नाशिक (नमुना नोंद)',
      hi: 'गोदावरी हेरिटेज होटल, नाशिक (नमूना प्रविष्टि)',
      en: 'Godavari Heritage Hotel, Nashik (Demo Listing)',
    },
    category: 'hotels-resorts',
    region: 'north-maharashtra',
    district: 'nashik',
    location: {
      mr: 'पंचवटी – मध्य नाशिक परिसर, महाराष्ट्र',
      hi: 'पंचवटी – मध्य नाशिक क्षेत्र, महाराष्ट्र',
      en: 'Panchavati – Central Nashik Area, Maharashtra',
    },
    planTier: 'standard',
    coverImage: IMAGES.panchavatiGhats,
    galleryImages: [
      {
        src: IMAGES.panchavatiGhats,
        caption: { mr: 'पंचवटी गोदावरी घाट परिसर (नमुना संदर्भ)', hi: 'पंचवटी गोदावरी घाट क्षेत्र (नमूना संदर्भ)', en: 'Panchavati riverfront neighborhood context (Sample)' },
      },
      {
        src: IMAGES.pandavleniCaves,
        caption: { mr: 'नाशिक शहर व पांडवलेणी परिसर (नमुना)', hi: 'नाशिक शहर व पांडवलेणी क्षेत्र (नमूना)', en: 'Easy city access toward Pandavleni & Trimbak Road (Sample)' },
      },
    ],
    shortSummary: {
      mr: 'पंचवटी, त्र्यंबकेश्वर व सिन्नर भेटीसाठी येणाऱ्या कुटुंबांकरिता शहर हॉटेल प्रोफाइलचा नमुना.',
      hi: 'पंचवटी और त्र्यंबकेश्वर यात्रियों के लिए शहर के होटल प्रोफाइल का नमूना।',
      en: 'Sample city-hotel profile tailored for families visiting Panchavati, Trimbakeshwar, and Sinnar.',
    },
    description: {
      mr: 'ही नमुना हॉटेल नोंद आहे. भविष्यातील निर्देशिकेत स्वतंत्र हॉटेल्स त्यांच्या खोल्यांचे प्रकार, चेक-इन वेळा आणि थेट चौकशी सुविधा येथे देतील.',
      hi: 'यह एक नमूना होटल सूची है। भविष्य में पंजीकृत होटल अपनी वास्तविक सुविधाएँ स्वयं साझा करेंगे।',
      en: 'Sample listing illustrating how independent city hotels in Nashik will display facilities, parking, and direct reservation enquiries without commission fees.',
    },
    services: [
      { mr: 'एसी आणि कुटुंब खोल्या (नमुना)', hi: 'एसी और फैमिली कमरे (नमूना)', en: 'AC & family rooms (Sample)' },
      { mr: 'ज्येष्ठ नागरिकांसाठी लिफ्ट व सोयीस्कर प्रवेश (नमुना)', hi: 'वरिष्ठ नागरिकों के लिए सुगम प्रवेश (नमूना)', en: 'Senior-friendly elevator access (Sample)' },
      { mr: 'स्थानिक प्रवास मार्गदर्शक माहिती डेस्क (नमुना)', hi: 'स्थानीय यात्रा सूचना डेस्क (नमूना)', en: 'Local route information desk (Sample)' },
    ],
    highlights: [
      { mr: 'गोदावरी घाटाजवळ (नमुना)', hi: 'गोदावरी घाट के निकट (नमूना)', en: 'Central Nashik heritage access (Sample)' },
      { mr: 'थेट हॉटेलशी संपर्क', hi: 'होटल से सीधा संपर्क', en: 'Direct hotel contact' },
    ],
    checkInOut: {
      mr: 'चेक-इन: दुपारी १२:०० · चेक-आउट: सकाळी ११:०० (नमुना)',
      hi: 'चेक-इन: दोपहर १२:०० · चेक-आउट: सुबह ११:०० (नमूना)',
      en: 'Check-in: 12:00 PM · Check-out: 11:00 AM (Sample)',
    },
    propertyAmenities: [
      { mr: 'लिफ्ट सुविधा', hi: 'लिफ्ट सुविधा', en: 'Elevator access' },
      { mr: 'तळमजला पार्किंग', hi: 'बेसमेंट पार्किंग', en: 'Covered parking' },
      { mr: 'शाकाहारी डायनिंग हॉल', hi: 'शाकाहारी डाइनिंग हॉल', en: 'Pure veg dining hall' },
    ],
    roomTypes: [
      {
        id: 'room-executive-ac',
        image: IMAGES.roomDeluxeCourtyard,
        name: { mr: 'एक्झिक्युटिव्ह एसी रूम (नमुना)', hi: 'एग्जीक्यूटिव एसी रूम (नमूना)', en: 'Executive AC Room (Sample)' },
        bedType: { mr: '१ क्वीन बेड', hi: '१ क्वीन बेड', en: '1 Queen Bed' },
        maxGuests: { mr: '२ प्रौढ', hi: '२ वयस्क', en: '2 Adults' },
        acType: { mr: 'एसी (AC)', hi: 'एसी (AC)', en: 'Air Conditioned' },
        viewOrSize: { mr: 'शहर दृश्य · २४० चौ.फूट', hi: 'शहर दृश्य · २४० वर्ग फुट', en: 'City View · 240 sq.ft' },
        mealPlan: { mr: 'केवळ खोली / नाश्ता पर्याय', hi: 'रूम ओनली / नाश्ता विकल्प', en: 'Room Only / Breakfast Option' },
        amenities: [
          { mr: 'टीव्ही व वाय-फाय', hi: 'टीवी व वाई-फाई', en: 'TV & Wi-Fi' },
          { mr: 'चहा-कॉफी सुविधा', hi: 'चाय-कॉफी किट', en: 'Tea/coffee kettle' },
        ],
        sampleRateNote: { mr: 'नमुना — थेट हॉटेलशी संपर्क साधा', hi: 'नमूना — सीधे होटल से पूछें', en: 'Sample — confirm rates directly' },
      },
      {
        id: 'room-pilgrim-family',
        image: IMAGES.roomFamilySuite,
        name: { mr: 'कुटुंब ट्रिपल बेड रूम (नमुना)', hi: 'फैमिली ट्रिपल बेड रूम (नमूना)', en: 'Family Triple Bed Room (Sample)' },
        bedType: { mr: '१ डबल + १ सिंगल बेड', hi: '१ डबल + १ सिंगल बेड', en: '1 Double + 1 Single Bed' },
        maxGuests: { mr: '३ ते ४ पाहुणे', hi: '३ से ४ अतिथि', en: '3 to 4 Guests' },
        acType: { mr: 'एसी (AC)', hi: 'एसी (AC)', en: 'Air Conditioned' },
        viewOrSize: { mr: '३२० चौ.फूट', hi: '३२० वर्ग फुट', en: '320 sq.ft' },
        mealPlan: { mr: 'नाश्ता समाविष्ट पर्याय', hi: 'नाश्ता विकल्प', en: 'Optional breakfast plan' },
        amenities: [
          { mr: 'ज्येष्ठ नागरिकांसाठी लिफ्टजवळ', hi: 'लिफ्ट के निकट', en: 'Near elevator for seniors' },
          { mr: 'इंटरकॉम व रूम सर्व्हिस', hi: 'इंटरकॉम व रूम सर्विस', en: 'Intercom & room service' },
        ],
        sampleRateNote: { mr: 'नमुना — प्रत्यक्ष दर लागू नाहीत', hi: 'नमूना — लाइव दरें नहीं', en: 'Sample — no live booking tariffs' },
      },
    ],
    contactDisplay: {
      phonePlaceholder: '+91 98220 10002 (Demo)',
      whatsappNumber: '919822010002',
      ownerEmail: 'godavari.heritage.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '@sample_godavari_hotel',
    },
    sampleTariffNote: {
      mr: 'नमुना नोंद — थेट हॉटेल व्यवस्थापनाकडून अद्ययावत दर तपासावेत.',
      hi: 'नमूना — नवीनतम दरों के लिए सीधे होटल प्रबंधन से संपर्क करें।',
      en: 'Demo listing — verify live room rates directly with the independent hotel.',
    },
  },
  {
    id: 'DEMO-STAY-003',
    slug: 'demo-brahmagiri-valley-resort-trimbak',
    isDemo: true,
    domain: 'stay',
    subCategory: 'sahyadri-resort',
    name: {
      mr: 'ब्रह्मगिरी व्हॅली रिसॉर्ट, त्र्यंबक रोड (नमुना नोंद)',
      hi: 'ब्रह्मगिरि वैली रिसॉर्ट, त्र्यंबक रोड (नमूना प्रविष्टि)',
      en: 'Brahmagiri Valley Resort, Trimbak Road (Demo Listing)',
    },
    category: 'hotels-resorts',
    region: 'north-maharashtra',
    district: 'nashik',
    location: {
      mr: 'अंजनेरी – त्र्यंबकेश्वर मार्ग, जि. नाशिक',
      hi: 'अंजनेरी – त्र्यंबकेश्वर मार्ग, जिला नाशिक',
      en: 'Anjaneri – Trimbakeshwar Corridor, Nashik',
    },
    planTier: 'premium',
    coverImage: IMAGES.anjaneriPlateau,
    galleryImages: [
      {
        src: IMAGES.anjaneriPlateau,
        caption: { mr: 'अंजनेरी व सह्याद्री डोंगररांगांचे दृश्य (नमुना)', hi: 'अंजनेरी व सह्याद्रि पहाड़ियों का दृश्य (नमूना)', en: 'Sahyadri valley landscape along Trimbak Road (Sample)' },
      },
      {
        src: IMAGES.trimbakeshwarBrahmagiri,
        caption: { mr: 'त्र्यंबकेश्वर परिसर (नमुना संदर्भ)', hi: 'त्र्यंबकेश्वर क्षेत्र (नमूना संदर्भ)', en: 'Proximity to Trimbakeshwar foothills (Sample)' },
      },
    ],
    shortSummary: {
      mr: 'वीकेंड रिसॉर्ट आणि निसर्ग निवासासाठी स्वतंत्र व्यवसाय प्रोफाइलचा नमुना.',
      hi: 'वीकेंड रिसॉर्ट और नेचर स्टे प्रोफाइल की रूपरेखा का नमूना।',
      en: 'Sample nature-resort listing preview for properties along the scenic Anjaneri–Trimbakeshwar valley.',
    },
    description: {
      mr: 'ही नमुना रिसॉर्ट नोंद आहे. भविष्यातील सदस्यत्व निर्देशिकेत सह्याद्री परिसरातील स्वतंत्र रिसॉर्ट्स येथे त्यांची अधिकृत माहिती देऊ शकतील.',
      hi: 'यह एक नमूना रिसॉर्ट प्रविष्टि है। भविष्य में स्वतंत्र रिसॉर्ट अपनी वास्तविक जानकारी यहाँ सूचीबद्ध करेंगे।',
      en: 'Sample showcase demonstrating how Sahyadri nature resorts will present cottages, gardens, and direct enquiries on Bhatkanti Express.',
    },
    services: [
      { mr: 'निसर्गरम्य कॉटेजेस व मोकळे उद्यान (नमुना)', hi: 'प्रकृति कॉटेज और खुला उद्यान (नमूना)', en: 'Garden-view cottages & open lawns (Sample)' },
      { mr: 'कुटुंब व समूह सहलींसाठी निवास (नमुना)', hi: 'परिवार और समूह आवास (नमूना)', en: 'Family & weekend group stays (Sample)' },
    ],
    highlights: [
      { mr: 'अंजनेरी-त्र्यंबक महामार्ग (नमुना)', hi: 'अंजनेरी-त्र्यंबक रोड (नमूना)', en: 'Trimbak scenic corridor (Sample)' },
      { mr: 'स्वतंत्र रिसॉर्ट मालक', hi: 'स्वतंत्र रिसॉर्ट स्वामी', en: 'Independent resort operator' },
    ],
    checkInOut: {
      mr: 'चेक-इन: दुपारी १:०० · चेक-आउट: सकाळी ११:०० (नमुना)',
      hi: 'चेक-इन: दोपहर १:०० · चेक-आउट: सुबह ११:०० (नमूना)',
      en: 'Check-in: 1:00 PM · Check-out: 11:00 AM (Sample)',
    },
    propertyAmenities: [
      { mr: 'मोकळे हिरवे लॉन व मुलांचे खेळण्याचे क्षेत्र', hi: 'खुला लॉन व बच्चों का क्षेत्र', en: 'Open lawns & kids play area' },
      { mr: 'स्वतंत्र कॉटेज प्रवेश', hi: 'स्वतंत्र कॉटेज प्रवेश', en: 'Private cottage entry' },
      { mr: 'इन-हाउस रेस्टॉरंट', hi: 'इन-हाउस रेस्तरां', en: 'In-house dining restaurant' },
    ],
    roomTypes: [
      {
        id: 'room-valley-cottage',
        image: IMAGES.roomCottageKonkan,
        name: { mr: 'सह्याद्री व्हॅली कॉटेज (नमुना)', hi: 'सह्याद्रि वैली कॉटेज (नमूना)', en: 'Sahyadri Valley Cottage (Sample)' },
        bedType: { mr: '१ किंग बेड + सोफा कम बेड', hi: '१ किंग बेड + सोफा बेड', en: '1 King Bed + Daybed' },
        maxGuests: { mr: '३ पाहुणे', hi: '३ अतिथि', en: 'Up to 3 Guests' },
        acType: { mr: 'पूर्ण एसी (AC)', hi: 'एसी (AC)', en: 'Air Conditioned' },
        viewOrSize: { mr: 'दरी दृश्य बाल्कनी · ३८० चौ.फूट', hi: 'घाटी दृश्य · ३८० वर्ग फुट', en: 'Valley Balcony · 380 sq.ft' },
        mealPlan: { mr: 'नाश्ता व रात्रीचे जेवण पर्याय', hi: 'नाश्ता व डिनर विकल्प', en: 'Breakfast & Dinner plans' },
        amenities: [
          { mr: 'खाजगी सिट-आउट', hi: 'प्राइवेट सिट-आउट', en: 'Private sit-out patio' },
          { mr: 'मिनी फ्रिज व वाय-फाय', hi: 'मिनी फ्रिज व वाई-फाई', en: 'Mini-fridge & Wi-Fi' },
        ],
        sampleRateNote: { mr: 'नमुना रिसॉर्ट वर्गवारी', hi: 'नमूना रिसॉर्ट श्रेणी', en: 'Sample resort room category' },
      },
      {
        id: 'room-group-villa',
        image: IMAGES.roomFamilySuite,
        name: { mr: '२ बीएचके फॅमिली व्हिला (नमुना)', hi: '२ बीएचके फैमिली विला (नमूना)', en: '2 BHK Family Villa (Sample)' },
        bedType: { mr: '२ किंग बेड्स + स्वतंत्र हॉल', hi: '२ किंग बेड + लिविंग हॉल', en: '2 King Beds + Living Hall' },
        maxGuests: { mr: '६ पाहुणे', hi: '६ अतिथि', en: 'Up to 6 Guests' },
        acType: { mr: 'सर्व खोल्या एसी', hi: 'सभी कमरे एसी', en: 'All Rooms AC' },
        viewOrSize: { mr: 'बाग दृश्य · ७५० चौ.फूट', hi: 'गार्डन व्यू · ७५० वर्ग फुट', en: 'Garden View · 750 sq.ft' },
        mealPlan: { mr: 'सर्व जेवण पर्याय उपलब्ध', hi: 'सभी भोजन विकल्प', en: 'Full meal plan option' },
        amenities: [
          { mr: 'खाजगी अंगण व पार्किंग', hi: 'निजी आँगन व पार्किंग', en: 'Private lawn & parking' },
          { mr: 'समूह सहलींसाठी योग्य', hi: 'परिवार समूहों के लिए उपयुक्त', en: 'Ideal for family groups' },
        ],
        sampleRateNote: { mr: 'नमुना — थेट रिसॉर्टशी दर विचारा', hi: 'नमूना — सीधे रिसॉर्ट से पूछें', en: 'Sample — enquire directly with resort' },
      },
    ],
    contactDisplay: {
      phonePlaceholder: '+91 98220 10003 (Demo)',
      whatsappNumber: '919822010003',
      ownerEmail: 'brahmagiri.resort.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '@sample_brahmagiri_resort',
    },
    sampleTariffNote: {
      mr: 'नमुना नोंद — कोणतेही प्रत्यक्ष बुकिंग स्वीकारले जात नाही.',
      hi: 'नमूना प्रविष्टि — कोई वास्तविक बुकिंग नहीं ली जाती।',
      en: 'Sample preview only — no live bookings are taken on this platform.',
    },
  },
  {
    id: 'DEMO-STAY-004',
    slug: 'demo-malvan-laterite-homestay-konkan',
    isDemo: true,
    domain: 'stay',
    subCategory: 'homestay',
    name: {
      mr: 'मालवण कोकण वाडी होमस्टे (नमुना नोंद)',
      hi: 'मालवण कोंकण वाडी होमस्टे (नमूना प्रविष्टि)',
      en: 'Malvan Coastal Wadi Homestay (Demo Listing)',
    },
    category: 'homestays',
    region: 'konkan',
    district: 'sindhudurg',
    location: {
      mr: 'तारकर्ली – मालवण परिसर, जि. सिंधुदुर्ग',
      hi: 'तारकर्ली – मालवण क्षेत्र, जिला सिंधुदुर्ग',
      en: 'Tarkarli – Malvan Belt, Sindhudurg',
    },
    planTier: 'basic',
    coverImage: IMAGES.konkanCoast,
    galleryImages: [
      {
        src: IMAGES.konkanCoast,
        caption: { mr: 'कोकण किनारा व नारळीची बाग (नमुना संदर्भ)', hi: 'कोंकण तट व नारियल बाग (नमूना संदर्भ)', en: 'Konkan palm groves and coastal cove context (Sample)' },
      },
    ],
    shortSummary: {
      mr: 'सिंधुदुर्ग व तारकर्ली परिसरातील कोकणी घरगुती निवासासाठी नमुना पृष्ठ.',
      hi: 'सिंधुदुर्ग और तारकर्ली क्षेत्र के कोकणी होमस्टे का नमूना पृष्ठ।',
      en: 'Sample Konkan homestay listing illustrating how coastal family-run properties will connect directly with travelers.',
    },
    description: {
      mr: 'ही नमुना कोकण होमस्टे नोंद आहे. भटकंती एक्सप्रेस कोणत्याही होमस्टेचे मालक किंवा बुकिंग एजंट नाही.',
      hi: 'यह केवल एक नमूना कोंकण होमस्टे सूची है। भटकंती एक्सप्रेस किसी संपत्ति का स्वामी या बुकिंग एजेंट नहीं है।',
      en: 'Demonstration listing only. Bhatkanti Express does not own or manage any property; travelers contact listed coastal hosts directly.',
    },
    services: [
      { mr: 'नारळीच्या बागेजवळील साध्या खोल्या (नमुना)', hi: 'नारियल बाग के पास शांत कमरे (नमूना)', en: 'Simple palm-grove guest rooms (Sample)' },
      { mr: 'पारंपरिक मालवणी भोजन (नमुना)', hi: 'पारंपरिक मालवणी भोजन (नमूना)', en: 'Traditional Malvani meals (Sample)' },
    ],
    highlights: [
      { mr: 'कोकण किनारा परिसर (नमुना)', hi: 'कोंकण तट क्षेत्र (नमूना)', en: 'South Konkan coast (Sample)' },
      { mr: 'थेट घरमालकाशी संवाद', hi: 'सीधे मेजबान से संपर्क', en: 'Direct host enquiry' },
    ],
    checkInOut: {
      mr: 'चेक-इन: सकाळी ११:०० · चेक-आउट: सकाळी १०:०० (नमुना)',
      hi: 'चेक-इन: सुबह ११:०० · चेक-आउट: सुबह १०:०० (नमूना)',
      en: 'Check-in: 11:00 AM · Check-out: 10:00 AM (Sample)',
    },
    propertyAmenities: [
      { mr: 'नारळी-पोफळीची शांत वाडी', hi: 'नारियल-सुपारी की शांत वाड़ी', en: 'Quiet coconut & betel-nut orchard' },
      { mr: 'पारंपरिक मालवणी भोजन', hi: 'पारंपरिक मालवणी भोजन', en: 'Authentic home-style Malvani meals' },
    ],
    roomTypes: [
      {
        id: 'room-konkan-standard',
        image: IMAGES.roomCottageKonkan,
        name: { mr: 'जांभ्या दगडातील कोकणी खोली (नमुना)', hi: 'कोंकणी लेटराइट रूम (नमूना)', en: 'Laterite Garden Room (Sample)' },
        bedType: { mr: '१ डबल बेड', hi: '१ डबल बेड', en: '1 Double Bed' },
        maxGuests: { mr: '२ ते ३ पाहुणे', hi: '२ से ३ अतिथि', en: '2 to 3 Guests' },
        acType: { mr: 'एसी / नॉन-एसी पर्याय', hi: 'एसी / नॉन-एसी विकल्प', en: 'AC / Non-AC Option' },
        viewOrSize: { mr: 'वाडी दृश्य · २३० चौ.फूट', hi: 'बाग दृश्य · २३० वर्ग फुट', en: 'Orchard View · 230 sq.ft' },
        mealPlan: { mr: 'नाश्ता व मालवणी थाळी पर्याय', hi: 'नाश्ता व मालवणी थाली', en: 'Breakfast & Malvani thali option' },
        amenities: [
          { mr: 'समोरील पडवी (ओटा)', hi: 'पारंपरिक बरामदा', en: 'Traditional Konkan veranda' },
          { mr: 'मोफत पार्किंग', hi: 'पार्किंग सुविधा', en: 'Free vehicle parking' },
        ],
        sampleRateNote: { mr: 'नमुना — हंगामानुसार थेट दर विचारा', hi: 'नमूना — सीधे मेजबान से पूछें', en: 'Sample — confirm seasonal tariff directly' },
      },
    ],
    contactDisplay: {
      phonePlaceholder: '+91 98220 10004 (Demo)',
      whatsappNumber: '919822010004',
      ownerEmail: 'malvan.wadi.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '@sample_malvan_wadi',
    },
    sampleTariffNote: {
      mr: 'नमुना नोंद — हंगामानुसार दर थेट घरमालकाकडून कळतील.',
      hi: 'नमूना — मौसम के अनुसार दरें सीधे मेजबान द्वारा बताई जाएँगी।',
      en: 'Sample listing — seasonal availability is confirmed directly with the independent host.',
    },
  },
  // =========================================================================
  // RESTAURANTS & CAFES (STRICTLY DEMO / SAMPLE PREVIEWS)
  // =========================================================================
  {
    id: 'DEMO-REST-001',
    slug: 'demo-sahyadri-thali-bhojanalay-nashik',
    isDemo: true,
    domain: 'dining',
    subCategory: 'family-restaurant',
    name: {
      mr: 'सह्याद्री अस्सल महाराष्ट्रीयन थाळी व फॅमिली रेस्टॉरंट (नमुना नोंद)',
      hi: 'सह्याद्रि महाराष्ट्रीयन थाली व फैमिली रेस्तरां (नमूना प्रविष्टि)',
      en: 'Sahyadri Traditional Maharashtrian Thali & Family Restaurant (Demo Listing)',
    },
    category: 'restaurants-cafes',
    region: 'north-maharashtra',
    district: 'nashik',
    talukaSlug: 'nashik',
    destinationSlugs: ['panchavati-nashik', 'ramkund-nashik', 'gangapur-dam-nashik'],
    location: {
      mr: 'गंगापूर रोड – पंचवटी मार्ग, नाशिक',
      hi: 'गंगापुर रोड – पंचवटी मार्ग, नाशिक',
      en: 'Gangapur Road – Panchavati Corridor, Nashik',
    },
    planTier: 'standard',
    coverImage: IMAGES.panchavatiGhats,
    galleryImages: [
      {
        src: IMAGES.panchavatiGhats,
        caption: { mr: 'नाशिक शहर व गोदावरी परिसर संदर्भ (नमुना)', hi: 'नाशिक शहर व गोदावरी संदर्भ (नमूना)', en: 'Nashik heritage neighborhood dining context (Sample)' },
      },
      {
        src: IMAGES.roomDeluxeCourtyard,
        caption: { mr: 'कुटुंब बैठक व्यवस्था संदर्भ (नमुना)', hi: 'पारिवारिक डाइनिंग हॉल संदर्भ (नमूना)', en: 'Family dining hall ambience (Sample)' },
      },
    ],
    menuPhotos: [
      {
        src: '/src/assets/images/maharashtrian_special_thali_1796917986869.jpg',
        caption: { mr: 'अस्सल महाराष्ट्रीयन थाळी मेनू (नमुना)', hi: 'पारंपरिक महाराष्ट्रीयन थाली मेनू (नमूना)', en: 'Authentic Maharashtrian Thali menu (Sample)' },
      },
      {
        src: '/src/assets/images/nashik_spicy_misal_pav_1796917985828.jpg',
        caption: { mr: 'नाशिक स्पेशल झणझणीत मिसळ पाव (नमुना)', hi: 'नाशिक स्पेशल मिसल पाव (नमूना)', en: 'Nashik Special Spicy Misal Pav (Sample)' },
      },
    ],
    specialMenuItems: [
      {
        id: 'menu-maharashtrian-thali',
        name: {
          mr: 'स्पेशल पुरणपोळी व भाकरी महाराष्ट्रीयन थाळी',
          hi: 'स्पेशल पूरनपोली व भाकरी महाराष्ट्रीयन थाली',
          en: 'Special Puranpoli & Bhakri Maharashtrian Thali',
        },
        image: '/src/assets/images/maharashtrian_special_thali_1796917986869.jpg',
        foodTag: 'veg',
      },
      {
        id: 'menu-nashik-misal',
        name: {
          mr: 'नाशिक स्पेशल झणझणीत तर्री मिसळ पाव',
          hi: 'नाशिक स्पेशल झनझनीत तरी मिसल पाव',
          en: 'Nashik Special Spicy Tarri Misal Pav',
        },
        image: '/src/assets/images/nashik_spicy_misal_pav_1796917985828.jpg',
        foodTag: 'veg',
      },
    ],
    tableBookingImages: [
      {
        src: '/src/assets/images/family_restaurant_dining_tables_1796917987359.jpg',
        caption: {
          mr: 'एसी फॅमिली डायनिंग हॉल — ४ ते ८ व्यक्तींच्या टेबल बुकिंगसाठी (नमुना)',
          hi: 'एसी फैमिली डाइनिंग हॉल — ४ से ८ मेहमानों की टेबल बुकिंग हेतु (नमूना)',
          en: 'AC Family Dining Hall — 4 to 8 guest table seating (Sample)',
        },
      },
      {
        src: '/src/assets/images/outdoor_garden_dining_tables_1796917987432.jpg',
        caption: {
          mr: 'संध्याकाळची गार्डन व अंगण बैठक व्यवस्था — कुटुंब व गटांसाठी (नमुना)',
          hi: 'शाम की आउटडोर गार्डन सीटिंग — परिवार व समूहों के लिए (नमूना)',
          en: 'Evening Outdoor Garden Courtyard Tables — family & group dining (Sample)',
        },
      },
    ],
    shortSummary: {
      mr: 'पर्यटकांसाठी अस्सल महाराष्ट्रीयन थाळी, मिसळ आणि कुटुंब भोजनगृहांच्या प्रोफाइलचा नमुना.',
      hi: 'पर्यटकों के लिए पारंपरिक महाराष्ट्रीयन थाली और पारिवारिक रेस्तरां प्रोफाइल का नमूना।',
      en: 'Sample dining profile showing how authentic Maharashtrian thali houses and family restaurants present food type, cuisines, specialties, and group dining enquiries.',
    },
    description: {
      mr: 'ही नमुना रेस्टॉरंट प्रोफाइल आहे. महाराष्ट्रातील स्थानिक भोजनगृहे, फॅमिली रेस्टॉरंट्स आणि मिसळ हाऊसेस त्यांच्या वेळा, शाकाहारी/मांसाहारी पर्याय, खास पदार्थ आणि कुटुंब बैठक व्यवस्थेची माहिती येथे देऊ शकतात.',
      hi: 'यह एक नमूना रेस्तरां प्रोफाइल है। स्थानीय रेस्तरां और पारिवारिक भोजनालय अपनी वास्तविक मेनू जानकारी, भोजन प्रकार, समय और सुविधाएँ यहाँ प्रकाशित कर सकते हैं।',
      en: 'Demonstration dining profile only. Independent restaurants, cafes, dhabas, and family eateries can present cuisines, signature dishes, approximate per-person cost, opening hours, and direct table enquiries.',
    },
    foodType: 'veg',
    cuisineTypes: [
      { mr: 'अस्सल महाराष्ट्रीयन', hi: 'पारंपरिक महाराष्ट्रीयन', en: 'Authentic Maharashtrian' },
      { mr: 'नाशिक स्पेशल मिसळ व स्नॅक्स', hi: 'नाशिक स्पेशल मिसल व स्नैक्स', en: 'Nashik Misal & Local Snacks' },
      { mr: 'उत्तर भारतीय शाकाहारी', hi: 'उत्तर भारतीय शाकाहारी', en: 'North Indian Vegetarian' },
    ],
    diningSpecialties: [
      { mr: 'पुरणपोळी व भाकरी थाळी (नमुना)', hi: 'पूरनपोली व भाकरी थाली (नमूना)', en: 'Puranpoli & Bhakri Thali (Sample)' },
      { mr: 'नाशिक स्टाईल झणझणीत मिसळ (नमुना)', hi: 'नाशिक स्टाइल मिसल (नमूना)', en: 'Nashik-style Spicy Misal (Sample)' },
      { mr: 'कोकम सरबत, सोलकढी व ताक (नमुना)', hi: 'कोकम शरबत, सोलकढ़ी व छाछ (नमूना)', en: 'Sol Kadhi, Kokum & Buttermilk (Sample)' },
      { mr: 'उकडीचे मोदक (हंगामी नमुना)', hi: 'उकड़ीचे मोदक (मौसमी नमूना)', en: 'Ukadiche Modak (Seasonal Sample)' },
    ],
    approxCostPerPerson: {
      mr: '₹250 – ₹450 प्रति व्यक्ती (अंदाजे नमुना)',
      hi: '₹250 – ₹450 प्रति व्यक्ति (अनुमानित नमूना)',
      en: '₹250 – ₹450 per person (Approx. sample)',
    },
    operatingHours: {
      mr: 'सकाळी ८:३० ते रात्री १०:३० (नमुना वेळ)',
      hi: 'सुबह ८:३० से रात १०:३० (नमूना समय)',
      en: '8:30 AM – 10:30 PM (Sample hours)',
    },
    weeklyOff: {
      mr: 'आठवड्याचे सर्व दिवस सुरू (सुट्टी नाही)',
      hi: 'सप्ताह के सभी दिन खुला (कोई साप्ताहिक अवकाश नहीं)',
      en: 'Open all 7 days (No weekly off)',
    },
    diningFacilities: [
      { mr: 'स्वतंत्र वाहन पार्किंग', hi: 'निजी वाहन पार्किंग', en: 'Dedicated Car & Bus Parking' },
      { mr: 'एसी फॅमिली डायनिंग हॉल', hi: 'एसी फैमिली डाइनिंग हॉल', en: 'AC Family Dining Hall' },
      { mr: 'गार्डन / आउटडोअर बैठक व्यवस्था', hi: 'आउटडोर गार्डन सीटिंग', en: 'Outdoor Garden Seating' },
      { mr: 'स्वच्छ प्रसाधनगृह व पिण्याचे पाणी', hi: 'स्वच्छ वॉशरूम व शुद्ध पेयजल', en: 'Clean Washrooms & RO Water' },
    ],
    services: [
      { mr: 'पारंपरिक शाकाहारी महाराष्ट्रीयन थाळी (नमुना)', hi: 'पारंपरिक शाकाहारी महाराष्ट्रीयन थाली (नमूना)', en: 'Traditional vegetarian Maharashtrian Thali (Sample)' },
      { mr: 'कुटुंब व प्रवासी समूहांसाठी आगाऊ टेबल चौकशी (नमुना)', hi: 'समूह भोजन हेतु पूर्व पूछताछ (नमूना)', en: 'Group dining & family seating enquiries (Sample)' },
      { mr: 'स्वच्छ वाहन पार्किंग व प्रसाधनगृह सुविधा (नमुना)', hi: 'पार्किंग व स्वच्छ सुविधाएँ (नमूना)', en: 'Traveler parking & clean washrooms (Sample)' },
    ],
    highlights: [
      { mr: 'नाशिक शहर व पंचवटी प्रवेश (नमुना)', hi: 'नाशिक मुख्य मार्ग (नमूना)', en: 'Easy Nashik sightseeing stop (Sample)' },
      { mr: 'थेट रेस्टॉरंट संपर्क', hi: 'सीधे रेस्तरां से संपर्क', en: 'Direct restaurant contact' },
    ],
    address: {
      mr: 'गंगापूर रोड, पंचवटी लिंक कॉरिडॉर, नाशिक ४२२००५ (नमुना पत्ता)',
      hi: 'गंगापुर रोड, पंचवटी लिंक कॉरिडोर, नाशिक ४२२००५ (नमूना पता)',
      en: 'Gangapur Road, Panchavati Link Corridor, Nashik 422005 (Sample Address)',
    },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gangapur+Road+Nashik+Maharashtra',
    contactDisplay: {
      phonePlaceholder: '+91 98220 10005 (Demo)',
      whatsappNumber: '919822010005',
      ownerEmail: 'sahyadri.thali.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '@sample_sahyadri_thali',
    },
    sampleTariffNote: {
      mr: 'नमुना नोंद — प्रत्यक्ष दर व मेनू रेस्टॉरंटमध्ये उपलब्ध असतील.',
      hi: 'नमूना प्रविष्टि — वास्तविक मेनू दरें सीधे रेस्तरां में उपलब्ध होंगी।',
      en: 'Demo listing — live menu prices are confirmed directly at the independent restaurant.',
    },
  },
  {
    id: 'DEMO-CAFE-001',
    slug: 'demo-misty-valley-cafe-bistro-igatpuri',
    isDemo: true,
    domain: 'dining',
    subCategory: 'cafe',
    name: {
      mr: 'मिस्टी व्हॅली कॅफे अँड हिल बिस्ट्रो, इगतपुरी (नमुना नोंद)',
      hi: 'मिस्टी वैली कैफ़े एंड हिल बिस्ट्रो, इगतपुरी (नमूना प्रविष्टि)',
      en: 'Misty Valley Cafe & Hill Bistro, Igatpuri (Demo Listing)',
    },
    category: 'restaurants-cafes',
    region: 'north-maharashtra',
    district: 'nashik',
    talukaSlug: 'igatpuri',
    destinationSlugs: ['myanmar-gate-igatpuri'],
    location: {
      mr: 'इगतपुरी – कसारा घाट परिसर, जि. नाशिक',
      hi: 'इगतपुरी – कसारा घाट क्षेत्र, जिला नाशिक',
      en: 'Igatpuri – Kasara Ghat Stretch, Nashik District',
    },
    planTier: 'premium',
    coverImage: IMAGES.myanmarGate,
    galleryImages: [
      {
        src: IMAGES.myanmarGate,
        caption: { mr: 'इगतपुरी दरी दृश्य कॅफे संदर्भ (नमुना)', hi: 'इगतपुरी घाटी दृश्य कैफ़े संदर्भ (नमूना)', en: 'Igatpuri valley view cafe setting (Sample)' },
      },
      {
        src: IMAGES.roomDeluxeCourtyard,
        caption: { mr: 'इनडोअर व आउटडोअर कॅफे बैठक (नमुना)', hi: 'इनडोर व आउटडोर कैफ़े सीटिंग (नमूना)', en: 'Indoor & open-deck cafe seating (Sample)' },
      },
    ],
    menuPhotos: [
      {
        src: '/src/assets/images/sahyadri_cafe_platter_1796917988771.jpg',
        caption: { mr: 'फिल्टर कॉफी, वुड-फायर्ड पिझ्झा व मान्सून स्नॅक्स मेनू (नमुना)', hi: 'फिल्टर कॉफी, वुड-फायर्ड पिज़्ज़ा व मानसून स्नैक्स मेनू (नमूना)', en: 'Filter coffee, wood-fired pizza & monsoon snacks menu (Sample)' },
      },
    ],
    specialMenuItems: [
      {
        id: 'menu-sahyadri-platter',
        name: {
          mr: 'सह्याद्री फिल्टर कॉफी, वुड-फायर्ड पिझ्झा व कांदा भजी प्लॅटर',
          hi: 'सह्याद्रि फिल्टर कॉफी, वुड-फायर्ड पिज़्ज़ा व कांदा भजी प्लैटर',
          en: 'Sahyadri Filter Coffee, Wood-Fired Pizza & Bhajji Platter',
        },
        image: '/src/assets/images/sahyadri_cafe_platter_1796917988771.jpg',
        foodTag: 'both',
      },
      {
        id: 'menu-cafe-misal',
        name: {
          mr: 'घाट स्पेशल झणझणीत मिसळ पाव',
          hi: 'घाट स्पेशल मसालेदार मिसल पाव',
          en: 'Ghat Special Spicy Misal Pav',
        },
        image: '/src/assets/images/nashik_spicy_misal_pav_1796917985828.jpg',
        foodTag: 'veg',
      },
    ],
    tableBookingImages: [
      {
        src: '/src/assets/images/outdoor_garden_dining_tables_1796917987432.jpg',
        caption: {
          mr: 'संध्याकाळची आउटडोअर कोर्टयार्ड टेबल व्यवस्था (नमुना)',
          hi: 'शाम की आउटडोर कोर्टयार्ड टेबल बैठक (नमूना)',
          en: 'Twilight Outdoor Courtyard Table Seating (Sample)',
        },
      },
      {
        src: '/src/assets/images/family_restaurant_dining_tables_1796917987359.jpg',
        caption: {
          mr: 'इनडोअर फॅमिली व ग्रुप टेबल बुकिंग विभाग (नमुना)',
          hi: 'इनडोर फैमिली व ग्रुप टेबल बुकिंग क्षेत्र (नमूना)',
          en: 'Indoor Family & Group Table Booking Area (Sample)',
        },
      },
    ],
    shortSummary: {
      mr: 'इगतपुरी व महामार्गावरील प्रवाशांसाठी व्हेज-नॉनव्हेज कॅफे, कॉफी व कुटुंब बैठकीचा प्रीमियम नमुना.',
      hi: 'इगतपुरी और हाईवे यात्रियों के लिए वेज-नॉनवेज कैफ़े, कॉफी और आउटडोर सीटिंग का प्रीमियम नमूना।',
      en: 'Premium sample cafe listing showcasing hill-view coffee, multi-cuisine snacks, outdoor seating, and direct group table enquiries near Igatpuri.',
    },
    description: {
      mr: 'ही इगतपुरी परिसरातील प्रीमियम कॅफे व रेस्टॉरंट प्रोफाइलची नमुना नोंद आहे. येथे प्रवासी दरीच्या दृश्यासोबत कॉफी, स्थानिक नाश्ता, पिझ्झा, सँडविच आणि कुटुंब भोजनाची माहिती पाहू शकतात.',
      hi: 'यह इगतपुरी क्षेत्र की एक प्रीमियम कैफ़े व रेस्तरां प्रोफाइल का नमूना है। यात्री यहाँ भोजन प्रकार, व्यंजन, अनुमानित खर्च, समय और गूगल मैप्स लोकेशन देख सकते हैं।',
      en: 'Premium sample profile for cafes and hill-view bistros near Igatpuri, presenting food type, cuisines, signature plates, outdoor terrace seating, and direct enquiries.',
    },
    foodType: 'both',
    cuisineTypes: [
      { mr: 'कॅफे व कॉफी', hi: 'कैफ़े एवं कॉफी', en: 'Cafe & Specialty Coffee' },
      { mr: 'कॉन्टिनेंटल व इटालियन', hi: 'कॉन्टिनेंटल व इटालियन', en: 'Continental & Italian' },
      { mr: 'महाराष्ट्रीयन नाश्ता', hi: 'महाराष्ट्रीयन नाश्ता', en: 'Maharashtrian Breakfast' },
    ],
    diningSpecialties: [
      { mr: 'हँड-ब्रूड सह्याद्री फिल्टर कॉफी (नमुना)', hi: 'सह्याद्रि फिल्टर कॉफी (नमूना)', en: 'Sahyadri Estate Filter Coffee (Sample)' },
      { mr: 'वुड-फायर्ड पनीर व चिकन पिझ्झा (नमुना)', hi: 'वुड-फायर्ड पिज़्ज़ा (नमूना)', en: 'Wood-Fired Veg & Chicken Pizza (Sample)' },
      { mr: 'कांदा भजी व गरमागरम चहा कॉम्बो (नमुना)', hi: 'कांदा भजी व चाय कॉम्बो (नमूना)', en: 'Monsoon Bhajji & Masala Chai Platter (Sample)' },
    ],
    approxCostPerPerson: {
      mr: '₹350 – ₹600 प्रति व्यक्ती (अंदाजे नमुना)',
      hi: '₹350 – ₹600 प्रति व्यक्ति (अनुमानित नमूना)',
      en: '₹350 – ₹600 per person (Approx. sample)',
    },
    operatingHours: {
      mr: 'सकाळी ८:०० ते रात्री ११:०० (नमुना वेळ)',
      hi: 'सुबह ८:०० से रात ११:०० (नमूना समय)',
      en: '8:00 AM – 11:00 PM (Sample hours)',
    },
    weeklyOff: {
      mr: 'मंगळवार दुपारी २ ते ५ बंद · इतर सर्व दिवस सुरू (नमुना)',
      hi: 'सभी दिन खुला · मंगलवार दोपहर सीमित सेवा (नमूना)',
      en: 'Open daily (No weekly off)',
    },
    diningFacilities: [
      { mr: 'विस्तृत कार व बाइक पार्किंग', hi: 'पर्याप्त कार व बाइक पार्किंग', en: 'Ample Car & Bike Parking' },
      { mr: 'व्हॅली-व्ह्यू आउटडोअर डेक', hi: 'वैली-व्यू आउटडोर डेक', en: 'Valley-View Outdoor Deck' },
      { mr: 'फॅमिली डायनिंग झोन', hi: 'फैमिली डाइनिंग ज़ोन', en: 'Family Dining Zone' },
      { mr: 'फ्री वाय-फाय व ईव्ही चार्जिंग पॉईंट', hi: 'फ्री वाई-फाई व चार्जिंग पॉइंट', en: 'Free Wi-Fi & Charging Points' },
    ],
    services: [
      { mr: 'व्हॅली-व्ह्यू कॅफे व फॅमिली डायनिंग (नमुना)', hi: 'वैली-व्यू कैफ़े व फैमिली डाइनिंग (नमूना)', en: 'Valley-view cafe & family dining (Sample)' },
      { mr: 'रोड-ट्रिप ग्रुप ब्रेकफास्ट व प्री-ऑर्डर (नमुना)', hi: 'रोड-ट्रिप ग्रुप ब्रेकफास्ट (नमूना)', en: 'Road-trip group breakfast & pre-orders (Sample)' },
      { mr: 'व्हेज आणि नॉन-व्हेज स्वतंत्र किचन (नमुना)', hi: 'वेज व नॉन-वेज अलग किचन (नमूना)', en: 'Separate Veg & Non-Veg kitchen sections (Sample)' },
    ],
    highlights: [
      { mr: 'इगतपुरी व म्यानमार गेट जवळ (नमुना)', hi: 'इगतपुरी व म्यांमार गेट के पास (नमूना)', en: 'Near Igatpuri & Myanmar Gate (Sample)' },
    ],
    address: {
      mr: 'धम्मगिरी रोड, इगतपुरी, जि. नाशिक ४२२४०३ (नमुना पत्ता)',
      hi: 'धम्मगिरी रोड, इगतपुरी, जिला नाशिक ४२२४०३ (नमूना पता)',
      en: 'Dhammagiri Road, Igatpuri, Nashik 422403 (Sample Address)',
    },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Igatpuri+Nashik+Maharashtra',
    contactDisplay: {
      phonePlaceholder: '+91 98220 10009 (Demo)',
      whatsappNumber: '919822010009',
      ownerEmail: 'misty.valley.cafe.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '@sample_misty_valley_cafe',
    },
    sampleTariffNote: {
      mr: 'नमुना नोंद — प्रत्यक्ष मेनू व दर कॅफेमध्ये उपलब्ध असतील.',
      hi: 'नमूना प्रविष्टि — वास्तविक मेनू और दरें कैफ़े में उपलब्ध होंगी।',
      en: 'Demo listing — live menu prices are confirmed directly at the cafe.',
    },
  },
  {
    id: 'DEMO-DHABA-001',
    slug: 'demo-trimbak-highway-dhaba-nashik',
    isDemo: true,
    domain: 'dining',
    subCategory: 'dhaba',
    name: {
      mr: 'ब्रह्मगिरी हायवे फॅमिली ढाबा, त्र्यंबकेश्वर रोड (नमुना नोंद)',
      hi: 'ब्रह्मगिरी हाईवे फैमिली ढाबा, त्र्यंबकेश्वर रोड (नमूना प्रविष्टि)',
      en: 'Brahmagiri Highway Family Dhaba, Trimbakeshwar Road (Demo Listing)',
    },
    category: 'restaurants-cafes',
    region: 'north-maharashtra',
    district: 'nashik',
    talukaSlug: 'trimbakeshwar',
    destinationSlugs: ['trimbakeshwar-jyotirlinga', 'anjaneri-hills-nashik'],
    location: {
      mr: 'अंजनेरी फाटा, त्र्यंबकेश्वर रोड, जि. नाशिक',
      hi: 'अंजनेरी फाटा, त्र्यंबकेश्वर रोड, जिला नाशिक',
      en: 'Anjaneri Phata, Trimbakeshwar Road, Nashik District',
    },
    planTier: 'basic',
    coverImage: IMAGES.anjaneriPlateau,
    galleryImages: [
      {
        src: IMAGES.anjaneriPlateau,
        caption: { mr: 'त्र्यंबकेश्वर – अंजनेरी महामार्ग परिसर (नमुना)', hi: 'त्र्यंबकेश्वर – अंजनेरी मार्ग संदर्भ (नमूना)', en: 'Trimbakeshwar – Anjaneri highway setting (Sample)' },
      },
    ],
    shortSummary: {
      mr: 'त्र्यंबकेश्वर व अंजनेरी यात्रेकरूंसाठी गावरान चुलीवरचे जेवण व हायवे ढाब्याचा बेसिक नमुना.',
      hi: 'त्र्यंबकेश्वर व अंजनेरी यात्रियों के लिए देसी चूल्हे का भोजन और फैमिली ढाबा (बेसिक नमूना)।',
      en: 'Basic demo dhaba profile for pilgrims and weekend travelers along the Trimbakeshwar–Anjaneri highway.',
    },
    description: {
      mr: 'अंजनेरी व त्र्यंबकेश्वर मार्गावरील प्रवाशांसाठी गावरान जेवण, झुणका-भाकरी, पिठलं आणि कुटुंबासाठी स्वतंत्र बैठक व्यवस्था दाखवणारी नमुना ढाबा प्रोफाइल.',
      hi: 'त्र्यंबकेश्वर व अंजनेरी मार्ग के यात्रियों के लिए देसी महाराष्ट्रीयन भोजन व पारिवारिक बैठक दिखाने वाली नमूना ढाबा प्रोफाइल।',
      en: 'Sample highway dhaba profile featuring rustic Maharashtrian bhakri meals, family seating, and convenient pilgrim bus parking.',
    },
    foodType: 'veg',
    cuisineTypes: [
      { mr: 'गावरान महाराष्ट्रीयन', hi: 'देसी महाराष्ट्रीयन', en: 'Rustic Maharashtrian' },
      { mr: 'पंजाबी ढाबा', hi: 'पंजाबी ढाबा', en: 'Punjabi Dhaba' },
    ],
    diningSpecialties: [
      { mr: 'चुलीवरची बाजरीची भाकरी व पिठलं (नमुना)', hi: 'चूल्हे की बाजरा भाकरी व पिठला (नमूना)', en: 'Wood-Fire Bajra Bhakri & Pithla (Sample)' },
      { mr: 'शेव भाजी व काळा मसाला करी (नमुना)', hi: 'शेव भाजी व काला मसाला करी (नमूना)', en: 'Khandeshi Shev Bhaji (Sample)' },
    ],
    specialMenuItems: [
      {
        id: 'menu-dhaba-bhakri-thali',
        name: {
          mr: 'चुलीवरची गावरान भाकरी व पिठलं थाळी',
          hi: 'चूल्हे की देसी भाकरी व पिठला थाली',
          en: 'Chulha Rustic Bhakri & Pithla Special Thali',
        },
        image: '/src/assets/images/maharashtrian_special_thali_1796917986869.jpg',
        foodTag: 'veg',
      },
    ],
    tableBookingImages: [
      {
        src: '/src/assets/images/outdoor_garden_dining_tables_1796917987432.jpg',
        caption: {
          mr: 'कुटुंबासाठी स्वतंत्र अंगण व गार्डन टेबल व्यवस्था (नमुना)',
          hi: 'परिवार के लिए अलग आँगन व गार्डन टेबल व्यवस्था (नमूना)',
          en: 'Dedicated Family Courtyard & Garden Tables (Sample)',
        },
      },
    ],
    approxCostPerPerson: {
      mr: '₹180 – ₹320 प्रति व्यक्ती (अंदाजे नमुना)',
      hi: '₹180 – ₹320 प्रति व्यक्ति (अनुमानित नमूना)',
      en: '₹180 – ₹320 per person (Approx. sample)',
    },
    operatingHours: {
      mr: 'सकाळी ७:३० ते रात्री ११:०० (नमुना वेळ)',
      hi: 'सुबह ७:३० से रात ११:०० (नमूना समय)',
      en: '7:30 AM – 11:00 PM (Sample hours)',
    },
    diningFacilities: [
      { mr: 'मोठे बस व कार पार्किंग', hi: 'बस व कार पार्किंग', en: 'Large Bus & Car Parking' },
      { mr: 'स्वतंत्र फॅमिली सेक्शन', hi: 'अलग फैमिली सेक्शन', en: 'Dedicated Family Section' },
    ],
    services: [
      { mr: 'चुलीवरचे गावरान थाळी भोजन (नमुना)', hi: 'चूल्हे का देसी भोजन (नमूना)', en: 'Chulha-cooked rustic thali meals (Sample)' },
      { mr: 'यात्रेकरू समूहांसाठी जलद सेवा (नमुना)', hi: 'तीर्थयात्री समूहों के लिए त्वरित सेवा (नमूना)', en: 'Quick service for pilgrim groups (Sample)' },
    ],
    highlights: [
      { mr: 'त्र्यंबकेश्वर – अंजनेरी महामार्गावर', hi: 'त्र्यंबकेश्वर – अंजनेरी हाईवे पर', en: 'On Trimbakeshwar – Anjaneri Highway' },
    ],
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Trimbakeshwar+Road+Anjaneri+Nashik',
    contactDisplay: {
      phonePlaceholder: '+91 98220 10010 (Demo)',
      whatsappNumber: '919822010010',
      ownerEmail: 'trimbak.dhaba.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '',
    },
    sampleTariffNote: {
      mr: 'नमुना नोंद — प्रत्यक्ष दर ढाब्यावर उपलब्ध असतील.',
      hi: 'नमूना प्रविष्टि — वास्तविक दरें ढाबे पर उपलब्ध होंगी।',
      en: 'Demo listing — live menu prices are confirmed directly at the dhaba.',
    },
  },

  // =========================================================================
  // ADVENTURE & EXPERIENCES (STRICTLY DEMO / SAMPLE PREVIEWS)
  // =========================================================================
  {
    id: 'DEMO-ADV-001',
    slug: 'demo-sahyadri-stargaze-camping-igatpuri',
    isDemo: true,
    domain: 'adventure',
    subCategory: 'camping-site',
    name: {
      mr: 'सह्याद्री स्टारगेझ लेकसाइड कॅम्पिंग व ग्लॅम्पिंग, इगतपुरी (नमुना नोंद)',
      hi: 'सह्याद्रि स्टारगेज़ लेकसाइड कैंपिंग व ग्लैम्पिंग, इगतपुरी (नमूना प्रविष्टि)',
      en: 'Sahyadri Stargaze Lakeside Camping & Glamping, Igatpuri (Demo Listing)',
    },
    category: 'adventure-experiences',
    region: 'north-maharashtra',
    district: 'nashik',
    talukaSlug: 'igatpuri',
    destinationSlugs: ['myanmar-gate-igatpuri'],
    location: {
      mr: 'भावली – वैतरणा तलाव परिसर, इगतपुरी, जि. नाशिक',
      hi: 'भावली – वैतरणा झील क्षेत्र, इगतपुरी, जिला नाशिक',
      en: 'Bhavali – Vaitarna Lakefront, Igatpuri, Nashik District',
    },
    planTier: 'premium',
    coverImage: IMAGES.anjaneriPlateau,
    galleryImages: [
      {
        src: IMAGES.anjaneriPlateau,
        caption: { mr: 'सह्याद्री तलावकिनारी कॅम्पिंग परिसर (नमुना)', hi: 'सह्याद्रि झील किनारे कैंपिंग स्थल (नमूना)', en: 'Sahyadri lakeside camping meadow (Sample)' },
      },
      {
        src: IMAGES.myanmarGate,
        caption: { mr: 'सकाळची धुक्याची निसर्ग भटकंती (नमुना)', hi: 'सुबह की प्रकृति सैर और धुंध (नमूना)', en: 'Misty morning nature trail around Igatpuri (Sample)' },
      },
    ],
    shortSummary: {
      mr: 'इगतपुरीतील तलावकिनारी कॅम्पिंग, ग्लॅम्पिंग तंबू, बोनफायर, कयाकिंग आणि निसर्ग अनुभवांची प्रीमियम नमुना नोंद.',
      hi: 'इगतपुरी में लेकसाइड कैंपिंग, ग्लैम्पिंग टेंट, बोनफायर, कयाकिंग और आउटडोर अनुभव का प्रीमियम नमूना।',
      en: 'Premium sample adventure profile showcasing lakeside tent camping, glamping domes, kayaking, stargazing, and safety-first outdoor hosting near Igatpuri.',
    },
    description: {
      mr: 'ही ॲडव्हेंचर व कॅम्पिंग श्रेणीची प्रीमियम नमुना प्रोफाइल आहे. महाराष्ट्रातील कॅम्पिंग साइट्स, ग्लॅम्पिंग रिसॉर्ट्स आणि आउटडोअर ऑपरेटर्स त्यांचे अनुभव, कालावधी, अंदाजे शुल्क, वयोमर्यादा, सुरक्षा माहिती आणि उपलब्ध तारखा येथे स्पष्टपणे देऊ शकतात.',
      hi: 'यह एडवेंचर और कैंपिंग श्रेणी की एक प्रीमियम नमूना प्रोफाइल है। कैंपिंग साइट्स, ग्लैम्पिंग और आउटडोर ऑपरेटर अपनी गतिविधियाँ, अवधि, शुल्क, सुरक्षा नियम और समय यहाँ साझा कर सकते हैं।',
      en: 'Premium demonstration listing for Maharashtra camping sites and outdoor hosts. Present experience types, duration, approximate pricing, batch timings, age/fitness guidance, inclusions, and verified safety practices.',
    },
    activityTypes: [
      { mr: 'लेकसाइड टेंट कॅम्पिंग', hi: 'लेकसाइड टेंट कैंपिंग', en: 'Lakeside Tent Camping' },
      { mr: 'लक्झरी ग्लॅम्पिंग डोम्स', hi: 'लग्ज़री ग्लैम्पिंग डोम्स', en: 'Luxury Glamping Domes' },
      { mr: 'सकाळची निसर्ग व धबधबा भटकंती', hi: 'सुबह की नेचर ट्रेल व हाइकिंग', en: 'Guided Nature Trail & Sunrise Walk' },
      { mr: 'कयाकिंग व बोनफायर स्टारगेझिंग', hi: 'कयाकिंग व बोनफायर स्टारगेज़िंग', en: 'Lakeside Kayaking & Stargazing' },
    ],
    adventureActivities: [
      {
        id: 'adv-igatpuri-camping',
        title: {
          mr: 'लेकसाइड टेंट कॅम्पिंग, ग्लॅम्पिंग व बोनफायर',
          hi: 'लेकसाइड टेंट कैंपिंग, ग्लैम्पिंग व बोनफायर',
          en: 'Lakeside Tent Camping, Glamping & Bonfire',
        },
        image: '/src/assets/images/lakeside_tent_camping_1796920166166.jpg',
        safetyNote: {
          mr: 'पूर्ण कुंपण असलेले सुरक्षित कॅम्पिंग क्षेत्र, २४×७ सुरक्षा कर्मचारी, रात्रीची प्रकाश व्यवस्था, नियंत्रित बोनफायर रिंग आणि साइटवर प्रथमोपचार पेटी उपलब्ध.',
          hi: 'सुरक्षित घेराबंदी वाला कैंपसाइट, 24×7 स्टाफ, रात्रि प्रकाश व्यवस्था, नियंत्रित बोनफायर रिंग और प्राथमिक उपचार किट उपलब्ध।',
          en: 'Fenced lakeside campsite with 24×7 caretakers, night lighting, controlled stone bonfire ring, and on-site first-aid kit.',
        },
      },
      {
        id: 'adv-igatpuri-kayaking',
        title: {
          mr: 'तलावकिनारी मार्गदर्शित कयाकिंग',
          hi: 'झील किनारे गाइडेड कयाकिंग',
          en: 'Guided Lakeside Kayaking',
        },
        image: '/src/assets/images/lakeside_kayaking_adventure_1796920165379.jpg',
        safetyNote: {
          mr: 'प्रमाणित लाइफ जॅकेट अनिवार्य; प्रशिक्षित मार्गदर्शकाच्या देखरेखीखाली शांत पाण्यातच कयाकिंग (किमान वय १० वर्षे; खराब हवामानात बंद).',
          hi: 'प्रमाणित लाइफ जैकेट अनिवार्य; प्रशिक्षित इंस्ट्रक्टर की देखरेख में शांत जल क्षेत्र में ही संचालन (न्यूनतम आयु 10 वर्ष; खराब मौसम में बंद)।',
          en: 'Certified life jacket mandatory for all participants; operated only in calm zones under instructor supervision (min. age 10; paused in bad weather).',
        },
      },
      {
        id: 'adv-igatpuri-trail',
        title: {
          mr: 'सकाळची सह्याद्री निसर्ग भटकंती व ट्रेल',
          hi: 'सुबह की सह्याद्रि नेचर ट्रेल व हाइकिंग',
          en: 'Morning Sahyadri Nature Trail & Guided Walk',
        },
        image: '/src/assets/images/sahyadri_fort_trekking_1796920164664.jpg',
        safetyNote: {
          mr: 'चांगली पकड असलेले बंद शूज परिधान करा, पिण्याचे पाणी सोबत ठेवा आणि नेहमी मार्गदर्शकाच्या सूचनांनुसार ठरलेल्या वाटेनेच चाला.',
          hi: 'अच्छी ग्रिप वाले बंद जूते पहनें, पीने का पानी साथ रखें और हमेशा गाइड के निर्देशों व तय मार्ग का पालन करें।',
          en: 'Wear sturdy closed-toe grip shoes, carry drinking water, and stay with the certified trail guide along marked paths.',
        },
      },
    ],
    activityDuration: {
      mr: '१ रात्र / २ दिवस (दुपारी ४:०० ते दुसऱ्या दिवशी सकाळी ११:००) · अर्धा दिवस कयाकिंग सत्र उपलब्ध',
      hi: '1 रात / 2 दिन (शाम 4:00 से अगले दिन सुबह 11:00) · हाफ-डे सेशन उपलब्ध',
      en: '1 Night / 2 Days (4:00 PM check-in to 11:00 AM next day) · Half-day sessions available',
    },
    approxPricing: {
      mr: '₹1,499 – ₹2,799 प्रति व्यक्ती (अंदाजे नमुना · जेवण व कॅम्पिंगसह)',
      hi: '₹1,499 – ₹2,799 प्रति व्यक्ति (अनुमानित नमूना · भोजन व कैंपिंग सहित)',
      en: '₹1,499 – ₹2,799 per person (Approx. sample · incl. tent stay & meals)',
    },
    availableDatesAndTimings: {
      mr: 'शुक्रवार, शनिवार व रविवार नियमित बॅचेस · ऑक्टोबर ते मे (खाजगी गटांसाठी आठवड्याचे सर्व दिवस)',
      hi: 'शुक्रवार, शनिवार व रविवार नियमित बैच · अक्टूबर से मई (प्राइवेट ग्रुप हेतु सभी दिन)',
      en: 'Every Fri, Sat & Sun · Oct to May (Custom weekday slots for families & corporate groups)',
    },
    ageAndFitnessRequirements: {
      mr: 'वय ५ वर्षे ते ६५ वर्षांपर्यंत सर्वांसाठी उपयुक्त · सामान्य चालण्याची क्षमता पुरेशी (कयाकिंगसाठी किमान वय १० वर्षे)',
      hi: '5 से 65 वर्ष के सभी आयु वर्ग के लिए उपयुक्त · सामान्य फिटनेस पर्याप्त (कयाकिंग हेतु न्यूनतम 10 वर्ष)',
      en: 'Suitable for ages 5–65 · Beginner friendly (Minimum age 10 years for lakeside kayaking)',
    },
    adventureInclusions: [
      { mr: 'वॉटरप्रूफ टेंट, मॅट्रेस, उशी व ब्लँकेट', hi: 'वॉटरप्रूफ टेंट, मैट्रेस व ब्लैंकेट', en: 'Weatherproof Tents, Foam Bedding & Blankets' },
      { mr: 'संध्याकाळचा नाश्ता, बारबेक्यू, रात्रीचे जेवण व सकाळचा नाश्ता', hi: 'शाम का नाश्ता, बारबेक्यू, डिनर व ब्रेकफास्ट', en: 'Evening Tea/Snacks, BBQ, Dinner & Breakfast' },
      { mr: 'स्वच्छ पाश्चात्य प्रसाधनगृहे व २४×७ सुरक्षा कर्मचारी', hi: 'स्वच्छ वॉशरूम व 24×7 सुरक्षा स्टाफ', en: 'Clean Western Washrooms & 24×7 Site Caretakers' },
      { mr: 'प्रशिक्षित कयाकिंग व निसर्ग मार्गदर्शक', hi: 'प्रशिक्षित गाइड व कयाकिंग इंस्ट्रक्टर', en: 'Certified Outdoor & Kayaking Instructors' },
    ],
    safetyInformation: {
      mr: 'पाण्यातील सर्व खेळांसाठी प्रमाणित लाइफ जॅकेट अनिवार्य. साइटवर प्रथमोपचार पेटी, आपत्कालीन वाहन आणि रात्री पूर्ण कुंपण व प्रकाश व्यवस्था उपलब्ध. खराब हवामानात जलक्रीडा स्थगित ठेवल्या जातात.',
      hi: 'जल गतिविधियों के दौरान प्रमाणित लाइफ जैकेट अनिवार्य। साइट पर प्राथमिक उपचार किट, आपातकालीन सहायता और सुरक्षित घेराबंदी उपलब्ध। खराब मौसम में वॉटर एक्टिविटी रोकी जाती हैं।',
      en: 'Certified life jackets are mandatory for all water activities. Fenced campsite with night lighting, first-aid kit, trained marshals, and strict weather-safety protocols.',
    },
    services: [
      { mr: 'लेकसाइड टेंट कॅम्पिंग व ग्लॅम्पिंग (नमुना)', hi: 'लेकसाइड टेंट कैंपिंग व ग्लैम्पिंग (नमूना)', en: 'Lakeside tent camping & glamping domes (Sample)' },
      { mr: 'कयाकिंग, बोनफायर व मार्गदर्शित निसर्ग सफर (नमुना)', hi: 'कयाकिंग, बोनफायर व नेचर वॉक (नमूना)', en: 'Kayaking, bonfire & guided nature walk (Sample)' },
      { mr: 'कुटुंब व मित्रांसाठी खाजगी ग्रुप कॅम्पिंग (नमुना)', hi: 'परिवार व दोस्तों के लिए प्राइवेट ग्रुप कैंप (नमूना)', en: 'Private family & group camping batches (Sample)' },
    ],
    highlights: [
      { mr: 'इगतपुरी स्टेशनपासून १५ किमी (नमुना)', hi: 'इगतपुरी स्टेशन से १५ किमी (नमूना)', en: '15 km from Igatpuri Railway Station (Sample)' },
    ],
    address: {
      mr: 'भावली धरण परिसर, इगतपुरी, जि. नाशिक ४२२४०३ (नमुना पत्ता)',
      hi: 'भावली डैम क्षेत्र, इगतपुरी, जिला नाशिक ४२२४०३ (नमूना पता)',
      en: 'Bhavali Dam Shore, Igatpuri, Nashik 422403 (Sample Address)',
    },
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bhavali+Dam+Igatpuri+Nashik',
    videoUrl: 'https://youtube.com/@bhatkantiexpress-ak?si=N6bIAALhNvuesWIe',
    videoTitle: {
      mr: 'इगतपुरी लेकसाइड कॅम्पिंग व सह्याद्री अनुभव व्हिडिओ (नमुना)',
      hi: 'इगतपुरी लेकसाइड कैंपिंग व सह्याद्रि अनुभव वीडियो (नमूना)',
      en: 'Igatpuri Lakeside Camping & Sahyadri Outdoors Video Preview (Sample)',
    },
    contactDisplay: {
      phonePlaceholder: '+91 98220 10011 (Demo)',
      whatsappNumber: '919822010011',
      ownerEmail: 'sahyadri.camping.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '@sample_sahyadri_stargaze',
    },
    sampleTariffNote: {
      mr: 'नमुना नोंद — प्रत्यक्ष बॅच तारखा व दर थेट आयोजकांकडून निश्चित करा.',
      hi: 'नमूना प्रविष्टि — वास्तविक बैच तिथियाँ और शुल्क आयोजक से पुष्टि करें।',
      en: 'Demo listing — live batch schedules and tariffs are confirmed directly with the outdoor host.',
    },
  },
  {
    id: 'DEMO-ADV-002',
    slug: 'demo-anjaneri-trail-treks-trimbakeshwar',
    isDemo: true,
    domain: 'adventure',
    subCategory: 'trekking-hiking',
    name: {
      mr: 'अंजनेरी व ब्रह्मगिरी ट्रेकिंग अँड हायकिंग एक्सपिडिशन (नमुना नोंद)',
      hi: 'अंजनेरी व ब्रह्मगिरी ट्रेकिंग एंड हाइकिंग एक्सपीडिशन (नमूना प्रविष्टि)',
      en: 'Anjaneri & Brahmagiri Trekking & Hiking Expeditions (Demo Listing)',
    },
    category: 'adventure-experiences',
    region: 'north-maharashtra',
    district: 'nashik',
    talukaSlug: 'trimbakeshwar',
    destinationSlugs: ['anjaneri-hills-nashik', 'trimbakeshwar-jyotirlinga'],
    location: {
      mr: 'अंजनेरी गाव व त्र्यंबकेश्वर बेस, जि. नाशिक',
      hi: 'अंजनेरी गाँव व त्र्यंबकेश्वर बेस, जिला नाशिक',
      en: 'Anjaneri Base Village & Trimbakeshwar, Nashik District',
    },
    planTier: 'standard',
    coverImage: IMAGES.sahyadriFort,
    galleryImages: [
      {
        src: IMAGES.sahyadriFort,
        caption: { mr: 'सह्याद्री गड-किल्ले ट्रेक मार्ग (नमुना)', hi: 'सह्याद्रि किला ट्रेक मार्ग (नमूना)', en: 'Sahyadri fort ridge trekking route (Sample)' },
      },
      {
        src: IMAGES.anjaneriPlateau,
        caption: { mr: 'अंजनेरी पठार व डोंगररांग (नमुना)', hi: 'अंजनेरी पठार व पहाड़ी दृश्य (नमूना)', en: 'Anjaneri plateau hike view (Sample)' },
      },
    ],
    shortSummary: {
      mr: 'अंजनेरी, ब्रह्मगिरी व हरिहरगडसाठी स्थानिक प्रमाणित ट्रेक लीडर्ससह सुरक्षित गडभटकंतीचा नमुना.',
      hi: 'अंजनेरी, ब्रह्मगिरी और हरिहर किले के लिए स्थानीय प्रमाणित ट्रेक लीडर्स के साथ सुरक्षित ट्रेकिंग का नमूना।',
      en: 'Standard sample trekking profile for guided Sahyadri fort hikes around Anjaneri, Brahmagiri, and Harihar Fort.',
    },
    description: {
      mr: 'त्र्यंबकेश्वर व अंजनेरी परिसरातील गड-किल्ले आणि निसर्ग ट्रेकसाठी स्थानिक अनुभवी ट्रेक लीडर्सची सेवा दाखवणारी ही नमुना नोंद आहे.',
      hi: 'त्र्यंबकेश्वर और अंजनेरी क्षेत्र के किलों व पहाड़ी ट्रेक के लिए स्थानीय अनुभवी गाइड्स की नमूना प्रोफाइल।',
      en: 'Sample profile for local Sahyadri trekking and hiking guides operating guided morning batches in the Trimbakeshwar–Anjaneri range.',
    },
    activityTypes: [
      { mr: 'अंजनेरी किल्ला सकाळचा ट्रेक', hi: 'अंजनेरी किला मॉर्निंग ट्रेक', en: 'Anjaneri Fort Sunrise Trek' },
      { mr: 'ब्रह्मगिरी निसर्ग हायकिंग', hi: 'ब्रह्मगिरी नेचर हाइकिंग', en: 'Brahmagiri Heritage Hike' },
      { mr: 'हरिहरगड मार्गदर्शित चढाई', hi: 'हरिहरगड गाइडेड ट्रेक', en: 'Harihar Fort Guided Climb' },
    ],
    adventureActivities: [
      {
        id: 'adv-anjaneri-trek',
        title: {
          mr: 'अंजनेरी व ब्रह्मगिरी सूर्योदय गड ट्रेक',
          hi: 'अंजनेरी व ब्रह्मगिरी सूर्योदय किला ट्रेक',
          en: 'Anjaneri & Brahmagiri Sunrise Fort Trek',
        },
        image: '/src/assets/images/sahyadri_fort_trekking_1796920164664.jpg',
        safetyNote: {
          mr: 'अँटी-स्लिप ट्रेकिंग शूज अनिवार्य. प्रमाणित ट्रेक लीडर (१:१० प्रमाण), प्रथमोपचार पेटी आणि प्रस्थानापूर्वी हवामान तपासणी केली जाते.',
          hi: 'नॉन-स्लिप ट्रेकिंग जूते अनिवार्य। प्रमाणित ट्रेक लीडर (1:10 अनुपात), फर्स्ट-एड किट और मौसम जाँच के बाद ही चढ़ाई शुरू होती है।',
          en: 'Sturdy non-slip trekking shoes mandatory. Certified trek leaders (1:10 ratio), first-aid kit, and pre-climb weather checks on every batch.',
        },
      },
      {
        id: 'adv-anjaneri-basecamp',
        title: {
          mr: 'सह्याद्री पायथा कॅम्पिंग व निसर्ग भटकंती',
          hi: 'सह्याद्रि बेस कैंपिंग व नेचर वॉक',
          en: 'Sahyadri Foothill Base Camping & Nature Walk',
        },
        image: '/src/assets/images/lakeside_tent_camping_1796920166166.jpg',
        safetyNote: {
          mr: 'मद्यपान व धूम्रपान सक्त मनाई. वनविभाग नियम पाळणे बंधनकारक असून गटापासून दूर न जाण्याची व कचरा न करण्याची सूचना पाळावी.',
          hi: 'धूम्रपान व मद्यपान पूर्णतः वर्जित। वन विभाग नियमों का पालन करें, समूह के साथ रहें और कचरा न फैलाएँ।',
          en: 'Strictly alcohol- and smoke-free batches. Follow forest department rules, stay with the group, and leave no litter behind.',
        },
      },
    ],
    activityDuration: {
      mr: '४ ते ६ तास (सकाळी ६:०० ते दुपारी १२:००)',
      hi: '4 से 6 घंटे (सुबह 6:00 से दोपहर 12:00)',
      en: '4 to 6 Hours (6:00 AM – 12:00 PM)',
    },
    approxPricing: {
      mr: '₹699 – ₹1,199 प्रति व्यक्ती (अंदाजे नमुना · नाश्ता व गाईडसह)',
      hi: '₹699 – ₹1,199 प्रति व्यक्ति (अनुमानित नमूना · नाश्ता व गाइड सहित)',
      en: '₹699 – ₹1,199 per person (Approx. sample · incl. breakfast & trek leader)',
    },
    availableDatesAndTimings: {
      mr: 'दर शनिवार, रविवार व सुट्टीच्या दिवशी सकाळी ६:०० वाजता · खाजगी बॅचेस उपलब्ध',
      hi: 'प्रत्येक शनिवार, रविवार व अवकाश पर सुबह 6:00 बजे · प्राइवेट बैच उपलब्ध',
      en: 'Every Saturday, Sunday & public holiday at 6:00 AM · Private groups any day',
    },
    ageAndFitnessRequirements: {
      mr: 'वय १० ते ५५ वर्षे · मध्यम शारीरिक तंदुरुस्ती आणि चांगली पकड असलेले ट्रेकिंग शूज आवश्यक',
      hi: 'आयु 10 से 55 वर्ष · मध्यम फिटनेस और अच्छी ग्रिप वाले ट्रेकिंग जूते आवश्यक',
      en: 'Ages 10–55 · Moderate fitness level; sturdy non-slip trekking shoes mandatory',
    },
    adventureInclusions: [
      { mr: 'प्रमाणित स्थानिक ट्रेक लीडर (१:१० प्रमाण)', hi: 'प्रमाणित स्थानीय ट्रेक लीडर (1:10 अनुपात)', en: 'Certified Local Trek Leaders (1:10 ratio)' },
      { mr: 'सकाळचा गरम नाश्ता, चहा व इलेक्ट्रोलाइट्स', hi: 'सुबह का नाश्ता, चाय व इलेक्ट्रोलाइट्स', en: 'Morning Breakfast, Tea & Hydration Support' },
      { mr: 'प्रथमोपचार व वनविभाग प्रवेश मार्गदर्शन', hi: 'प्राथमिक उपचार व वन प्रवेश मार्गदर्शन', en: 'First-Aid Kit & Forest Entry Coordination' },
    ],
    safetyInformation: {
      mr: 'सर्व ट्रेक लीडर्स प्राथमिक प्रथमोपचार प्रशिक्षित आहेत. मुसळधार पाऊस किंवा धुक्याच्या इशाऱ्यावेळी सुरक्षिततेसाठी मार्ग बदलला किंवा पुढे ढकलला जातो.',
      hi: 'सभी ट्रेक लीडर फर्स्ट-एड प्रशिक्षित हैं। भारी बारिश या कोहरे की चेतावनी में सुरक्षा हेतु मार्ग बदला या स्थगित किया जाता है।',
      en: 'First-aid trained trek leaders on every batch. Strict weather checks before departure; climbs are rescheduled during heavy rain alerts.',
    },
    services: [
      { mr: 'अंजनेरी व ब्रह्मगिरी मार्गदर्शित ट्रेक (नमुना)', hi: 'अंजनेरी व ब्रह्मगिरी गाइडेड ट्रेक (नमूना)', en: 'Guided Anjaneri & Brahmagiri treks (Sample)' },
      { mr: 'कुटुंब व महाविद्यालयीन गटांसाठी स्वतंत्र बॅच (नमुना)', hi: 'परिवार व कॉलेज ग्रुप हेतु विशेष बैच (नमूना)', en: 'Custom family & college trek batches (Sample)' },
    ],
    highlights: [
      { mr: 'नाशिक शहरापासून २० किमी बेस व्हिलेज', hi: 'नाशिक शहर से २० किमी बेस विलेज', en: 'Base village 20 km from Nashik city' },
    ],
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Anjaneri+Hills+Trimbakeshwar+Nashik',
    contactDisplay: {
      phonePlaceholder: '+91 98220 10012 (Demo)',
      whatsappNumber: '919822010012',
      ownerEmail: 'anjaneri.treks.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '@sample_anjaneri_treks',
    },
    sampleTariffNote: {
      mr: 'नमुना नोंद — प्रत्यक्ष बॅच शुल्क थेट ट्रेक ऑपरेटरकडून कळेल.',
      hi: 'नमूना प्रविष्टि — वास्तविक शुल्क सीधे ट्रेक ऑपरेटर से पुष्टि करें।',
      en: 'Demo listing — live batch fees are confirmed directly with the trek operator.',
    },
  },
  {
    id: 'DEMO-ADV-003',
    slug: 'demo-tarkarli-reef-watersports-malvan',
    isDemo: true,
    domain: 'adventure',
    subCategory: 'water-activity',
    name: {
      mr: 'तार्कर्ली रीफ स्कुबा डायव्हिंग व वॉटर स्पोर्ट्स, मालवण (नमुना नोंद)',
      hi: 'तार्कर्ली रीफ स्कूबा डाइविंग व वॉटर स्पोर्ट्स, मालवण (नमूना प्रविष्टि)',
      en: 'Tarkarli Reef Scuba Diving & Water Sports, Malvan (Demo Listing)',
    },
    category: 'adventure-experiences',
    region: 'konkan',
    district: 'sindhudurg',
    talukaSlug: 'malvan',
    destinationSlugs: ['tarkarli-sindhudurg-konkan'],
    location: {
      mr: 'तार्कर्ली – देवबाग किनारा, मालवण, जि. सिंधुदुर्ग',
      hi: 'तार्कर्ली – देवबाग तट, मालवण, जिला सिंधुदुर्ग',
      en: 'Tarkarli – Devbag Beachfront, Malvan, Sindhudurg',
    },
    planTier: 'premium',
    coverImage: IMAGES.konkanCoast,
    galleryImages: [
      {
        src: IMAGES.konkanCoast,
        caption: { mr: 'तार्कर्ली व मालवण समुद्रकिनारा जलक्रीडा (नमुना)', hi: 'तार्कर्ली व मालवण समुद्री जलक्रीड़ा (नमूना)', en: 'Tarkarli & Malvan coastline water activities (Sample)' },
      },
    ],
    shortSummary: {
      mr: 'तार्कर्ली व मालवण किनाऱ्यावरील स्कुबा डायव्हिंग, स्नॉर्कलिंग, पॅरासेलिंग आणि जेट स्कीचा प्रीमियम नमुना.',
      hi: 'तार्कर्ली और मालवण तट पर स्कूबा डाइविंग, स्नॉर्कलिंग, पैरासेलिंग और जेट स्की का प्रीमियम नमूना।',
      en: 'Premium Konkan water-activity sample listing featuring guided scuba diving, snorkeling, parasailing, and jet-ski sessions at Tarkarli.',
    },
    description: {
      mr: 'सिंधुदुर्ग किल्ल्याजवळील स्वच्छ समुद्रातील स्कुबा डायव्हिंग व जलक्रीडा सेवांसाठी तयार केलेली प्रीमियम नमुना प्रोफाइल.',
      hi: 'सिंधुदुर्ग और तार्कर्ली के स्वच्छ समुद्र में स्कूबा डाइविंग व वॉटर स्पोर्ट्स अनुभवों की प्रीमियम नमूना प्रोफाइल।',
      en: 'Premium demonstration listing for coastal water sports operators in Malvan and Tarkarli, highlighting trained dive guides, timings, and marine safety gear.',
    },
    activityTypes: [
      { mr: 'सिंधुदुर्ग किल्ल्याजवळ स्कुबा डायव्हिंग', hi: 'सिंधुदुर्ग के पास स्कूबा डाइविंग', en: 'Guided Scuba Diving near Sindhudurg' },
      { mr: 'पॅरासेलिंग व जेट स्की राईड', hi: 'पैरासेलिंग व जेट स्की राइड', en: 'Parasailing & Jet Ski Rides' },
      { mr: 'बनाना बोट, बंपर राईड व स्नॉर्कलिंग', hi: 'बनाना बोट, बंपर राइड व स्नॉर्कलिंग', en: 'Banana Boat, Bumper Ride & Snorkeling' },
    ],
    adventureActivities: [
      {
        id: 'adv-tarkarli-scuba',
        title: {
          mr: 'सिंधुदुर्ग किल्ल्याजवळ मार्गदर्शित स्कुबा डायव्हिंग',
          hi: 'सिंधुदुर्ग के पास गाइडेड स्कूबा डाइविंग',
          en: 'Guided Scuba Diving near Sindhudurg Fort',
        },
        image: '/src/assets/images/tarkarli_scuba_diving_1796920166949.jpg',
        safetyNote: {
          mr: 'प्रत्येक सहभागीसोबत १-ऑन-१ प्रमाणित इन्स्ट्रक्टर, सॅनिटाइज्ड रेग्युलेटर आणि पाण्यापूर्वी १० मिनिटांचे ब्रीथिंग प्रशिक्षण. दमा किंवा हृदयविकार असल्यास डॉक्टरांचा सल्ला आवश्यक.',
          hi: 'प्रत्येक प्रतिभागी के साथ 1-ऑन-1 प्रमाणित इंस्ट्रक्टर, सैनिटाइज़्ड उपकरण और 10 मिनट की ब्रीथिंग ट्रेनिंग। अस्थमा या हृदय रोगियों हेतु डॉक्टर सलाह आवश्यक।',
          en: '1-on-1 certified dive instructor, sanitized regulator, and mandatory 10-minute shallow breathing briefing. Medical clearance required for asthma or heart conditions.',
        },
      },
      {
        id: 'adv-tarkarli-watersports',
        title: {
          mr: 'तार्कर्ली पॅरासेलिंग, जेट स्की व वॉटर स्पोर्ट्स',
          hi: 'तार्कर्ली पैरासेलिंग, जेट स्की व वॉटर स्पोर्ट्स',
          en: 'Tarkarli Parasailing, Jet Ski & Water Sports',
        },
        image: '/src/assets/images/konkan_water_sports_1796920167225.jpg',
        safetyNote: {
          mr: 'सर्व राईड्ससाठी प्रमाणित लाइफ जॅकेट व सुरक्षा हार्नेस अनिवार्य. जोरदार वारा किंवा खवळलेल्या समुद्रात जलक्रीडा तात्काळ थांबवल्या जातात.',
          hi: 'सभी राइड्स के लिए प्रमाणित लाइफ जैकेट और सेफ्टी हार्नेस अनिवार्य। तेज़ हवा या ऊँची लहरों की स्थिति में गतिविधियाँ तुरंत रोक दी जाती हैं।',
          en: 'Certified life jackets and inspected harnesses are mandatory on all rides. Water sports pause immediately during high winds or rough sea tides.',
        },
      },
    ],
    activityDuration: {
      mr: '२ ते ३ तास (स्कुबा प्रशिक्षण + १५–२० मिनिटे पाण्याखाली अनुभव + वॉटर स्पोर्ट्स कॉम्बो)',
      hi: '2 से 3 घंटे (प्रशिक्षण + 15–20 मिनट अंडरवॉटर डाइव + वॉटर स्पोर्ट्स कॉम्बो)',
      en: '2 to 3 Hours (Briefing + 15–20 min underwater dive + water sports combo)',
    },
    approxPricing: {
      mr: '₹1,200 – ₹2,400 प्रति व्यक्ती (अंदाजे नमुना · व्हिडिओसह)',
      hi: '₹1,200 – ₹2,400 प्रति व्यक्ति (अनुमानित नमूना · वीडियो सहित)',
      en: '₹1,200 – ₹2,400 per person (Approx. sample · incl. underwater video)',
    },
    availableDatesAndTimings: {
      mr: 'ऑक्टोबर ते मे · दररोज सकाळी ८:३० ते दुपारी ३:३० (समुद्रस्थितीनुसार)',
      hi: 'अक्टूबर से मई · प्रतिदिन सुबह 8:30 से दोपहर 3:30 (समुद्र स्थिति के अनुसार)',
      en: 'October to May · Daily 8:30 AM – 3:30 PM (Subject to sea & tide conditions)',
    },
    ageAndFitnessRequirements: {
      mr: 'वय १० ते ५५ वर्षे · पोहणे येणे आवश्यक नाही · हृदयविकार, दमा किंवा नुकत्याच शस्त्रक्रियेनंतर सल्ला आवश्यक',
      hi: 'आयु 10 से 55 वर्ष · तैरना आना आवश्यक नहीं · अस्थमा या हृदय रोगियों हेतु डॉक्टर सलाह आवश्यक',
      en: 'Ages 10–55 · Non-swimmers welcome with 1-on-1 instructor; medical clearance needed for asthma/heart conditions',
    },
    adventureInclusions: [
      { mr: '१-ऑन-१ प्रमाणित स्कुबा इन्स्ट्रक्टर', hi: '1-ऑन-1 प्रमाणित स्कूबा इंस्ट्रक्टर', en: '1-on-1 Certified Scuba Instructor' },
      { mr: 'संपूर्ण डायव्हिंग गियर, लाइफ जॅकेट व बोट ट्रान्सफर', hi: 'संपूर्ण डाइविंग गियर, लाइफ जैकेट व बोट ट्रांसफर', en: 'Full Diving Gear, Life Jacket & Boat Transfer' },
      { mr: 'पाण्याखालील गो-प्रो फोटो व व्हिडिओ', hi: 'अंडरवॉटर गो-प्रो फोटो व वीडियो', en: 'Underwater GoPro Photos & Video Clip' },
    ],
    safetyInformation: {
      mr: 'सर्व बोटी व उपकरणे सागरी सुरक्षा नियमांनुसार तपासलेली असतात. प्रत्येक सहभागीला पाण्यात उतरण्यापूर्वी १० मिनिटांचे ब्रीथिंग प्रशिक्षण व लाइफ जॅकेट दिले जाते.',
      hi: 'सभी नौकाएँ और उपकरण समुद्री सुरक्षा मानकों के अनुसार जाँचे जाते हैं। डाइव से पहले 10 मिनट का प्रशिक्षण और लाइफ जैकेट अनिवार्य है।',
      en: 'Coast-compliant boats, sanitized regulators, mandatory 10-minute shallow-water breathing briefing, and life jackets for every participant.',
    },
    services: [
      { mr: 'तार्कर्ली स्कुबा डायव्हिंग व अंडरवॉटर व्हिडिओ (नमुना)', hi: 'तार्कर्ली स्कूबा डाइविंग व वीडियो (नमूना)', en: 'Tarkarli scuba diving with underwater video (Sample)' },
      { mr: 'पॅरासेलिंग, जेट स्की व बोट राईड्स (नमुना)', hi: 'पैरासेलिंग, जेट स्की व बोट राइड्स (नमूना)', en: 'Parasailing, jet ski & boat rides (Sample)' },
    ],
    highlights: [
      { mr: 'सिंधुदुर्ग किल्ला व तार्कर्ली बीच जवळ', hi: 'सिंधुदुर्ग किला व तार्कर्ली बीच के पास', en: 'Near Sindhudurg Fort & Tarkarli Beach' },
    ],
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tarkarli+Beach+Malvan+Sindhudurg',
    contactDisplay: {
      phonePlaceholder: '+91 98220 10013 (Demo)',
      whatsappNumber: '919822010013',
      ownerEmail: 'tarkarli.watersports.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '@sample_tarkarli_reef',
    },
    sampleTariffNote: {
      mr: 'नमुना नोंद — प्रत्यक्ष दर व वेळा समुद्राच्या स्थितीनुसार ऑपरेटरकडून कळतील.',
      hi: 'नमूना प्रविष्टि — वास्तविक दरें और समय ऑपरेटर द्वारा पुष्टि किए जाएँगे।',
      en: 'Demo listing — live rates and slots are confirmed directly with the marine operator.',
    },
  },

  // =========================================================================
  // TRAVEL SERVICES & TOUR PACKAGES (STRICTLY DEMO / SAMPLE PREVIEWS)
  // =========================================================================
  {
    id: 'DEMO-TRV-001',
    slug: 'demo-nashik-sahyadri-cabs',
    isDemo: true,
    domain: 'travel',
    subCategory: 'local-taxi',
    name: {
      mr: 'सह्याद्री लोकल टॅक्सी सेवा, नाशिक (नमुना नोंद)',
      hi: 'सह्याद्रि लोकल टैक्सी सेवा, नाशिक (नमूना प्रविष्टि)',
      en: 'Sahyadri Local Cab Service, Nashik (Demo Listing)',
    },
    category: 'taxi-travel-services',
    region: 'north-maharashtra',
    district: 'nashik',
    location: {
      mr: 'नाशिक · त्र्यंबकेश्वर · सिन्नर मार्ग',
      hi: 'नाशिक · त्र्यंबकेश्वर · सिन्नर मार्ग',
      en: 'Nashik · Trimbakeshwar · Sinnar Corridor',
    },
    planTier: 'standard',
    coverImage: IMAGES.gondeshwarTemple,
    galleryImages: [
      {
        src: IMAGES.gondeshwarTemple,
        caption: { mr: 'सिन्नर व नाशिक वारसा मार्ग (नमुना)', hi: 'सिन्नर और नाशिक विरासत मार्ग (नमूना)', en: 'Nashik–Sinnar heritage driving route (Sample)' },
      },
      {
        src: IMAGES.nandurMadhmeshwar,
        caption: { mr: 'निफाड व नांदूर मधमेश्वर मार्ग (नमुना)', hi: 'निफाड और नांदूर मधमेश्वर मार्ग (नमूना)', en: 'Niphad & Nandur Madhmeshwar morning route (Sample)' },
      },
    ],
    shortSummary: {
      mr: 'नाशिक, त्र्यंबकेश्वर, अंजनेरी, सिन्नर व नांदूर मधमेश्वर मार्गासाठी स्वतंत्र टॅक्सी सेवा प्रोफाइलचा नमुना.',
      hi: 'नाशिक, त्र्यंबकेश्वर, सिन्नर और नांदूर मधमेश्वर मार्ग हेतु स्वतंत्र टैक्सी सेवा का नमूना।',
      en: 'Sample listing for independent cab operators serving Nashik sightseeing, temple visits, and railway transfers.',
    },
    description: {
      mr: 'ही नमुना प्रवास सेवा नोंद आहे. भटकंती एक्सप्रेस स्वतः टॅक्सी सेवा चालवत नाही; प्रवासी थेट स्वतंत्र वाहन ऑपरेटरशी संवाद साधतील.',
      hi: 'यह एक नमूना यात्रा सेवा प्रविष्टि है। भटकंती एक्सप्रेस स्वयं वाहन सेवा संचालित नहीं करता; यात्री सीधे स्वतंत्र ऑपरेटर से संपर्क करते हैं।',
      en: 'Demonstration transport listing. Bhatkanti Express does not own or dispatch vehicles; visitors enquire directly with independent local operators.',
    },
    services: [
      { mr: 'नाशिक – त्र्यंबकेश्वर – अंजनेरी एकदिवसीय प्रवास (नमुना)', hi: 'नाशिक – त्र्यंबकेश्वर – अंजनेरी डे ट्रिप (नमूना)', en: 'Nashik–Trimbakeshwar–Anjaneri day circuit (Sample)' },
      { mr: 'सिन्नर गोंदेश्वर व नांदूर मधमेश्वर मार्ग (नमुना)', hi: 'गोंदेश्वर व नांदूर मधमेश्वर मार्ग (नमूना)', en: 'Gondeshwar & Nandur Madhmeshwar route (Sample)' },
      { mr: 'नाशिक रोड रेल्वे स्थानक व ओझर विमानतळ पिकअप (नमुना)', hi: 'रेलवे स्टेशन व एयरपोर्ट ट्रांसफर (नमूना)', en: 'Nashik Road rail & Ozar airport transfers (Sample)' },
    ],
    highlights: [
      { mr: 'नाशिक जिल्हा मार्ग (नमुना)', hi: 'नाशिक जिला कॉरिडोर (नमूना)', en: 'Nashik district corridor (Sample)' },
      { mr: 'थेट ऑपरेटरशी संवाद', hi: 'सीधे ऑपरेटर से संवाद', en: 'Direct operator enquiry' },
    ],
    pickupHubs: {
      mr: 'नाशिक रोड रेल्वे स्थानक · सीबीएस · पंचवटी · ओझर विमानतळ (नमुना)',
      hi: 'नाशिक रोड स्टेशन · सीबीएस · पंचवटी · ओझर एयरपोर्ट (नमूना)',
      en: 'Nashik Road Station · CBS · Panchavati · Ozar Airport (Sample)',
    },
    availableVehicles: [
      {
        id: 'veh-sedan-dzire',
        image: IMAGES.vehicleAcSedan,
        name: { mr: 'सेडान (डिझायर / इटियॉस वर्गवारी — नमुना)', hi: 'सेडान (डिजायर / इटियोस श्रेणी — नमूना)', en: 'AC Sedan (Dzire / Etios Class — Sample)' },
        category: { mr: '४ आसनी सेडान', hi: '४ सीटर सेडान', en: '4-Seater Sedan' },
        seating: { mr: '४ प्रवासी + चालक', hi: '४ यात्री + चालक', en: '4 Passengers + Driver' },
        acType: { mr: 'एसी (AC)', hi: 'एसी (AC)', en: 'Air Conditioned' },
        luggageNote: { mr: '२ मध्यम बॅगा + २ हँडबॅग', hi: '२ मध्यम बैग + २ हैंडबैग', en: '2 Medium Bags + 2 Cabin Bags' },
        bestFor: { mr: 'जोडपी व लहान कुटुंबासाठी पंचवटी–त्र्यंबकेश्वर दर्शन', hi: 'छोटे परिवार के लिए नाशिक–त्र्यंबकेश्वर दर्शन', en: 'Couples & small families for Nashik–Trimbak circuit' },
        sampleRateNote: { mr: 'नमुना — अंतरानुसार थेट दर विचारा', hi: 'नमूना — दूरी अनुसार सीधे दरें पूछें', en: 'Sample — confirm per-km/day quote directly' },
      },
      {
        id: 'veh-suv-ertiga-innova',
        image: IMAGES.vehicleAcSuv,
        name: { mr: 'एसयूव्ही (अर्टिगा / इनोव्हा क्रिस्टा — नमुना)', hi: 'एसयूवी (अर्टिगा / इनोवा क्रिस्टा — नमूना)', en: 'AC SUV (Ertiga / Innova Crysta — Sample)' },
        category: { mr: '६ ते ७ आसनी एसयूव्ही', hi: '६ से ७ सीटर एसयूवी', en: '6–7 Seater SUV' },
        seating: { mr: '६ ते ७ प्रवासी + चालक', hi: '६ से ७ यात्री + चालक', en: '6–7 Passengers + Driver' },
        acType: { mr: 'ड्युअल एसी (Dual AC)', hi: 'ड्युअल एसी (Dual AC)', en: 'Dual-Zone AC' },
        luggageNote: { mr: '४ बॅगा (कॅरियरसह)', hi: '४ बैग (रूफ कैरियर सहित)', en: '4 Bags (with roof carrier)' },
        bestFor: { mr: 'कुटुंब सहली, सिन्नर गोंदेश्वर व अंजनेरी–इगतपुरी घाट प्रवास', hi: 'परिवार यात्राएँ व इगतपुरी घाट मार्ग', en: 'Families & comfortable ghat drives to Igatpuri & Sinnar' },
        sampleRateNote: { mr: 'नमुना — टोल व पार्किंग स्वतंत्र', hi: 'नमूना — टोल व पार्किंग अतिरिक्त', en: 'Sample — toll & parking as actuals' },
      },
      {
        id: 'veh-tempo-17',
        image: IMAGES.vehicleTempoTraveller,
        name: { mr: 'टेम्पो ट्रॅव्हलर (१३ / १७ आसनी — नमुना)', hi: 'टेम्पो ट्रैवलर (१३ / १७ सीटर — नमूना)', en: 'Tempo Traveller (13 / 17 Seater — Sample)' },
        category: { mr: 'समूह प्रवास वाहन', hi: 'समूह यात्रा वाहन', en: 'Group Coach' },
        seating: { mr: '१३ ते १७ प्रवासी + चालक', hi: '१३ से १७ यात्री + चालक', en: '13–17 Passengers + Driver' },
        acType: { mr: 'एसी पुशबॅक सीट्स', hi: 'एसी पुशबैक सीट्स', en: 'AC Pushback Seats' },
        luggageNote: { mr: 'मोठे ग्रुप लगेज बूथ', hi: 'बड़ा लगेज स्पेस', en: 'Dedicated group luggage bay' },
        bestFor: { mr: 'मोठे कुटुंब, ज्येष्ठ नागरिक गट आणि मंदिर दर्शन सहली', hi: 'बड़े परिवार और तीर्थ यात्रा समूह', en: 'Large families, senior groups & heritage circuits' },
        sampleRateNote: { mr: 'नमुना — ऑपरेटरकडून लेखी कोटेशन घ्या', hi: 'नमूना — सीधे ऑपरेटर से कोटेशन लें', en: 'Sample — confirm written quote with operator' },
      },
    ],
    inclusionsAndTollNote: {
      mr: 'टोल, राज्य कर, पार्किंग आणि रात्रीचा चालक भत्ता याबाबत प्रवासापूर्वी थेट स्वतंत्र ऑपरेटरशी स्पष्टता करून घ्यावी.',
      hi: 'टोल, पार्किंग, राज्य कर और चालक भत्ता यात्रा से पहले सीधे ऑपरेटर से स्पष्ट कर लें।',
      en: 'Always confirm toll charges, parking, state permits, and driver night allowance directly with the independent operator before departure.',
    },
    contactDisplay: {
      phonePlaceholder: '+91 98220 10006 (Demo)',
      whatsappNumber: '919822010006',
      ownerEmail: 'nashik.sahyadri.cabs.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '@sample_nashik_cabs',
    },
    sampleTariffNote: {
      mr: 'नमुना नोंद — अंतर व वाहन प्रकारानुसार भाडे थेट ऑपरेटरकडून ठरवले जाईल.',
      hi: 'नमूना — दूरी और वाहन के अनुसार किराया सीधे ऑपरेटर तय करेगा।',
      en: 'Sample listing — exact km fares are quoted directly by the independent transport provider.',
    },
  },
  {
    id: 'DEMO-TRV-002',
    slug: 'demo-mumbai-pune-nashik-outstation-travel',
    isDemo: true,
    domain: 'travel',
    subCategory: 'outstation-cab',
    name: {
      mr: 'सह्याद्री महामार्ग इंटरसिटी कॅब्स (नमुना नोंद)',
      hi: 'सह्याद्रि हाईवे इंटरसिटी कैब्स (नमूना प्रविष्टि)',
      en: 'Sahyadri Highway Intercity Cabs (Demo Listing)',
    },
    category: 'taxi-travel-services',
    region: 'pune-region',
    district: 'pune',
    location: {
      mr: 'मुंबई · पुणे · नाशिक · इगतपुरी महामार्ग',
      hi: 'मुंबई · पुणे · नाशिक · इगतपुरी मार्ग',
      en: 'Mumbai · Pune · Nashik · Igatpuri Corridor',
    },
    planTier: 'basic',
    coverImage: IMAGES.sahyadriFort,
    galleryImages: [
      {
        src: IMAGES.sahyadriFort,
        caption: { mr: 'पुणे-रायगड व सह्याद्री घाट प्रवास (नमुना)', hi: 'पुणे-रायगढ़ व सह्याद्रि घाट मार्ग (नमूना)', en: 'Sahyadri intercity highway corridor context (Sample)' },
      },
    ],
    shortSummary: {
      mr: 'मुंबई, पुणे आणि नाशिकदरम्यान आंतरशहर प्रवास करणाऱ्या स्वतंत्र ट्रॅव्हल ऑपरेटर्ससाठी नमुना प्रोफाइल.',
      hi: 'मुंबई, पुणे और नाशिक के बीच इंटरसिटी कैब सेवा का नमूना प्रोफाइल।',
      en: 'Sample intercity transport profile for independent operators covering Mumbai–Igatpuri–Nashik and Pune–Nashik routes.',
    },
    description: {
      mr: 'ही नमुना आंतरशहर टॅक्सी नोंद आहे. प्रत्यक्ष सेवेच्या शर्ती, टोल व दर थेट स्वतंत्र वाहतूकदाराकडून निश्चित होतात.',
      hi: 'यह केवल एक नमूना इंटरसिटी कैब सूची है। किराया और शर्तें सीधे स्वतंत्र प्रदाता द्वारा तय होती हैं।',
      en: 'Sample preview illustrating intercity cab listings. Bhatkanti Express neither dispatches vehicles nor guarantees fares.',
    },
    services: [
      { mr: 'मुंबई – इगतपुरी – नाशिक महामार्ग सेवा (नमुना)', hi: 'मुंबई – इगतपुरी – नाशिक मार्ग (नमूना)', en: 'Mumbai–Igatpuri–Nashik highway transfers (Sample)' },
      { mr: 'पुणे – संगमनेर – सिन्नर – नाशिक मार्ग (नमुना)', hi: 'पुणे – सिन्नर – नाशिक मार्ग (नमूना)', en: 'Pune–Sinnar–Nashik route (Sample)' },
    ],
    highlights: [
      { mr: 'आंतरशहर प्रवास (नमुना)', hi: 'इंटरसिटी कॉरिडोर (नमूना)', en: 'Intercity highway routes (Sample)' },
      { mr: '०% बुकिंग कमिशन', hi: '०% कमीशन', en: '0% booking commission' },
    ],
    pickupHubs: {
      mr: 'मुंबई विमानतळ · ठाणे · पुणे स्टेशन · नाशिक शहर (नमुना)',
      hi: 'मुंबई एयरपोर्ट · ठाणे · पुणे स्टेशन · नाशिक (नमूना)',
      en: 'Mumbai Airport · Thane · Pune Station · Nashik (Sample)',
    },
    availableVehicles: [
      {
        id: 'veh-highway-sedan',
        image: IMAGES.vehicleAcSedan,
        name: { mr: 'हायवे एसी सेडान (नमुना)', hi: 'हाईवे एसी सेडान (नमूना)', en: 'Highway AC Sedan (Sample)' },
        category: { mr: '४ आसनी सेडान', hi: '४ सीटर सेडान', en: '4-Seater Sedan' },
        seating: { mr: '४ प्रवासी', hi: '४ यात्री', en: '4 Passengers' },
        acType: { mr: 'एसी (AC)', hi: 'एसी (AC)', en: 'Air Conditioned' },
        luggageNote: { mr: '३ ट्रॉली बॅगा', hi: '३ ट्रॉली बैग', en: '3 Trolley Bags' },
        bestFor: { mr: 'मुंबई–नाशिक किंवा पुणे–नाशिक एकतर्फी / परतीचा प्रवास', hi: 'मुंबई–नाशिक या पुणे–नाशिक इंटरसिटी यात्रा', en: 'Mumbai–Nashik & Pune–Nashik intercity transfers' },
        sampleRateNote: { mr: 'नमुना — थेट कॅब ऑपरेटर दर', hi: 'नमूना — सीधे ऑपरेटर दरें', en: 'Sample — direct operator tariff' },
      },
      {
        id: 'veh-highway-innova',
        image: IMAGES.vehicleAcSuv,
        name: { mr: 'इनोव्हा क्रिस्टा / हायक्रॉस (नमुना)', hi: 'इनोवा क्रिस्टा / हाइक्रॉस (नमूना)', en: 'Innova Crysta / Hycross Class (Sample)' },
        category: { mr: '६ ते ७ आसनी प्रीमियम एमपीव्ही', hi: '६ से ७ सीटर प्रीमियम एमपीवी', en: '6–7 Seater Premium MPV' },
        seating: { mr: '६ ते ७ प्रवासी', hi: '६ से ७ यात्री', en: '6–7 Passengers' },
        acType: { mr: 'क्लायमेट कंट्रोल एसी', hi: 'क्लाइमेट कंट्रोल एसी', en: 'Climate Control AC' },
        luggageNote: { mr: '४ ते ५ बॅगा', hi: '४ से ५ बैग', en: '4–5 Large Bags' },
        bestFor: { mr: 'लांब पल्ल्याचा कुटुंब व कॉर्पोरेट महामार्ग प्रवास', hi: 'लंबी दूरी की आरामदायक यात्रा', en: 'Long-distance highway & family travel' },
        sampleRateNote: { mr: 'नमुना — टोल व फास्टॅग प्रत्यक्षानुसार', hi: 'नमूना — टोल वास्तविक अनुसार', en: 'Sample — FASTag tolls at actuals' },
      },
    ],
    inclusionsAndTollNote: {
      mr: 'समृद्धी महामार्ग / मुंबई-पुणे एक्स्प्रेसवे टोल स्वतंत्र असतो. प्रवासापूर्वी ऑपरेटरकडून एकूण भाडे निश्चित करा.',
      hi: 'एक्सप्रेसवे टोल व पार्किंग शुल्क यात्रा से पहले सीधे ऑपरेटर से तय कर लें।',
      en: 'Expressway tolls and airport parking are usually billed at actuals; confirm total package fare directly with the provider.',
    },
    contactDisplay: {
      phonePlaceholder: '+91 98220 10007 (Demo)',
      whatsappNumber: '919822010007',
      ownerEmail: 'highway.outstation.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '@sample_highway_cabs',
    },
    sampleTariffNote: {
      mr: 'नमुना नोंद — प्रत्यक्ष दर लागू नाहीत.',
      hi: 'नमूना प्रविष्टि — कोई वास्तविक दर लागू नहीं।',
      en: 'Sample preview only — no live tariffs apply.',
    },
  },
  {
    id: 'DEMO-TRV-003',
    slug: 'demo-nashik-heritage-temple-circuit-package',
    isDemo: true,
    domain: 'travel',
    subCategory: 'heritage-package',
    name: {
      mr: 'नाशिक वारसा व मंदिर दर्शन पॅकेज (स्वतंत्र ऑपरेटर नमुना)',
      hi: 'नाशिक विरासत व मंदिर दर्शन पैकेज (स्वतंत्र ऑपरेटर नमूना)',
      en: 'Nashik Heritage & Temple Circuit (Demo Operator Package)',
    },
    category: 'tour-packages',
    region: 'north-maharashtra',
    district: 'nashik',
    location: {
      mr: 'पंचवटी · त्र्यंबकेश्वर · गोंदेश्वर · पांडवलेणी',
      hi: 'पंचवटी · त्र्यंबकेश्वर · गोंदेश्वर · पांडवलेणी',
      en: 'Panchavati · Trimbakeshwar · Gondeshwar · Pandavleni',
    },
    planTier: 'standard',
    coverImage: IMAGES.trimbakeshwarBrahmagiri,
    galleryImages: [
      {
        src: IMAGES.trimbakeshwarBrahmagiri,
        caption: { mr: 'त्र्यंबकेश्वर व ब्रह्मगिरी (नमुना आराखडा)', hi: 'त्र्यंबकेश्वर व ब्रह्मगिरि (नमूना रूपरेखा)', en: 'Trimbakeshwar stop in sample heritage itinerary' },
      },
      {
        src: IMAGES.gondeshwarTemple,
        caption: { mr: 'सिन्नरचे गोंदेश्वर मंदिर (नमुना आराखडा)', hi: 'सिन्नर का गोंदेश्वर मंदिर (नमूना रूपरेखा)', en: 'Gondeshwar Temple stop in sample itinerary' },
      },
    ],
    shortSummary: {
      mr: 'स्वतंत्र टूर ऑपरेटरचा २ दिवसांचा नाशिक वारसा पॅकेज नमुना — भटकंती एक्सप्रेस स्वतः टूर चालवत नाही.',
      hi: 'स्वतंत्र टूर ऑपरेटर के २ दिवसीय नाशिक विरासत पैकेज का नमूना पृष्ठ।',
      en: 'Sample 2-day Nashik heritage circuit showing how independent third-party tour operators will list itineraries.',
    },
    description: {
      mr: 'हा केवळ नमुना पॅकेज आराखडा आहे. भटकंती एक्सप्रेस कोणतीही सहल आयोजित करत नाही; भविष्यात नोंदणीकृत स्वतंत्र टूर ऑपरेटर्स त्यांची पॅकेजेस येथे सादर करतील.',
      hi: 'यह केवल एक नमूना टूर पैकेज प्रस्तुति है। भटकंती एक्सप्रेस स्वयं टूर संचालित नहीं करता।',
      en: 'Sample layout only. Bhatkanti Express does not organize or sell tour packages; independent licensed operators will list circuits via fixed subscriptions.',
    },
    services: [
      { mr: 'दिवस ०१: पंचवटी, पांडवलेणी व दादासाहेब फाळके स्मारक (नमुना)', hi: 'दिन ०१: पंचवटी, पांडवलेणी व फाल्के स्मारक (नमूना)', en: 'Day 01: Panchavati, Pandavleni & Phalke Smarak (Sample)' },
      { mr: 'दिवस ०२: अंजनेरी, त्र्यंबकेश्वर व सिन्नर गोंदेश्वर (नमुना)', hi: 'दिन ०२: अंजनेरी, त्र्यंबकेश्वर व गोंदेश्वर (नमूना)', en: 'Day 02: Anjaneri, Trimbakeshwar & Gondeshwar (Sample)' },
    ],
    highlights: [
      { mr: '२ दिवस / १ रात्र नमुना आराखडा', hi: '२ दिन / १ रात नमूना', en: '2 Days / 1 Night Sample Outline' },
      { mr: 'स्वतंत्र टूर ऑपरेटर (नमुना)', hi: 'स्वतंत्र टूर ऑपरेटर (नमूना)', en: 'Independent tour operator (Demo)' },
    ],
    pickupHubs: {
      mr: 'नाशिक शहर · नाशिक रोड रेल्वे स्थानक (नमुना)',
      hi: 'नाशिक शहर · नाशिक रोड स्टेशन (नमूना)',
      en: 'Nashik City · Nashik Road Railway Station (Sample)',
    },
    availableVehicles: [
      {
        id: 'veh-pkg-sedan',
        image: IMAGES.vehicleAcSedan,
        name: { mr: 'खाजगी एसी सेडान (२–४ प्रवासी)', hi: 'प्राइवेट एसी सेडान (२–४ यात्री)', en: 'Private AC Sedan (2–4 Travelers)' },
        category: { mr: 'सेडान पॅकेज वाहन', hi: 'सेडान पैकेज वाहन', en: 'Private Sedan Option' },
        seating: { mr: '२ ते ४ प्रवासी', hi: '२ से ४ यात्री', en: '2 to 4 Travelers' },
        acType: { mr: 'एसी (AC)', hi: 'एसी (AC)', en: 'Air Conditioned' },
        luggageNote: { mr: '२ ट्रॉली बॅगा', hi: '२ ट्रॉली बैग', en: '2 Trolley Bags' },
        bestFor: { mr: 'लहान कुटुंबासाठी खासगी मंदिर व वारसा सहल', hi: 'छोटे परिवार के लिए निजी दर्शन यात्रा', en: 'Private family temple & heritage circuit' },
        sampleRateNote: { mr: 'नमुना पॅकेज वाहन पर्याय', hi: 'नमूना पैकेज वाहन विकल्प', en: 'Sample package vehicle option' },
      },
      {
        id: 'veh-pkg-innova',
        image: IMAGES.vehicleAcSuv,
        name: { mr: 'एसी इनोव्हा / अर्टिगा (५–७ प्रवासी)', hi: 'एसी इनोवा / अर्टिगा (५–७ यात्री)', en: 'AC Innova / Ertiga (5–7 Travelers)' },
        category: { mr: 'एसयूव्ही पॅकेज वाहन', hi: 'एसयूवी पैकेज वाहन', en: 'Private SUV Option' },
        seating: { mr: '५ ते ७ प्रवासी', hi: '५ से ७ यात्री', en: '5 to 7 Travelers' },
        acType: { mr: 'एसी (AC)', hi: 'एसी (AC)', en: 'Air Conditioned' },
        luggageNote: { mr: '४ ट्रॉली बॅगा', hi: '४ ट्रॉली बैग', en: '4 Trolley Bags' },
        bestFor: { mr: 'संयुक्त कुटुंबासाठी आरामदायी २ दिवसीय फेरी', hi: 'संयुक्त परिवार के लिए २ दिवसीय यात्रा', en: 'Extended family 2-day Nashik sightseeing' },
        sampleRateNote: { mr: 'नमुना पॅकेज वाहन पर्याय', hi: 'नमूना पैकेज वाहन विकल्प', en: 'Sample package vehicle option' },
      },
      {
        id: 'veh-pkg-traveller',
        image: IMAGES.vehicleTempoTraveller,
        name: { mr: 'एसी टेम्पो ट्रॅव्हलर (१२–१७ प्रवासी)', hi: 'एसी टेम्पो ट्रैवलर (१२–१७ यात्री)', en: 'AC Tempo Traveller (12–17 Travelers)' },
        category: { mr: 'समूह सहल वाहन', hi: 'ग्रुप टूर वाहन', en: 'Group Tour Coach' },
        seating: { mr: '१२ ते १७ प्रवासी', hi: '१२ से १७ यात्री', en: '12 to 17 Travelers' },
        acType: { mr: 'एसी पुशबॅक', hi: 'एसी पुशबैक', en: 'AC Pushback' },
        luggageNote: { mr: 'संपूर्ण गटाचे साहित्य', hi: 'ग्रुप लगेज स्पेस', en: 'Full group luggage storage' },
        bestFor: { mr: 'मित्रपरिवार व ज्येष्ठ नागरिक गट सहली', hi: 'बड़े समूह और परिवार टूर', en: 'Group pilgrimages & heritage outings' },
        sampleRateNote: { mr: 'नमुना — कोणतेही प्रत्यक्ष बुकिंग नाही', hi: 'नमूना — लाइव बुकिंग नहीं', en: 'Sample — no live booking tariffs' },
      },
    ],
    inclusionsAndTollNote: {
      mr: 'भटकंती एक्सप्रेस स्वतः सहल आयोजित करत नाही. वाहन, निवास, मंदिर प्रवेश किंवा मार्गदर्शक समाविष्ट आहेत का याची खात्री थेट स्वतंत्र टूर ऑपरेटरकडे करावी.',
      hi: 'भटकंती एक्सप्रेस स्वयं टूर नहीं चलाता। वाहन, होटल और प्रवेश शुल्क की शर्तें सीधे स्वतंत्र ऑपरेटर से पुष्टि करें।',
      en: 'Bhatkanti Express does not organize tours. Verify vehicle inclusions, hotel stays, and exclusions directly with the independent tour operator.',
    },
    contactDisplay: {
      phonePlaceholder: '+91 98220 10008 (Demo)',
      whatsappNumber: '919822010008',
      ownerEmail: 'nashik.heritage.tours.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '@sample_nashik_tours',
    },
    sampleTariffNote: {
      mr: 'नमुना पॅकेज — कोणतेही शुल्क किंवा बुकिंग उपलब्ध नाही.',
      hi: 'नमूना पैकेज — कोई वास्तविक शुल्क या बुकिंग उपलब्ध नहीं है।',
      en: 'Sample demonstration only — no live package pricing or bookings.',
    },
  },
  {
    id: 'DEMO-TRV-004',
    slug: 'demo-konkan-heritage-circuits',
    isDemo: true,
    domain: 'travel',
    subCategory: 'coastal-package',
    name: {
      mr: 'कोकण किनारा व जलदुर्ग पॅकेज (स्वतंत्र ऑपरेटर नमुना)',
      hi: 'कोंकण तट व जलदुर्ग पैकेज (स्वतंत्र ऑपरेटर नमूना)',
      en: 'Konkan Coastal & Sea-Fort Circuit (Demo Package)',
    },
    category: 'tour-packages',
    region: 'konkan',
    district: 'sindhudurg',
    location: {
      mr: 'मालवण · सिंधुदुर्ग · तारकर्ली, कोकण',
      hi: 'मालवण · सिंधुदुर्ग · तारकर्ली, कोंकण',
      en: 'Malvan · Sindhudurg · Tarkarli, Konkan',
    },
    planTier: 'premium',
    coverImage: IMAGES.konkanCoast,
    galleryImages: [
      {
        src: IMAGES.konkanCoast,
        caption: { mr: 'सिंधुदुर्ग व तारकर्ली किनारा (नमुना)', hi: 'सिंधुदुर्ग व तारकर्ली तट (नमूना)', en: 'Sindhudurg coast sample itinerary view' },
      },
    ],
    shortSummary: {
      mr: 'स्वतंत्र टूर ऑपरेटर्सचे कोकण पॅकेज कसे दिसेल याचे प्रात्यक्षिक — भटकंती एक्सप्रेस स्वतः टूर चालवत नाही.',
      hi: 'स्वतंत्र टूर ऑपरेटर का कोंकण पैकेज पृष्ठ — भटकंती एक्सप्रेस स्वयं टूर संचालित नहीं करता।',
      en: 'Sample coastal circuit layout illustrating how independent Konkan tour operators will showcase itineraries.',
    },
    description: {
      mr: 'हा केवळ नमुना पॅकेज लेआउट आहे. भविष्यातील निर्देशिकेत स्वतंत्र नोंदणीकृत टूर ऑपरेटर्स त्यांच्या सहलींचे वेळापत्रक येथे दाखवू शकतील.',
      hi: 'यह केवल एक नमूना टूर पैकेज प्रस्तुति है। भविष्य में पंजीकृत स्वतंत्र ऑपरेटर अपने कार्यक्रम यहाँ साझा करेंगे।',
      en: 'Sample preview only. Independent regional operators will list coastal circuits here; travelers deal directly with the operator.',
    },
    services: [
      { mr: 'सिंधुदुर्ग जलदुर्ग व मालवण वारसा फेरी (नमुना)', hi: 'सिंधुदुर्ग किला व मालवण भ्रमण (नमूना)', en: 'Sindhudurg sea-fort & Malvan circuit (Sample)' },
      { mr: 'तारकर्ली किनारा व देवबाग संगम दर्शन (नमुना)', hi: 'तारकर्ली तट व देवबाग संगम (नमूना)', en: 'Tarkarli beach & Devbag backwaters (Sample)' },
    ],
    highlights: [
      { mr: '३ दिवस / २ रात्री नमुना आराखडा', hi: '३ दिन / २ रात नमूना', en: '3 Days / 2 Nights Sample Outline' },
      { mr: 'स्वतंत्र ऑपरेटर चौकशी', hi: 'सीधे ऑपरेटर से पूछताछ', en: 'Direct operator enquiry' },
    ],
    pickupHubs: {
      mr: 'कुडाळ / कणकवली कोकण रेल्वे स्थानक · पुणे · मुंबई (नमुना)',
      hi: 'कुडाल / कणकवली स्टेशन · पुणे · मुंबई (नमूना)',
      en: 'Kudal / Kankavli Konkan Rail Station · Pune · Mumbai (Sample)',
    },
    availableVehicles: [
      {
        id: 'veh-konkan-suv',
        image: IMAGES.vehicleAcSuv,
        name: { mr: 'एसी एसयूव्ही (इनोव्हा / अर्टिगा — कोकण घाट)', hi: 'एसी एसयूवी (इनोवा / अर्टिगा — कोंकण घाट)', en: 'AC SUV (Innova / Ertiga — Konkan Ghats)' },
        category: { mr: '६ ते ७ आसनी एसयूव्ही', hi: '६–७ सीटर एसयूवी', en: '6–7 Seater SUV' },
        seating: { mr: '६ ते ७ प्रवासी', hi: '६ से ७ यात्री', en: '6–7 Passengers' },
        acType: { mr: 'एसी (AC)', hi: 'एसी (AC)', en: 'Air Conditioned' },
        luggageNote: { mr: '४ मध्यम बॅगा', hi: '४ बैग', en: '4 Medium Bags' },
        bestFor: { mr: 'आंबोली / फोंडा घाट व किनारी रस्त्यांसाठी आरामदायी', hi: 'कोंकण घाट व तटीय मार्गों के लिए उपयुक्त', en: 'Ideal for Konkan ghats & coastal village lanes' },
        sampleRateNote: { mr: 'नमुना कोकण पॅकेज वाहन', hi: 'नमूना कोंकण वाहन विकल्प', en: 'Sample Konkan circuit vehicle' },
      },
      {
        id: 'veh-konkan-urbania',
        image: IMAGES.vehicleTempoTraveller,
        name: { mr: 'लक्झरी अर्बानिया / टेम्पो ट्रॅव्हलर (१२–१७ आसनी)', hi: 'लग्जरी अर्बानिया / टेम्पो ट्रैवलर (१२–१७ सीटर)', en: 'Luxury Urbania / Tempo Traveller (12–17 Seater)' },
        category: { mr: 'समूह कोकण सहल वाहन', hi: 'समूह कोंकण टूर कोच', en: 'Group Coastal Coach' },
        seating: { mr: '१२ ते १७ प्रवासी', hi: '१२ से १७ यात्री', en: '12–17 Passengers' },
        acType: { mr: 'प्रीमियम एसी', hi: 'प्रीमियम एसी', en: 'Premium AC' },
        luggageNote: { mr: 'मोठे लगेज कंपार्टमेंट', hi: 'विस्तृत लगेज स्पेस', en: 'Large luggage compartment' },
        bestFor: { mr: 'कुटुंब व मित्रमंडळींच्या ३ दिवसीय कोकण सहलीसाठी', hi: 'बड़े परिवारों की ३ दिवसीय कोंकण यात्रा', en: 'Extended family & group coastal road trips' },
        sampleRateNote: { mr: 'नमुना — बोट फेरी तिकीट स्वतंत्र', hi: 'नमूना — बोट टिकट अतिरिक्त', en: 'Sample — island boat ferry separate' },
      },
    ],
    inclusionsAndTollNote: {
      mr: 'सिंधुदुर्ग किल्ल्यासाठीची मालवण जेटी बोट सेवा व जलक्रीडा स्थानिक नियमांनुसार स्वतंत्र असतात. थेट ऑपरेटरकडे सर्व तपशील तपासावेत.',
      hi: 'सिंधुदुर्ग किला नौका सेवा व स्थानीय टिकट अलग हो सकते हैं; यात्रा से पहले सीधे ऑपरेटर से विवरण जानें।',
      en: 'Malvan jetty ferry tickets to Sindhudurg fort and water-sport fees are governed locally; verify exact package inclusions directly with the independent operator.',
    },
    contactDisplay: {
      phonePlaceholder: '+91 98220 10009 (Demo)',
      whatsappNumber: '919822010009',
      ownerEmail: 'konkan.circuits.demo@bhatkantiexpress.in',
      whatsappAvailable: true,
      instagramHandle: '@sample_konkan_circuits',
    },
    sampleTariffNote: {
      mr: 'नमुना नोंद — कोणतेही प्रत्यक्ष दर किंवा बुकिंग लागू नाही.',
      hi: 'नमूना प्रविष्टि — कोई वास्तविक शुल्क या बुकिंग लागू नहीं है।',
      en: 'Sample demonstration only — no live pricing or bookings are offered.',
    },
  },
];

export const WEBSITE_OWNER_EMAIL = 'amolkate108@gmail.com';

export const PACKAGE_REFERRAL_DISCOUNT: Record<'basic' | 'standard' | 'premium', number> = {
  basic: 2,
  standard: 3,
  premium: 4,
};

/**
 * Returns the plan-linked optional customer referral discount percentage for a business.
 * Participation is optional: if `offersReferralDiscount` is explicitly `false`, returns `0`.
 */
export function getBusinessDiscountPercent(business: Pick<BusinessListing, 'planTier' | 'offersReferralDiscount'>): number {
  if (business.offersReferralDiscount === false) return 0;
  return PACKAGE_REFERRAL_DISCOUNT[business.planTier] ?? 0;
}

export const DINING_SUBCATEGORIES = new Set<string>([
  'restaurant',
  'cafe',
  'dhaba',
  'family-restaurant',
  'other-dining',
]);

export const ADVENTURE_SUBCATEGORIES = new Set<string>([
  'camping-site',
  'trekking-hiking',
  'adventure-activity',
  'water-activity',
  'adventure-park',
  'glamping',
  'nature-outdoor',
]);

export function isDiningBusiness(
  business: Pick<BusinessListing, 'domain' | 'category' | 'subCategory'>,
): boolean {
  return (
    business.domain === 'dining' ||
    business.category === 'restaurants' ||
    business.category === 'restaurants-cafes' ||
    DINING_SUBCATEGORIES.has(business.subCategory)
  );
}

export function isAdventureBusiness(
  business: Pick<BusinessListing, 'domain' | 'category' | 'subCategory'>,
): boolean {
  return (
    business.domain === 'adventure' ||
    business.category === 'adventure-experiences' ||
    ADVENTURE_SUBCATEGORIES.has(business.subCategory)
  );
}

export function isStayBusiness(
  business: Pick<BusinessListing, 'domain' | 'category' | 'subCategory'>,
): boolean {
  return (
    business.domain === 'stay' &&
    !isDiningBusiness(business) &&
    !isAdventureBusiness(business)
  );
}

export function isTravelBusiness(
  business: Pick<BusinessListing, 'domain' | 'category' | 'subCategory'>,
): boolean {
  return (
    business.domain === 'travel' &&
    !isDiningBusiness(business) &&
    !isAdventureBusiness(business)
  );
}

export const FOOD_TYPE_LABELS = {
  veg: { mr: 'शुद्ध शाकाहारी (Pure Veg)', hi: 'शुद्ध शाकाहारी (Pure Veg)', en: 'Pure Veg' },
  'non-veg': { mr: 'मांसाहारी (Non-Veg)', hi: 'मांसाहारी (Non-Veg)', en: 'Non-Veg' },
  both: { mr: 'शाकाहारी व मांसाहारी (Veg & Non-Veg)', hi: 'शाकाहारी व मांसाहारी (Veg & Non-Veg)', en: 'Veg & Non-Veg' },
} as const;

/**
 * Returns a localized description of what the optional referral discount applies to
 * depending on the eligible travel business category.
 */
export function getDiscountScopeLabel(
  business: Pick<BusinessListing, 'domain' | 'category' | 'subCategory'>,
  lang: 'mr' | 'hi' | 'en',
): string {
  if (isDiningBusiness(business)) {
    return lang === 'mr' ? 'जेवण बिलावर' : lang === 'hi' ? 'बिल पर' : 'dining bill';
  }
  if (isAdventureBusiness(business)) {
    return lang === 'mr' ? 'ॲक्टिव्हिटी बुकिंगवर' : lang === 'hi' ? 'एक्टिविटी बुकिंग पर' : 'activity booking';
  }
  if (
    business.subCategory === 'coastal-package' ||
    business.subCategory === 'heritage-package' ||
    business.category === 'tour-packages'
  ) {
    return lang === 'mr' ? 'टूर पॅकेजवर' : lang === 'hi' ? 'टूर पैकेज पर' : 'tour package';
  }
  if (isTravelBusiness(business) || business.category === 'taxi-travel-services') {
    return lang === 'mr' ? 'वाहन भाड्यावर' : lang === 'hi' ? 'वाहन किराए पर' : 'rental charge';
  }
  return lang === 'mr' ? 'निवास बुकिंगवर' : lang === 'hi' ? 'स्टे बुकिंग पर' : 'stay booking';
}

export const SUBSCRIPTION_TIER_RANK: Record<'premium' | 'standard' | 'basic', number> = {
  premium: 3,
  standard: 2,
  basic: 1,
};

export const SUBSCRIPTION_TIER_LABELS = {
  basic: {
    mr: 'बेसिक पॅकेज',
    hi: 'बेसिक पैकेज',
    en: 'Basic Package',
    short: { mr: 'बेसिक', hi: 'बेसिक', en: 'Basic' },
  },
  standard: {
    mr: 'स्टँडर्ड (मीडियम) पॅकेज',
    hi: 'स्टैंडर्ड (मीडियम) पैकेज',
    en: 'Standard (Medium) Package',
    short: { mr: 'मीडियम', hi: 'मीडियम', en: 'Medium' },
  },
  premium: {
    mr: 'प्रीमियम पॅकेज',
    hi: 'प्रीमियम पैकेज',
    en: 'Premium Package',
    short: { mr: 'प्रीमियम', hi: 'प्रीमियम', en: 'Premium' },
  },
} as const;

export const FREE_PILOT_MAX_SLOTS = 20;
export const FREE_PILOT_DURATION_MONTHS = 3;

const PLACEHOLDER_PHONE_DIGITS = new Set([
  '9800000000',
  '0000000000',
  '9822010001',
  '9822010002',
  '9822010003',
  '9822010004',
  '9822010005',
  '9822010006',
  '9822010007',
  '9822010008',
  '9822010009',
  '9822010010',
  '9822010011',
  '9822010012',
  '9822010013',
]);

function normalizeIndianPhoneDigits(raw?: string): string | null {
  if (!raw) return null;
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 10) return null;
  const last10 = digits.slice(-10);
  if (PLACEHOLDER_PHONE_DIGITS.has(last10)) return null;
  return last10;
}

export interface ApprovedBusinessStats {
  totalApprovedBusinesses: number;
  freePilotUsed: number;
  remainingFreeSlots: number;
  isFreePilotOpen: boolean;
}

/**
 * Counts only approved and live (non-demo) business listings from the active
 * JSON/merged dataset, deduplicating by slug, id, and business phone number so
 * pending, rejected, deleted, demo, or duplicate registrations never inflate
 * the registered counter or consume multiple Free Pilot slots.
 */
export function getApprovedBusinessStats(
  businesses: BusinessListing[] = DEMO_BUSINESSES,
): ApprovedBusinessStats {
  const seenSlugs = new Set<string>();
  const seenIds = new Set<string>();
  const seenPhones = new Set<string>();
  let totalApprovedBusinesses = 0;

  for (const biz of businesses) {
    if (!biz || biz.isDemo === true) continue;
    const status = biz.approvalStatus ?? 'approved';
    if (status !== 'approved') continue;

    const normalizedSlug = (biz.slug || '').trim().toLowerCase();
    const normalizedId = (biz.id || '').trim().toLowerCase();
    const normalizedPhone =
      normalizeIndianPhoneDigits(biz.contactDisplay?.whatsappNumber) ||
      normalizeIndianPhoneDigits(biz.contactDisplay?.phonePlaceholder);

    if (normalizedSlug && seenSlugs.has(normalizedSlug)) continue;
    if (normalizedId && seenIds.has(normalizedId)) continue;
    if (normalizedPhone && seenPhones.has(normalizedPhone)) continue;

    if (normalizedSlug) seenSlugs.add(normalizedSlug);
    if (normalizedId) seenIds.add(normalizedId);
    if (normalizedPhone) seenPhones.add(normalizedPhone);
    totalApprovedBusinesses += 1;
  }

  const freePilotUsed = Math.min(FREE_PILOT_MAX_SLOTS, totalApprovedBusinesses);
  const remainingFreeSlots = Math.max(0, FREE_PILOT_MAX_SLOTS - freePilotUsed);

  return {
    totalApprovedBusinesses,
    freePilotUsed,
    remainingFreeSlots,
    isFreePilotOpen: remainingFreeSlots > 0,
  };
}

export const INSTAGRAM_STORY_BENEFIT_BY_CYCLE: Record<BillingCycle, LocalizedText> = {
  monthly: {
    mr: 'मासिक पॅकेजमध्ये महिन्यातून १ दिवस इंस्टाग्राम स्टोरी पोस्ट',
    hi: 'मासिक पैकेज में महीने में १ दिन इंस्टाग्राम स्टोरी पोस्ट',
    en: '1 day/month Instagram Story post included (Monthly pack)',
  },
  six_months: {
    mr: '६ महिन्यांच्या पॅकेजमध्ये ६ महिन्यांत ३ इंस्टाग्राम स्टोरी पोस्ट',
    hi: '६ महीने के पैकेज में ६ महीने में ३ इंस्टाग्राम स्टोरी पोस्ट',
    en: '3 Instagram Story posts in 6 months included (6-Month pack)',
  },
  yearly: {
    mr: '१ वर्षाच्या पॅकेजमध्ये १२ महिन्यांत ७ इंस्टाग्राम स्टोरी पोस्ट',
    hi: '१ साल के पैकेज में १२ महीने में ७ इंस्टाग्राम स्टोरी पोस्ट',
    en: '7 Instagram Story posts in 12 months included (1-Year pack)',
  },
};

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'basic',
    name: { mr: 'बेसिक पॅकेज (Basic)', hi: 'बेसिक पैकेज (Basic)', en: 'Basic Package' },
    monthlyPriceInr: '₹499',
    sixMonthPriceInr: '₹2,499',
    yearlyPriceInr: '₹4,990',
    summary: {
      mr: 'लहान होमस्टे, स्थानिक टॅक्सी आणि भोजनालयांसाठी मूलभूत ऑनलाइन ओळख.',
      hi: 'छोटे होमस्टे, स्थानीय टैक्सी और भोजनालयों के लिए बेसिक ऑनलाइन उपस्थिति।',
      en: 'Essential profile features for local homestays, cab operators, and eateries.',
    },
    features: [
      { mr: 'मुख्य फोटो, माहिती आणि सेवा यादी', hi: 'कवर फोटो, विवरण और सेवाओं की सूची', en: 'Cover photo, overview & services list' },
      { mr: 'थेट कॉल बटण, ईमेल + व्हॉट्सॲप चौकशी सबमिशन', hi: 'सीधा कॉल बटन, ईमेल + व्हाट्सऐप पूछताछ सबमिशन', en: 'Direct Call + Dual Email & WhatsApp enquiry submission' },
      {
        mr: 'ग्राहकांसाठी २% ऐच्छिक रेफरल सूट सुविधा (व्यवसाय संमती व पुष्टीनुसार)',
        hi: 'ग्राहकों के लिए २% वैकल्पिक रेफरल छूट विकल्प (व्यवसाय सहमति व पुष्टि के अधीन)',
        en: 'Optional 2% customer referral discount offer (subject to business approval)',
      },
      { mr: 'प्रोफाइल व्हिजिटर व चौकशी ट्रॅकिंग · ०% कमिशन', hi: 'प्रोफाइल विज़िटर व पूछताछ ट्रैकिंग · ०% कमीशन', en: 'Live visitor & enquiry tracking · 0% commission' },
    ],
  },
  {
    id: 'standard',
    name: { mr: 'स्टँडर्ड / मीडियम पॅकेज', hi: 'स्टैंडर्ड / मीडियम पैकेज', en: 'Standard (Medium) Package' },
    monthlyPriceInr: '₹999',
    sixMonthPriceInr: '₹4,999',
    yearlyPriceInr: '₹9,990',
    recommended: true,
    summary: {
      mr: 'हॉटेल्स, रिसॉर्ट्स आणि टूर ऑपरेटर्ससाठी मध्यम स्तरावरील प्रभावी सुविधा.',
      hi: 'होटल, रिसॉर्ट्स और टूर ऑपरेटरों के लिए मध्यम स्तर की प्रभावी सुविधाएँ।',
      en: 'Medium-tier showcase with room/vehicle table, photo gallery, WhatsApp connect & structured enquiries.',
    },
    features: [
      { mr: 'बेसिक पॅकेजमधील सर्व सुविधा', hi: 'बेसिक पैकेज की सभी सुविधाएँ', en: 'Everything in Basic Package' },
      { mr: 'उपलब्ध खोल्या / वाहनांची सारणी व फोटो गॅलरी लाइटबॉक्स', hi: 'उपलब्ध कमरे / वाहनों की सूची व फोटो गैलरी लाइटबॉक्स', en: 'Rooms / Vehicles summary table & interactive photo gallery' },
      {
        mr: 'थेट व्हॉट्सॲप + कॉल संपर्क आणि ३% ऐच्छिक ग्राहक सूट सुविधा (व्यवसाय पुष्टीनुसार)',
        hi: 'सीधा व्हाट्सऐप + कॉल संपर्क और ३% वैकल्पिक ग्राहक छूट विकल्प (व्यवसाय पुष्टि के अधीन)',
        en: 'Direct WhatsApp + Call connect with optional 3% customer discount offer (owner-confirmed)',
      },
      { mr: 'तारीख, प्रवासी व खोली/वाहन निवडीसह ईमेल + व्हॉट्सॲप चौकशी', hi: 'तिथि, यात्री व कमरा/वाहन चयन के साथ ईमेल + व्हाट्सऐप पूछताछ', en: 'Structured enquiry form sent to Email + WhatsApp simultaneously' },
    ],
  },
  {
    id: 'premium',
    name: { mr: 'प्रीमियम पॅकेज (Premium)', hi: 'प्रीमियम पैकेज (Premium)', en: 'Premium Package' },
    monthlyPriceInr: '₹1,499',
    sixMonthPriceInr: '₹7,499',
    yearlyPriceInr: '₹14,990',
    summary: {
      mr: 'अत्याधुनिक प्रोफाइल, इंस्टाग्राम रील, सर्व सुविधा तपशील आणि सर्वोच्च प्राधान्य.',
      hi: 'उन्नत प्रोफाइल, इंस्टाग्राम रील, पूर्ण सुविधा विवरण और सर्वोच्च प्राथमिकता।',
      en: 'Advanced full-featured profile with rich room/vehicle cards, Instagram Reel showcase, full social links & priority placement.',
    },
    features: [
      { mr: 'स्टँडर्ड (मीडियम) मधील सर्व सुविधा + प्राधान्य क्रमवारी', hi: 'स्टैंडर्ड (मीडियम) की सभी सुविधाएँ + प्राथमिकता क्रम', en: 'Everything in Medium + priority listing placement' },
      { mr: 'सविस्तर खोली/वाहन कार्ड्स, चेक-इन, सुविधा, पिकअप व नियम', hi: 'विस्तृत कमरा/वाहन कार्ड, सुविधाएँ, पिकअप व नीतियाँ', en: 'Detailed Room/Vehicle cards, amenities, pickup hubs & policies' },
      { mr: 'इंस्टाग्राम रील + Instagram, Facebook, YouTube लिंक्स', hi: 'इंस्टाग्राम रील + Instagram, Facebook, YouTube लिंक', en: 'Featured Instagram Reel + Instagram, Facebook & YouTube connect' },
      {
        mr: '४% ऐच्छिक ग्राहक रेफरल सूट सुविधा (व्यवसाय पुष्टीनुसार) व प्राधान्य ईमेल + व्हॉट्सॲप लीड्स',
        hi: '४% वैकल्पिक ग्राहक रेफरल छूट विकल्प (व्यवसाय पुष्टि के अधीन) व प्राथमिकता ईमेल + व्हाट्सऐप लीड्स',
        en: 'Optional 4% customer referral discount offer (owner-confirmed) + Priority Email & WhatsApp leads',
      },
      { mr: 'होमपेजवर ३० दिवसांसाठी १ विशेष ऑफर बॅनर', hi: 'होमपेज पर ३० दिनों के लिए १ विशेष ऑफ़र बैनर', en: '1 Featured Offer Banner on Homepage for 30 days' },
    ],
  },
];

// Paste any specific Instagram Reel link (e.g. https://www.instagram.com/reel/SHORTCODE/)
// into `instagramUrl` below to automatically enable its live official Instagram embed preview.
export const INSTAGRAM_REELS: InstagramReel[] = [
  {
    id: 'reel-panchavati-dawn',
    title: {
      mr: 'गोदावरीच्या घाटावरील पहाट — पंचवटी, नाशिक',
      hi: 'गोदावरी घाट की सुबह — पंचवटी, नाशिक',
      en: 'Dawn along the Godavari Ghats — Panchavati, Nashik',
    },
    location: { mr: 'पंचवटी, नाशिक', hi: 'पंचवटी, नाशिक', en: 'Panchavati, Nashik' },
    duration: '0:42',
    thumbnail: IMAGES.panchavatiGhats,
    destinationSlug: 'panchavati-nashik',
    instagramUrl: 'https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt',
    utmCampaign: 'ig_reel_panchavati_dawn',
  },
  {
    id: 'reel-panchavati-kalaram',
    title: {
      mr: 'काळ्या पाषाणातील काळाराम मंदिर आणि सीता गुंफा फेरफटका',
      hi: 'काले पाषाण का कालाराम मंदिर और सीता गुफा झलक',
      en: 'Black Basalt Stonework of Kalaram Mandir & Old Panchavati Lanes',
    },
    location: { mr: 'काळाराम मंदिर परिसर, नाशिक', hi: 'पंचवटी, नाशिक', en: 'Kalaram Quarter, Nashik' },
    duration: '0:36',
    thumbnail: IMAGES.gondeshwarTemple,
    destinationSlug: 'panchavati-nashik',
    instagramUrl: 'https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt',
    utmCampaign: 'ig_reel_panchavati_kalaram',
  },
  {
    id: 'reel-trimbak-brahmagiri',
    title: {
      mr: 'ब्रह्मगिरीच्या धुक्यातील त्र्यंबकेश्वर ज्योतिर्लिंग दर्शन',
      hi: 'ब्रह्मगिरि की धुंध में त्र्यंबकेश्वर ज्योतिर्लिंग',
      en: 'Trimbakeshwar Beneath the Mist-Draped Brahmagiri Cliffs',
    },
    location: { mr: 'त्र्यंबकेश्वर, नाशिक', hi: 'त्र्यंबकेश्वर, नाशिक', en: 'Trimbakeshwar, Nashik' },
    duration: '0:48',
    thumbnail: IMAGES.trimbakeshwarBrahmagiri,
    destinationSlug: 'trimbakeshwar-jyotirlinga',
    instagramUrl: 'https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt',
    utmCampaign: 'ig_reel_trimbakeshwar',
  },
  {
    id: 'reel-anjaneri-trail',
    title: {
      mr: 'अंजनेरी पठाराची पहाटेची सह्याद्री चढाई',
      hi: 'अंजनेरी पठार की सुबह की सह्याद्रि चढ़ाई',
      en: 'Golden Morning Light on the Stepped Trail to Anjaneri Plateau',
    },
    location: { mr: 'अंजनेरी, नाशिक', hi: 'अंजनेरी, नाशिक', en: 'Anjaneri, Nashik' },
    duration: '0:52',
    thumbnail: IMAGES.anjaneriPlateau,
    destinationSlug: 'anjaneri-hills-nashik',
    instagramUrl: 'https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt',
    utmCampaign: 'ig_reel_anjaneri',
  },
  {
    id: 'reel-gondeshwar',
    title: {
      mr: 'सिन्नरचे ११व्या शतकातील हेमाडपंथी गोंदेश्वर मंदिर',
      hi: 'सिन्नर का ११वीं शताब्दी का हेमाडपंथी गोंदेश्वर मंदिर',
      en: '11th-Century Hemadpanthi Architecture at Gondeshwar Temple',
    },
    location: { mr: 'सिन्नर, नाशिक', hi: 'सिन्नर, नाशिक', en: 'Sinnar, Nashik' },
    duration: '0:45',
    thumbnail: IMAGES.gondeshwarTemple,
    destinationSlug: 'gondeshwar-temple-sinnar',
    instagramUrl: 'https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt',
    utmCampaign: 'ig_reel_gondeshwar',
  },
  {
    id: 'reel-nandur',
    title: {
      mr: 'महाराष्ट्राचे पहिले रामसर पाणथळ — नांदूर मधमेश्वर',
      hi: 'महाराष्ट्र की पहली रामसर आर्द्रभूमि — नांदूर मधमेश्वर',
      en: 'Sunrise Over Nandur Madhmeshwar Bird Sanctuary',
    },
    location: { mr: 'निफाड, नाशिक', hi: 'निफाड, नाशिक', en: 'Niphad, Nashik' },
    duration: '0:39',
    thumbnail: IMAGES.nandurMadhmeshwar,
    destinationSlug: 'nandur-madhmeshwar-bird-sanctuary',
    instagramUrl: 'https://www.instagram.com/reel/DgmQSUMR1c1/?lqvp=emE3bDc4ZXViaHdr',
    utmCampaign: 'ig_reel_nandur',
  },
  {
    id: 'reel-igatpuri',
    title: {
      mr: 'पावसाळ्यातील म्यानमार गेट आणि इगतपुरीचे धुके',
      hi: 'मानसून में म्यांमार गेट और इगतपुरी की वादियाँ',
      en: 'Monsoon Mist Around Myanmar Gate, Igatpuri',
    },
    location: { mr: 'इगतपुरी, नाशिक', hi: 'इगतपुरी, नाशिक', en: 'Igatpuri, Nashik' },
    duration: '0:44',
    thumbnail: IMAGES.myanmarGate,
    destinationSlug: 'myanmar-gate-igatpuri',
    instagramUrl: 'https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt',
    utmCampaign: 'ig_reel_igatpuri',
  },
  {
    id: 'reel-igatpuri-falls',
    title: {
      mr: 'कसारा घाट आणि इगतपुरीतील पावसाळी धबधबे',
      hi: 'कसारा घाट और इगतपुरी के मानसून झरने',
      en: 'Monsoon Waterfalls Cascading Down Igatpuri Cliffs',
    },
    location: { mr: 'कसारा – इगतपुरी, नाशिक', hi: 'इगतपुरी घाट', en: 'Kasara – Igatpuri, Nashik' },
    duration: '0:34',
    thumbnail: IMAGES.sahyadriWaterfall,
    destinationSlug: 'myanmar-gate-igatpuri',
    instagramUrl: 'https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt',
    utmCampaign: 'ig_reel_igatpuri_falls',
  },
  {
    id: 'reel-pandavleni',
    title: {
      mr: 'दोन हजार वर्षे जुनी त्रिरश्मी (पांडवलेणी) आणि फाळके स्मारक',
      hi: 'प्राचीन पांडवलेणी गुफाएँ और दादासाहेब फाल्के स्मारक',
      en: '2,000-Year-Old Pandavleni Caves & Phalke Smarak Trail',
    },
    location: { mr: 'पांडवलेणी, नाशिक', hi: 'पांडवलेणी, नाशिक', en: 'Pandavleni, Nashik' },
    duration: '0:41',
    thumbnail: IMAGES.pandavleniCaves,
    destinationSlug: 'dadasaheb-phalke-smarak',
    instagramUrl: 'https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt',
    utmCampaign: 'ig_reel_pandavleni',
  },
  {
    id: 'reel-raigad',
    title: {
      mr: 'धुक्यांत उभी स्वराज्याची राजधानी — किल्ले रायगड',
      hi: 'कोहरे में लिपटा ऐतिहासिक रायगढ़ किला',
      en: 'Morning Clouds Over the Basalt Bastions of Raigad Fort',
    },
    location: { mr: 'महाड, रायगड', hi: 'महाड, रायगढ़', en: 'Mahad, Raigad' },
    duration: '0:55',
    thumbnail: IMAGES.sahyadriFort,
    destinationSlug: 'raigad-fort-maharashtra',
    instagramUrl: 'https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt',
    utmCampaign: 'ig_reel_raigad',
  },
  {
    id: 'reel-konkan',
    title: {
      mr: 'मालवणचा जांभा किनारा आणि अभेद्य जलदुर्ग सिंधुदुर्ग',
      hi: 'मालवण तट और ऐतिहासिक जलदुर्ग सिंधुदुर्ग',
      en: 'Golden Hour Along Tarkarli & Sindhudurg Sea Fort',
    },
    location: { mr: 'मालवण, सिंधुदुर्ग', hi: 'मालवण, सिंधुदुर्ग', en: 'Malvan, Sindhudurg' },
    duration: '0:47',
    thumbnail: IMAGES.konkanCoast,
    destinationSlug: 'tarkarli-sindhudurg-konkan',
    instagramUrl: 'https://www.instagram.com/bhatkanti.express?dmpr=Ymtldnd3M3E3ZnVt',
    utmCampaign: 'ig_reel_konkan',
  },
];

export function getReelsForDestination(slug: string): InstagramReel[] {
  const exact = INSTAGRAM_REELS.filter((r) => r.destinationSlug === slug);
  if (exact.length >= 2) return exact;
  // Supplement with 1 related Maharashtra reel so every destination page showcases rich vertical Reels cleanly
  const fallback = INSTAGRAM_REELS.filter((r) => r.destinationSlug !== slug).slice(0, 2 - exact.length);
  return [...exact, ...fallback];
}
