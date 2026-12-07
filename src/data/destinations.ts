import { DESTINATION_IMAGE_SETS, getCoverImage, getGalleryImageUrls, IMAGES } from './images';
import type { Destination } from '../types/content';

export const DESTINATIONS: Destination[] = [
  {
    slug: 'panchavati-nashik',
    layoutType: 'temple',
    name: { mr: 'पंचवटी, नाशिक', hi: 'पंचवटी, नाशिक', en: 'Panchavati, Nashik' },
    district: { mr: 'नाशिक', hi: 'नाशिक', en: 'Nashik' },
    region: 'north-maharashtra',
    categories: ['temples-heritage', 'caves-architecture'],
    nearNashik: true,
    weekendPick: false,
    featured: true,
    distanceFromNashikKm: '2',
    coordinates: { lat: '20.0085° N', lng: '73.7924° E', mapQuery: 'Panchavati,Nashik,Maharashtra' },
    coverImage: IMAGES.panchavatiGhats,
    galleryImages: [
      {
        src: IMAGES.panchavatiGhats,
        caption: {
          mr: 'पहाटेच्या प्रकाशात गोदावरी काठावरील ऐतिहासिक दगडी घाट आणि मंदिरे',
          hi: 'प्रातःकाल के प्रकाश में गोदावरी तट के ऐतिहासिक घाट और मंदिर',
          en: 'Early morning light across historic stone ghats and basalt shrines along the Godavari',
        },
      },
      {
        src: IMAGES.gondeshwarTemple,
        caption: {
          mr: 'नाशिक परिसरातील प्राचीन दगडी स्थापत्य परंपरा',
          hi: 'नाशिक क्षेत्र की पारंपरिक पाषाण मंदिर वास्तुकला',
          en: 'Traditional carved basalt temple craftsmanship across the Nashik heritage belt',
        },
      },
      {
        src: IMAGES.trimbakeshwarBrahmagiri,
        caption: {
          mr: 'गोदावरीच्या उगमाजवळील त्र्यंबकेश्वर क्षेत्र (नाशिकपासून २८ किमी)',
          hi: 'गोदावरी उद्गम के निकट त्र्यंबकेश्वर परिसर',
          en: 'Sacred Godavari heritage extending upstream toward Trimbakeshwar',
        },
      },
    ],
    tagline: {
      mr: 'गोदावरीच्या उत्तर तीरावरील रामकुंड, काळाराम मंदिर आणि प्राचीन घाट',
      hi: 'गोदावरी के उत्तर तट पर रामकुंड, कालाराम मंदिर और प्राचीन घाट',
      en: 'Ramkund, Kalaram Mandir, and historic stone ghats along the northern bank of the Godavari',
    },
    introduction: {
      mr: 'पंचवटी हा नाशिक शहरातील गोदावरी नदीच्या उत्तर किनाऱ्यावरील ऐतिहासिक व धार्मिक परिसर आहे. पाच वडांच्या झाडांवरून या परिसराला पंचवटी हे नाव पडल्याची परंपरा आहे. रामकुंड, काळाराम मंदिर, सीता गुंफा आणि कपालेश्वर महादेव मंदिर ही येथील प्रमुख स्थळे पायी फिरून पाहता येतात.',
      hi: 'पंचवटी नाशिक शहर में गोदावरी नदी के उत्तरी तट पर स्थित प्राचीन और ऐतिहासिक क्षेत्र है। पांच वटवृक्षों की परंपरा से इस स्थान को पंचवटी नाम मिला। रामकुंड, कालाराम मंदिर, सीता गुफा और कपालेश्वर महादेव मंदिर यहाँ पैदल भ्रमण करके देखे जा सकते हैं।',
      en: 'Panchavati sits along the northern bank of the Godavari river in old Nashik. Named after five ancient banyan trees associated with the Ramayana tradition, the neighborhood gathers Ramkund, Kalaram Mandir, Sita Gufa, and Kapaleshwar Mahadev within a compact walkable heritage quarter.',
    },
    locationNote: {
      mr: 'नाशिक मध्यवर्ती बसस्थानकापासून सुमारे २ किमी आणि नाशिक रोड रेल्वे स्थानकापासून सुमारे १० किमी.',
      hi: 'नाशिक केंद्रीय बस स्टैंड से लगभग २ किमी और नाशिक रोड रेलवे स्टेशन से लगभग १० किमी।',
      en: 'Approximately 2 km from Nashik Central Bus Stand (CBS) and about 10 km from Nashik Road Railway Station.',
    },
    historyAndSignificance: {
      mr: 'रामायण परंपरेनुसार प्रभू श्रीराम, माता सीता आणि लक्ष्मण यांनी वनवासाचा काही काळ पंचवटीत व्यतीत केला. येथील काळाराम मंदिर १८व्या शतकात सरदार रंगराव ओढेकर यांनी काळ्या पाषाणात बांधले. १९३० मध्ये डॉ. बाबासाहेब आंबेडकर यांनी काळाराम मंदिर प्रवेश सत्याग्रहाचे नेतृत्व केले, ज्यामुळे या परिसराचे सामाजिक व ऐतिहासिक महत्त्वही मोठे आहे.',
      hi: 'रामायण परंपरा के अनुसार प्रभु श्रीराम, माता सीता और लक्ष्मण ने वनवास का कुछ समय पंचवटी में बिताया था। यहाँ का प्रसिद्ध कालाराम मंदिर १८वीं शताब्दी में काले पत्थर से निर्मित किया गया। १९३० में डॉ. बाबासाहेब आंबेडकर द्वारा किया गया कालाराम मंदिर प्रवेश सत्याग्रह भी इसके आधुनिक ऐतिहासिक महत्व का हिस्सा है।',
      en: 'In the Ramayana tradition, Lord Rama, Sita, and Lakshmana resided at Panchavati during their exile. The black-basalt Kalaram Mandir was constructed in the 18th century under Sardar Rangarao Odhekar. Panchavati also holds a defining place in modern Indian social history as the site of the 1930 Kalaram Temple Entry Satyagraha led by Dr. B. R. Ambedkar.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'रामकुंड व गोदावरी घाट: धार्मिक विधी आणि संध्याकाळच्या गोदा आरतीसाठी प्रसिद्ध दगडी घाट.',
        hi: 'रामकुंड और गोदावरी घाट: धार्मिक अनुष्ठान और सायंकालीन गोदा आरती के लिए प्रसिद्ध पाषाण घाट।',
        en: 'Ramkund & Godavari Ghats: Historic stone riverfront steps known for rituals and the evening Goda Aarti.',
      },
      {
        mr: 'काळाराम मंदिर: काळ्या दगडातील कोरीव प्रवेशद्वारे, प्रशस्त प्रांगण आणि १४ पायऱ्यांचे गर्भगृह.',
        hi: 'कालाराम मंदिर: काले पाषाण में निर्मित भव्य शिखर, विस्तृत प्रांगण और सुंदर नक्काशी।',
        en: 'Kalaram Mandir: Finely sculpted black-stone enclosure with arched colonnades and a soaring central shikhara.',
      },
      {
        mr: 'सीता गुंफा आणि कपालेश्वर मंदिर: अरुंद दगडी पायऱ्यांमधून पोहोचता येणारी सीता गुंफा आणि नंदी नसलेले दुर्मीळ कपालेश्वर महादेव मंदिर.',
        hi: 'सीता गुफा और कपालेश्वर मंदिर: संकरी सीढ़ियों से नीचे जाने वाली सीता गुफा तथा बिना नंदी का प्रसिद्ध कपालेश्वर महादेव मंदिर।',
        en: 'Sita Gufa & Kapaleshwar Temple: Narrow stone steps descending to Sita Gufa, and the unusual Kapaleshwar Shiva shrine without a Nandi bull in front.',
      },
    ],
    howToReach: {
      road: {
        mr: 'नाशिक शहरातील सीबीएस, निमाणी किंवा मुंबई नाका येथून ऑटो-रिक्षा व शहर बसने १० ते १५ मिनिटांत पोहोचता येते.',
        hi: 'नाशिक के सीबीएस या मुंबई नाका से ऑटो-रिक्शा और सिटी बस द्वारा १०–१५ मिनट में पहुँचा जा सकता है।',
        en: 'Easily reached in 10–15 minutes by city bus or auto-rickshaw from Nashik CBS or Mumbai Naka.',
      },
      rail: {
        mr: 'जवळचे रेल्वे स्थानक नाशिक रोड (सुमारे १० किमी), जे मुंबई, पुणे, मनमाड व उत्तर भारताशी जोडलेले आहे.',
        hi: 'निकटतम रेलवे स्टेशन नाशिक रोड (लगभग १० किमी) है, जो मुंबई और पुणे से अच्छी तरह जुड़ा है।',
        en: 'Nearest railhead is Nashik Road Railway Station (~10 km), well connected to Mumbai, Pune, and Manmad.',
      },
      air: {
        mr: 'नाशिक (ओझर) विमानतळ सुमारे २२ किमी अंतरावर आहे.',
        hi: 'नाशिक (ओझर) हवाई अड्डा लगभग २२ किमी दूरी पर स्थित है।',
        en: 'Nashik Airport (Ozar) is approximately 22 km northeast of Panchavati.',
      },
    },
    distances: [
      {
        from: { mr: 'नाशिक सीबीएस', hi: 'नाशिक सीबीएस', en: 'Nashik CBS' },
        distanceKm: '2 km',
        routeSummary: { mr: 'रविवार कारंजा मार्गे पंचवटी', hi: 'रविवार कारंजा मार्ग', en: 'Via Raviwar Karanja & Holkar Bridge' },
      },
      {
        from: { mr: 'नाशिक रोड रेल्वे स्थानक', hi: 'नाशिक रोड स्टेशन', en: 'Nashik Road Station' },
        distanceKm: '10 km',
        routeSummary: { mr: 'नाशिक-पुणे महामार्गे द्वारका चौकातून', hi: 'द्वारका चौक होते हुए', en: 'Via Nashik–Pune Road & Dwarka Circle' },
      },
      {
        from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
        distanceKm: '210 km',
        routeSummary: { mr: 'एनएच ६० (संगमनेर-सिन्नर मार्गे)', hi: 'एनएच 60 (संगमनेर-सिन्नर मार्ग)', en: 'NH 60 via Sangamner and Sinnar' },
      },
      {
        from: { mr: 'मुंबई', hi: 'मुंबई', en: 'Mumbai' },
        distanceKm: '168 km',
        routeSummary: { mr: 'एनएच १६० (इगतपुरी-कसारा घाट मार्गे)', hi: 'एनएच 160 (इगतपुरी-कसारा मार्ग)', en: 'NH 160 via Kasara Ghat and Igatpuri' },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मार्च या थंड महिन्यांत पहाटे व संध्याकाळी फिरण्यासाठी सर्वोत्तम. पावसाळ्यात गोदावरीचा प्रवाह वाढल्यास घाटावर सुरक्षितता पाळावी.',
      hi: 'अक्टूबर से मार्च के बीच सुबह और शाम का समय सबसे अनुकूल है। मानसून में गोदावरी के बढ़ते जलस्तर के समय सावधानी रखें।',
      en: 'October to March offers comfortable morning and evening walks. During monsoon high-water alerts, exercise caution along the ghats.',
    },
    timingsAndFeesNote: {
      mr: 'घाट परिसरास प्रवेश शुल्क नाही. काळाराम व इतर मंदिरांच्या दर्शन वेळा सणानुसार बदलू शकतात; स्थानिक फलकावर खात्री करावी.',
      hi: 'घाट पर कोई प्रवेश शुल्क नहीं है। मंदिरों का दर्शन समय पर्वों के अनुसार बदल सकता है।',
      en: 'No entry fee for the river ghats. Temple darshan timings vary on festival dates—check local temple trust notices.',
    },
    visitorInfo: {
      mr: 'जुन्या भागात रस्ते अरुंद असल्याने चारचाकी वाहन नेण्याऐवजी निमाणी किंवा जवळील पार्किंगमध्ये उभे करून पायी फिरणे सोयीचे ठरते.',
      hi: 'पुराने शहर की गलियाँ संकरी हैं, इसलिए वाहन निर्धारित पार्किंग में खड़ा कर पैदल घूमना बेहतर रहता है।',
      en: 'Because lanes in old Panchavati are narrow, park near Nimani or designated municipal lots and explore on foot.',
    },
    visitorTips: [
      { mr: 'पहाटे ६:३० ते ८:३० या वेळेत पायी फेरफटका मारल्यास गर्दी कमी असते.', hi: 'सुबह ६:३० से ८:३० के बीच घूमने पर भीड़ कम मिलती है।', en: 'Walk between 6:30 and 8:30 AM for quiet ghats and gentle sunlight.' },
      { mr: 'सहज काढता येतील अशी पादत्राणे वापरावीत.', hi: 'आसानी से उतरने वाले जूते-चप्पल पहनें।', en: 'Wear easy-to-remove footwear for visiting multiple temples.' },
      { mr: 'गोदावरीच्या पाण्यात प्लास्टिक व कचरा टाकू नये.', hi: 'गोदावरी नदी और घाटों की स्वच्छता बनाए रखें।', en: 'Keep the Godavari riverfront plastic-free.' },
    ],
    nearbySlugs: ['trimbakeshwar-jyotirlinga', 'dadasaheb-phalke-smarak', 'anjaneri-hills-nashik'],
    relatedBlogSlugs: ['panchavati-dawn-walk-nashik', 'anjaneri-trimbakeshwar-weekend-guide'],
  },
  {
    slug: 'trimbakeshwar-jyotirlinga',
    layoutType: 'temple',
    name: { mr: 'त्र्यंबकेश्वर ज्योतिर्लिंग', hi: 'त्र्यंबकेश्वर ज्योतिर्लिंग', en: 'Trimbakeshwar Jyotirlinga' },
    district: { mr: 'नाशिक', hi: 'नाशिक', en: 'Nashik' },
    region: 'north-maharashtra',
    categories: ['temples-heritage', 'sahyadri-nature', 'weekend-getaways'],
    nearNashik: true,
    weekendPick: true,
    featured: true,
    distanceFromNashikKm: '28',
    coordinates: { lat: '19.9322° N', lng: '73.5307° E', mapQuery: 'Trimbakeshwar,Nashik,Maharashtra' },
    coverImage: IMAGES.trimbakeshwarBrahmagiri,
    galleryImages: [
      {
        src: IMAGES.trimbakeshwarBrahmagiri,
        caption: {
          mr: 'ब्रह्मगिरीच्या धुक्याने वेढलेल्या कड्यांच्या पायथ्याशी काळ्या पाषाणातील त्र्यंबकेश्वर मंदिर',
          hi: 'ब्रह्मगिरि की धुंधभरी पहाड़ियों की तलहटी में काले पाषाण का त्र्यंबकेश्वर मंदिर',
          en: 'Black-basalt Trimbakeshwar temple complex beneath the misty Brahmagiri cliffs',
        },
      },
      {
        src: IMAGES.anjaneriPlateau,
        caption: {
          mr: 'त्र्यंबकेश्वर-अंजनेरी परिसरातील सह्याद्रीच्या डोंगरवाटा',
          hi: 'त्र्यंबकेश्वर और अंजनेरी के आसपास सह्याद्रि पर्वतीय पगडंडी',
          en: 'Surrounding Sahyadri mountain trails along the Trimbakeshwar range',
        },
      },
      {
        src: IMAGES.sahyadriWaterfall,
        caption: {
          mr: 'पावसाळ्यात ब्रह्मगिरी व सह्याद्री कड्यांवरील निसर्गरम्य धबधबे',
          hi: 'मानसून में ब्रह्मगिरि की पहाड़ियों से बहते प्राकृतिक झरने',
          en: 'Seasonal monsoon cascades across the misty hills near Trimbak',
        },
      },
    ],
    tagline: {
      mr: 'बारा ज्योतिर्लिंगांपैकी एक आणि ब्रह्मगिरीच्या पायथ्याशी वसलेले प्राचीन शिवमंदिर',
      hi: 'बारह ज्योतिर्लिंगों में से एक और ब्रह्मगिरि की तलहटी में स्थित प्राचीन शिव मंदिर',
      en: 'One of the twelve Jyotirlingas, nestled at the foot of the Brahmagiri hills where the Godavari rises',
    },
    introduction: {
      mr: 'त्र्यंबकेश्वर हे भारतातील बारा ज्योतिर्लिंगांपैकी एक महत्त्वाचे तीर्थक्षेत्र असून ते नाशिक शहरापासून पश्चिमेस सुमारे २८ किमी अंतरावर ब्रह्मगिरी पर्वताच्या पायथ्याशी वसले आहे. दक्षिण भारतातील प्रमुख नदी गोदावरीचा उगम येथील ब्रह्मगिरी डोंगरातून होतो.',
      hi: 'त्र्यंबकेश्वर भारत के बारह ज्योतिर्लिंगों में से एक प्रमुख तीर्थ है, जो नाशिक से लगभग २८ किमी पश्चिम में ब्रह्मगिरि पर्वत की तलहटी में स्थित है। पवित्र गोदावरी नदी का उद्गम यहीं ब्रह्मगिरि से माना जाता है।',
      en: 'Trimbakeshwar is one of India’s twelve Jyotirlingas, situated 28 km west of Nashik at the base of the Brahmagiri hills—the source of the Godavari river. Its tranquil valley setting draws both pilgrims and Sahyadri hill walkers.',
    },
    locationNote: {
      mr: 'त्र्यंबक शहर, ता. त्र्यंबकेश्वर, जि. नाशिक (नाशिक-त्र्यंबक रस्त्यावर सुमारे २८ किमी).',
      hi: 'त्र्यंबक नगर, जिला नाशिक (नाशिक-त्र्यंबक रोड पर लगभग २८ किमी)।',
      en: 'Trimbak town, Nashik district, approximately 28 km west of Nashik city on Trimbak Road.',
    },
    historyAndSignificance: {
      mr: 'सध्याचे काळ्या पाषाणातील भव्य मंदिर १८व्या शतकात श्रीमंत नानासाहेब पेशवे (बाळाजी बाजीराव) यांनी जुन्या मंदिराच्या जागी बांधले. या ज्योतिर्लिंगाचे वैशिष्ट्य म्हणजे गर्भगृहातील खोलगट भागात ब्रह्मा, विष्णू आणि महेश या त्रिदेवांचे प्रतीक असलेली तीन लिंगे आहेत. जवळील कुशावर्त तीर्थ हे पवित्र स्नानकुंड म्हणून ओळखले जाते.',
      hi: 'वर्तमान काले पत्थर का भव्य मंदिर १८वीं शताब्दी में पेशवा बालाजी बाजीराव (नानासाहेब पेशवा) द्वारा बनवाया गया। इस ज्योतिर्लिंग की विशेषता यह है कि गर्भगृह में ब्रह्मा, विष्णु और महेश के प्रतीक रूप में तीन छोटे लिंग स्थित हैं। निकट ही प्रसिद्ध कुशावर्त तीर्थ है।',
      en: 'The present black-basalt temple was commissioned in the 18th century by Peshwa Balaji Baji Rao (Nanasaheb Peshwa). Unlike most Jyotirlingas, the sanctum houses three recessed lingas symbolizing Brahma, Vishnu, and Mahesh. Nearby Kushavarta Kund is the ceremonial bathing tank.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'काळ्या पाषाणातील कोरीव मंदिर व भव्य तटबंदी: नागर-मराठा शैलीतील शिखर आणि दगडी प्रांगण.',
        hi: 'काले पाषाण की नक्काशी और विशाल परकोटा: पारंपरिक शिखर और पत्थर का प्रांगण।',
        en: 'Black-basalt sanctuary & stone courtyard: Finely chiselled floral carvings, Nandi pavilion, and high perimeter walls.',
      },
      {
        mr: 'कुशावर्त तीर्थ: मंदिराजवळील बांधीव दगडी कुंड, जेथून गोदावरी प्रवाहाची धार्मिक परंपरा जोडली आहे.',
        hi: 'कुशावर्त तीर्थ: मंदिर के पास स्थित प्राचीन पाषाण कुंड।',
        en: 'Kushavarta Kund: Historic stone-stepped tank in town associated with sage Gautama and the Godavari.',
      },
      {
        mr: 'ब्रह्मगिरी पर्वत व निवृत्तीनाथ समाधी: त्र्यंबकेश्वर गावातून ब्रह्मगिरीकडे जाणाऱ्या पायऱ्या व संत निवृत्तीनाथ महाराज समाधी मंदिर.',
        hi: 'ब्रह्मगिरि पर्वत और संत निवृत्तिनाथ समाधि: पर्वतीय पगडंडी व वारकरी संप्रदाय का पावन स्थल।',
        en: 'Brahmagiri Hill & Sant Nivruttinath Samadhi: Stepped trail climbing the hills above town and the revered Varkari shrine.',
      },
    ],
    howToReach: {
      road: {
        mr: 'नाशिक सीबीएस येथून महाराष्ट्र राज्य परिवहन (MSRTC) च्या नियमित बस व खासगी वाहने त्र्यंबकेश्वरसाठी उपलब्ध असतात (४५ ते ६० मिनिटे).',
        hi: 'नाशिक सीबीएस से एमएसआरटीसी की नियमित बसें और निजी वाहन ४५–६० मिनट में त्र्यंबकेश्वर पहुँचाते हैं।',
        en: 'Frequent MSRTC state buses and road transport connect Nashik CBS to Trimbak in 45–60 minutes via Trimbak Road.',
      },
      rail: {
        mr: 'नाशिक रोड रेल्वे स्थानक (सुमारे ३८ किमी) हे सर्वात सोयीचे रेल्वे स्थानक आहे.',
        hi: 'नाशिक रोड रेलवे स्टेशन (लगभग ३८ किमी) सबसे निकटतम प्रमुख रेलवे स्टेशन है।',
        en: 'Nashik Road Railway Station (~38 km) is the closest major railhead.',
      },
      air: {
        mr: 'नाशिक (ओझर) विमानतळ सुमारे ५० किमी अंतरावर आहे.',
        hi: 'नाशिक (ओझर) हवाई अड्डा लगभग ५० किमी दूर है।',
        en: 'Nashik Airport (Ozar) is approximately 50 km away.',
      },
    },
    distances: [
      {
        from: { mr: 'नाशिक शहर', hi: 'नाशिक शहर', en: 'Nashik City' },
        distanceKm: '28 km',
        routeSummary: { mr: 'त्र्यंबक रोड मार्गे अंजनेरीवरून', hi: 'त्र्यंबक रोड (अंजनेरी होते हुए)', en: 'Via Trimbak Road past Anjaneri' },
      },
      {
        from: { mr: 'अंजनेरी पायथा', hi: 'अंजनेरी गांव', en: 'Anjaneri Base' },
        distanceKm: '8 km',
        routeSummary: { mr: 'नाशिक-त्र्यंबक राज्यमार्ग', hi: 'नाशिक-त्र्यंबक मार्ग', en: 'Direct along Nashik–Trimbak Road' },
      },
      {
        from: { mr: 'मुंबई', hi: 'मुंबई', en: 'Mumbai' },
        distanceKm: '175 km',
        routeSummary: { mr: 'इगतपुरी-घोटी-त्र्यंबक मार्गे', hi: 'इगतपुरी-घोटी-त्र्यंबक मार्ग', en: 'Via NH 160 to Ghoti, then Trimbak Road' },
      },
    ],
    bestTime: {
      mr: 'श्रावण महिना, पावसाळ्यातील हिरवळ (जुलै ते सप्टेंबर) आणि हिवाळा (ऑक्टोबर ते फेब्रुवारी). महाशिवरात्री व सोमवारी गर्दी अधिक असते.',
      hi: 'जुलाई से सितंबर (हरियाली के लिए) और अक्टूबर से फरवरी (सुहावने मौसम के लिए)। सोमवार व श्रावण में भीड़ अधिक रहती है।',
      en: 'July–September for lush misty hills around Brahmagiri, and October–February for pleasant weather. Expect heavy crowds on Mondays and during Shravan.',
    },
    timingsAndFeesNote: {
      mr: 'सामान्य दर्शनासाठी कोणतेही शुल्क नाही. दर्शन वेळा व विशेष दर्शन व्यवस्था त्र्यंबकेश्वर देवस्थान ट्रस्टच्या अधिकृत फलकानुसार तपासावी.',
      hi: 'सामान्य दर्शन निशुल्क है। समय व विशेष व्यवस्था देवस्थान ट्रस्ट के सूचना पट पर जाँचें।',
      en: 'General darshan is free. Darshan hours and queue rules are administered by Trimbakeshwar Devasthan Trust—verify on official boards.',
    },
    visitorInfo: {
      mr: 'मंदिर परिसरात मोबाईल व छायाचित्रणावर मर्यादा आहेत; अधिकृत लॉकर सुविधा वापरावी.',
      hi: 'मंदिर के भीतर मोबाइल व फोटोग्राफी के नियमों का पालन करें।',
      en: 'Mobile phones and cameras are restricted inside the inner sanctum; use designated storage counters.',
    },
    visitorTips: [
      { mr: 'सोमवार किंवा सुट्टीच्या दिवसांत रांगेत अतिरिक्त वेळ लागू शकतो—मंगळवार ते शुक्रवार भेट निवांत असते.', hi: 'मंगलवार से शुक्रवार के बीच भीड़ अपेक्षाकृत कम रहती है।', en: 'Visit Tuesday–Friday mornings for shorter darshan queues.' },
      { mr: 'ब्रह्मगिरी चढाई करायची असल्यास सकाळी लवकर निघावे व पाणी सोबत ठेवावे.', hi: 'ब्रह्मगिरि चढ़ाई के लिए सुबह जल्दी निकलें।', en: 'Start early if climbing the stepped Brahmagiri trail above town.' },
    ],
    nearbySlugs: ['anjaneri-hills-nashik', 'panchavati-nashik', 'myanmar-gate-igatpuri'],
    relatedBlogSlugs: ['anjaneri-trimbakeshwar-weekend-guide', 'panchavati-dawn-walk-nashik'],
  },
  {
    slug: 'anjaneri-hills-nashik',
    layoutType: 'fort',
    name: { mr: 'अंजनेरी पर्वत आणि किल्ला', hi: 'अंजनेरी पर्वत और किला', en: 'Anjaneri Hills & Fort' },
    district: { mr: 'नाशिक', hi: 'नाशिक', en: 'Nashik' },
    region: 'north-maharashtra',
    categories: ['forts-history', 'sahyadri-nature', 'weekend-getaways'],
    nearNashik: true,
    weekendPick: true,
    featured: true,
    distanceFromNashikKm: '20',
    coordinates: { lat: '19.9206° N', lng: '73.5712° E', mapQuery: 'Anjaneri+Fort,Nashik,Maharashtra' },
    coverImage: IMAGES.anjaneriPlateau,
    galleryImages: [
      {
        src: IMAGES.anjaneriPlateau,
        caption: {
          mr: 'अंजनेरी पठाराकडे जाणारी हिरव्यागार सह्याद्रीतील दगडी पायवाट',
          hi: 'अंजनेरी पठार की ओर जाती हुई हरित सह्याद्रि पत्थर की पगडंडी',
          en: 'Stone-stepped mountain trail winding up the Anjaneri plateau at dawn',
        },
      },
      {
        src: IMAGES.sahyadriWaterfall,
        caption: {
          mr: 'पावसाळ्यात त्र्यंबकेश्वर-अंजनेरी रांगांतील निसर्गरम्य धबधबे',
          hi: 'मानसून के दौरान सह्याद्रि पहाड़ियों से बहते प्राकृतिक झरने',
          en: 'Monsoon cascades across the Sahyadri escarpment near Nashik',
        },
      },
      {
        src: IMAGES.sahyadriFort,
        caption: {
          mr: 'सह्याद्रीतील डोंगररांगा व धुक्याने वेढलेली शिखरे',
          hi: 'सह्याद्रि पर्वतमाला और धुंध से घिरे शिखर',
          en: 'Highland basalt horizons across Maharashtra’s Sahyadri range',
        },
      },
    ],
    tagline: {
      mr: 'नाशिक-त्र्यंबकेश्वर मार्गावरील अंजनी मातेचे स्थान आणि निसर्गरम्य सह्याद्री ट्रेक',
      hi: 'नाशिक-त्र्यंबकेश्वर मार्ग पर अंजनी माता मंदिर और रमणीय सह्याद्रि ट्रेक',
      en: 'Traditional birthplace of Lord Hanuman and a rewarding stepped Sahyadri plateau trek',
    },
    introduction: {
      mr: 'अंजनेरी हा नाशिक-त्र्यंबकेश्वर मार्गावर नाशिकपासून सुमारे २० किमी अंतरावर असलेला प्रसिद्ध डोंगरकिल्ला व धार्मिक स्थळ आहे. परंपरेनुसार प्रभू हनुमानांचा जन्म येथे अंजनी मातेच्या पोटी झाला. प्राचीन जैन लेणी, तलाव आणि विस्तीर्ण पठार यामुळे इतिहास व निसर्गप्रेमींसाठी अंजनेरी विशेष आकर्षण आहे.',
      hi: 'अंजनेरी नाशिक-त्र्यंबकेश्वर मार्ग पर नाशिक से लगभग २० किमी दूर स्थित एक प्रसिद्ध पर्वत और ऐतिहासिक स्थल है। परंपरागत मान्यता के अनुसार यह भगवान हनुमान की जन्मस्थली है। प्राचीन गुफाएँ, झील और पठार ट्रेकर्स के लिए इसे विशेष बनाते हैं।',
      en: 'Rising along the Nashik–Trimbakeshwar range 20 km from Nashik, Anjaneri is traditionally revered as the birthplace of Lord Hanuman. Beyond devotion, its stepped trail passes ancient rock-cut Jain caves, a highland lake, and windswept grasslands.',
    },
    locationNote: {
      mr: 'अंजनेरी गाव, नाशिक-त्र्यंबक महामार्ग, जि. नाशिक (नाशिकपासून सुमारे २० किमी).',
      hi: 'अंजनेरी गाँव, नाशिक-त्र्यंबक रोड, जिला नाशिक (लगभग २० किमी)।',
      en: 'Anjaneri village along the Nashik–Trimbakeshwar highway, ~20 km west of Nashik.',
    },
    historyAndSignificance: {
      mr: 'अंजनेरीच्या पायथ्याशी आणि चढाईदरम्यान सुमारे ११व्या–१२व्या शतकातील प्राचीन जैन लेणी आणि मंदिरांचे अवशेष आढळतात. मध्ययुगीन काळात या पर्वतीय मार्गाचे सामरिक महत्त्व होते. जैवविविधतेसाठी ओळखले जाणारे अंजनेरी वनक्षेत्र अनेक दुर्मिळ पावसाळी वनस्पतींचे निवासस्थान आहे.',
      hi: 'अंजनेरी की पहाड़ी पर ११वीं–१२वीं शताब्दी की प्राचीन जैन गुफाएँ और ऐतिहासिक अवशेष मिलते हैं। यह क्षेत्र अपनी समृद्ध मानसून जैवविविधता और दुर्लभ वनस्पतियों के लिए भी जाना जाता है।',
      en: 'The slopes of Anjaneri preserve 11th–12th century rock-cut Jain caves and stone temple ruins. Recognized for its ecological significance, the Anjaneri Conservation Reserve hosts seasonal Sahyadri wildflowers and plateau biodiversity.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'अंजनी माता मंदिर आणि हनुमानाचे बालरूप मंदिर: पहिल्या पठारावर व शिखरावर असलेली शांत मंदिरे.',
        hi: 'अंजनी माता मंदिर और शिखर मंदिर: पहले पठार और ऊपरी शिखर पर स्थित प्रमुख मंदिर।',
        en: 'Anjani Mata Temple & Summit Shrine: Devotional shrines on the mid-plateau and upper crest.',
      },
      {
        mr: 'प्राचीन जैन लेणी व सीता गुंफा: चढाईच्या मार्गावरील कोरीव दगडी लेणी.',
        hi: 'प्राचीन जैन गुफाएँ: चढ़ाई मार्ग पर स्थित शैलकृत मूर्तियाँ और गुफाएँ।',
        en: 'Rock-Cut Jain Caves: Carved medieval shrines tucked into the basalt cliff face along the ascent.',
      },
      {
        mr: 'अंजनेरी तलाव आणि विस्तीर्ण पठार: पावसाळ्यात व हिवाळ्यात दिसणारे सह्याद्रीचे विहंगम दृश्य.',
        hi: 'पठार झील और सह्याद्रि दृश्य: ऊँचे पठार से ब्रह्मगिरि और आसपास की घाटियों का मनोरम दृश्य।',
        en: 'Plateau Pond & Valley Panoramas: Expansive views toward Brahmagiri and the surrounding valleys.',
      },
    ],
    howToReach: {
      road: {
        mr: 'नाशिकवरून त्र्यंबकेश्वरकडे जाणाऱ्या कोणत्याही बसने अंजनेरी फाट्यावर उतरता येते. तेथून पायथ्यापर्यंत रस्ता आहे.',
        hi: 'नाशिक से त्र्यंबकेश्वर जाने वाली बसें अंजनेरी फाटा पर रुकती हैं, जहाँ से पहाड़ी तलहटी पास ही है।',
        en: 'Board any Nashik–Trimbakeshwar bus or drive 20 km west to Anjaneri Phata, then proceed to the base village.',
      },
      rail: {
        mr: 'जवळचे रेल्वे स्थानक नाशिक रोड (सुमारे ३० किमी).',
        hi: 'निकटतम रेलवे स्टेशन नाशिक रोड (लगभग ३० किमी)।',
        en: 'Nearest railway station is Nashik Road (~30 km).',
      },
      air: {
        mr: 'नाशिक (ओझर) विमानतळ सुमारे ४२ किमी.',
        hi: 'नाशिक (ओझर) हवाई अड्डा लगभग ४२ किमी।',
        en: 'Nashik Airport (Ozar) is ~42 km away.',
      },
    },
    distances: [
      {
        from: { mr: 'नाशिक शहर', hi: 'नाशिक शहर', en: 'Nashik City' },
        distanceKm: '20 km',
        routeSummary: { mr: 'त्र्यंबक रोड मार्गे', hi: 'त्र्यंबक रोड मार्ग', en: 'Direct via Trimbak Road' },
      },
      {
        from: { mr: 'त्र्यंबकेश्वर', hi: 'त्र्यंबकेश्वर', en: 'Trimbakeshwar' },
        distanceKm: '8 km',
        routeSummary: { mr: 'नाशिक दिशेने त्र्यंबक रोडवर', hi: 'नाशिक की ओर त्र्यंबक रोड', en: 'Eastward along Trimbak Road' },
      },
    ],
    bestTime: {
      mr: 'जुलै ते फेब्रुवारी. पावसाळ्यात धुक्यामुळे पायऱ्या निसरड्या होऊ शकतात; सकाळी लवकर चढाई करणे सुरक्षित व आल्हाददायक ठरते.',
      hi: 'जुलाई से फरवरी। मानसून में सीढ़ियाँ फिसलन भरी हो सकती हैं; सुबह जल्दी चढ़ाई करना बेहतर है।',
      en: 'July to February. Stone steps become slippery during heavy rains; wear gripping footwear and start early in the morning.',
    },
    timingsAndFeesNote: {
      mr: 'अंजनेरी वनसंवर्धन क्षेत्राचे प्रवेश शुल्क व सकाळ-संध्याकाळची वेळ वनविभागाच्या तपासणी नाक्यावर (forest checkpoint) निश्चित केली जाते.',
      hi: 'वन संरक्षण क्षेत्र का प्रवेश शुल्क और समय वन विभाग चेकपोस्ट पर जाँचें।',
      en: 'Conservation entry fees and daylight trek hours are regulated at the Maharashtra Forest Department checkpoint at the base.',
    },
    visitorInfo: {
      mr: 'वरच्या भागात माकडांचा वावर असल्याने खाद्यपदार्थ उघड्यावर ठेवू नयेत व प्लास्टिक कचरा परत आणावा.',
      hi: 'पहाड़ी पर बंदरों से सावधान रहें और प्लास्टिक कचरा न फैलाएँ।',
      en: 'Carry sufficient drinking water, pack out all waste, and keep food tucked inside backpacks away from monkeys.',
    },
    visitorTips: [
      { mr: 'सकाळी ६:३० ते ७:३० दरम्यान चढाई सुरू करावी.', hi: 'सुबह जल्दी चढ़ाई शुरू करें।', en: 'Start climbing by 6:30–7:30 AM before midday sun.' },
      { mr: 'पावसाळ्यात घसरण न होणारे ट्रेकिंग शूज वापरावेत.', hi: 'अच्छी ग्रिप वाले ट्रेकिंग जूते पहनें।', en: 'Wear sturdy gripping trek shoes during monsoon months.' },
    ],
    nearbySlugs: ['trimbakeshwar-jyotirlinga', 'panchavati-nashik', 'dadasaheb-phalke-smarak'],
    relatedBlogSlugs: ['anjaneri-trimbakeshwar-weekend-guide'],
  },
  // {
  //   slug: 'gondeshwar-temple-sinnar',
  //   layoutType: 'temple',
  //   name: { mr: 'गोंदेश्वर मंदिर, सिन्नर', hi: 'गोंदेश्वर मंदिर, सिन्नर', en: 'Gondeshwar Temple, Sinnar' },
  //   district: { mr: 'नाशिक', hi: 'नाशिक', en: 'Nashik' },
  //   region: 'north-maharashtra',
  //   categories: ['temples-heritage', 'caves-architecture'],
  //   nearNashik: true,
  //   weekendPick: false,
  //   featured: true,
  //   distanceFromNashikKm: '30',
  //   coordinates: { lat: '19.8458° N', lng: '74.0005° E', mapQuery: 'Gondeshwar+Temple,Sinnar,Maharashtra' },
  //   coverImage: IMAGES.gondeshwarTemple,
  //   galleryImages: [
  //     {
  //       src: IMAGES.gondeshwarTemple,
  //       caption: {
  //         mr: 'सिन्नर येथील यादवकालीन पंचायतन शैलीतील गोंदेश्वर महादेव मंदिर',
  //         hi: 'सिन्नर में यादवकालीन पंचायतन शैली का गोंदेश्वर शिव मंदिर',
  //         en: 'Central Bhumija-style shikhara and stone courtyard at Gondeshwar Temple, Sinnar',
  //       },
  //     },
  //     {
  //       src: IMAGES.panchavatiGhats,
  //       caption: {
  //         mr: 'नाशिक जिल्ह्याचा समृद्ध पाषाण स्थापत्य वारसा',
  //         hi: 'नाशिक जिले की पाषाण स्थापत्य विरासत',
  //         en: 'Regional basalt heritage architecture across Nashik district',
  //       },
  //     },
  //   ],
  //   tagline: {
  //     mr: 'यादवकालीन भूमिज व हेमाडपंथी स्थापत्याचा उत्कृष्ट नमुना असलेले पंचायतन शिवमंदिर',
  //     hi: 'यादवकालीन भूमिज व हेमाडपंथी वास्तुकला का उत्कृष्ट उदाहरण — पंचायतन शिव मंदिर',
  //     en: '11th–12th century Yadava-era Panchayatan basalt Shiva temple protected by the ASI',
  //   },
  //   introduction: {
  //     mr: 'सिन्नर शहराच्या पूर्वेला असलेले गोंदेश्वर (गोविंदेश्वर) मंदिर हे महाराष्ट्रातील सर्वात सुंदर व सुस्थितीत असलेल्या मध्ययुगीन दगडी मंदिरांपैकी एक आहे. भारतीय पुरातत्व सर्वेक्षण (ASI) च्या संरक्षणाखाली असलेले हे मंदिर शांत प्रांगण व सूक्ष्म शिल्पकलेसाठी ओळखले जाते.',
  //     hi: 'सिन्नर नगर में स्थित गोंदेश्वर (गोविंदेश्वर) मंदिर महाराष्ट्र के सबसे सुंदर और संरक्षित मध्यकालीन पाषाण मंदिरों में गिना जाता है। भारतीय पुरातत्व सर्वेक्षण (ASI) द्वारा संरक्षित यह मंदिर अपनी बारीक नक्काशी के लिए प्रसिद्ध है।',
  //     en: 'Standing on the eastern edge of Sinnar, Gondeshwar (Govindeshwar) Temple is among the finest surviving medieval stone temples in Maharashtra. Protected by the Archaeological Survey of India (ASI), it rewards visitors with calm courtyards and intricate stone sculpture.',
  //   },
  //   locationNote: {
  //     mr: 'सिन्नर शहर, नाशिक-पुणे महामार्गाजवळ (NH 60), नाशिकपासून सुमारे ३० किमी.',
  //     hi: 'सिन्नर नगर, नाशिक-पुणे राजमार्ग (NH 60) के पास, नाशिक से लगभग ३० किमी।',
  //     en: 'Sinnar town near the Nashik–Pune Highway (NH 60), approximately 30 km southeast of Nashik.',
  //   },
  //   historyAndSignificance: {
  //     mr: 'इतिहासकारांच्या मते हे मंदिर ११व्या ते १२व्या शतकात सेऊण (यादव) राजवटीत बांधले गेले. पंचायतन रचनेनुसार मध्यभागी मुख्य शिवमंदिर असून त्याच्या चार कोपऱ्यांवर सूर्य, विष्णू, पार्वती आणि गणेश यांची चार उपमंदिरे उभारलेली आहेत. दगड एकमेकांत अडकवून (चुन्याशिवाय) बांधलेली ही वास्तू महाराष्ट्राच्या स्थापत्य कौशल्याची साक्ष देते.',
  //     hi: 'इतिहासकारों के अनुसार ११वीं–१२वीं शताब्दी में यादव काल में निर्मित यह मंदिर पंचायतन शैली में बना है—केंद्र में मुख्य शिव मंदिर और चारों कोनों पर सूर्य, विष्णु, पार्वती तथा गणेश के चार छोटे मंदिर स्थित हैं।',
  //     en: 'Attributed to the 11th–12th century Seuna (Yadava) period, Gondeshwar follows the classical Panchayatan plan: a central Shiva sanctum on a raised stone plinth flanked by four corner shrines dedicated to Surya, Vishnu, Parvati, and Ganesha, assembled in finely interlocked Deccan basalt.',
  //   },
  //   attractionsAndArchitecture: [
  //     {
  //       mr: 'भूमिज शैलीतील उंच शिखर आणि बाह्य भिंतींवरील रामायण-महाभारतातील शिल्पपट्टिका.',
  //       hi: 'भूमिज शैली का भव्य शिखर तथा बाहरी दीवारों पर रामायण-महाभारत की पाषाण नक्काशी।',
  //       en: 'Bhumija shikhara tower & narrative friezes depicting episodes from the epics along the exterior plinth.',
  //     },
  //     {
  //       mr: 'पाच मंदिरांचा पंचायतन संकुल आणि स्वतंत्र नंदीमंडप.',
  //       hi: 'पांच मंदिरों का पंचायतन परिसर और अलंकृत नंदी मंडप।',
  //       en: 'Complete five-shrine Panchayatan layout with a freestanding carved Nandi pavilion.',
  //     },
  //     {
  //       mr: 'जवळचे ऐश्वर्येश्वर मंदिर: सिन्नरमध्येच असलेले आणखी एक प्राचीन कोरीव मंदिर आवर्जून पाहण्याजोगे आहे.',
  //       hi: 'निकटवर्ती ऐश्वर्येश्वर मंदिर: सिन्नर में ही स्थित एक अन्य सुंदर प्राचीन पाषाण मंदिर।',
  //       en: 'Nearby Aeshwareshwar Temple: A smaller, intricately carved medieval temple also located within Sinnar.',
  //     },
  //   ],
  //   howToReach: {
  //     road: {
  //       mr: 'नाशिक-पुणे महामार्गावरून सिन्नर बसस्थानकापर्यंत सहज बस व खाजगी वाहनाने ४० ते ५० मिनिटांत पोहोचता येते.',
  //       hi: 'नाशिक-पुणे राजमार्ग (NH 60) द्वारा सिन्नर आसानी से ४०–५० मिनट में पहुँचा जा सकता है।',
  //       en: 'Direct 40–50 minute drive or MSRTC bus ride from Nashik along the Nashik–Pune highway (NH 60) to Sinnar.',
  //     },
  //     rail: {
  //       mr: 'नाशिक रोड रेल्वे स्थानक (सुमारे २३ किमी) हे सर्वात जवळचे स्थानक आहे.',
  //       hi: 'नाशिक रोड रेलवे स्टेशन (लगभग २३ किमी) सबसे निकटतम स्टेशन है।',
  //       en: 'Nashik Road Railway Station (~23 km) is the nearest railhead.',
  //     },
  //     air: {
  //       mr: 'शिर्डी विमानतळ (सुमारे ५० किमी) आणि नाशिक (ओझर) विमानतळ (सुमारे ४५ किमी).',
  //       hi: 'शिरडी हवाई अड्डा (~५० किमी) और नाशिक हवाई अड्डा (~४५ किमी)।',
  //       en: 'Nashik Airport (~45 km) and Shirdi Airport (~50 km) both serve the area.',
  //     },
  //   },
  //   distances: [
  //     {
  //       from: { mr: 'नाशिक शहर', hi: 'नाशिक शहर', en: 'Nashik City' },
  //       distanceKm: '30 km',
  //       routeSummary: { mr: 'एनएच ६० (नाशिक रोड-सिन्नर मार्गे)', hi: 'एनएच 60 मार्ग', en: 'Via NH 60 past Nashik Road' },
  //     },
  //     {
  //       from: { mr: 'शिर्डी', hi: 'शिरडी', en: 'Shirdi' },
  //       distanceKm: '60 km',
  //       routeSummary: { mr: 'सिन्नर-शिर्डी महामार्ग', hi: 'सिन्नर-शिरडी रोड', en: 'Via Sinnar–Shirdi Highway' },
  //     },
  //     {
  //       from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
  //       distanceKm: '180 km',
  //       routeSummary: { mr: 'एनएच ६० (नारायणगाव-संगमनेर मार्गे)', hi: 'एनएच 60 (संगमनेर मार्ग)', en: 'NH 60 via Narayangaon & Sangamner' },
  //     },
  //   ],
  //   bestTime: {
  //     mr: 'वर्षभर भेट देता येते; ऑक्टोबर ते मार्चदरम्यान दुपारचे ऊन सौम्य असल्याने दगडी शिल्पकला नीट पाहता येते. पहाटे व सूर्यास्तापूर्वीचा प्रकाश छायाचित्रणासाठी उत्तम.',
  //     hi: 'साल भर जाया जा सकता है; अक्टूबर से मार्च के बीच प्रातः या अपराह्न का समय नक्काशी देखने के लिए सर्वोत्तम है।',
  //     en: 'Accessible year-round; October to March offers pleasant walking weather. Morning and late afternoon light brings out the basalt relief carvings.',
  //   },
  //   timingsAndFeesNote: {
  //     mr: 'पुरातत्व खात्याचे (ASI) संरक्षित स्मारक; प्रवेश व दर्शनाच्या वेळा गेटवरील अधिकृत फलकावर पहाव्यात.',
  //     hi: 'ASI संरक्षित स्मारक; खुलने का समय और नियम मुख्य प्रवेश द्वार पर देखें।',
  //     en: 'ASI-protected monument—verify current visiting hours on the official notice board at the entrance.',
  //   },
  //   visitorInfo: {
  //     mr: 'ऐतिहासिक शिल्पांवर लिहिणे किंवा स्पर्श करणे टाळावे. सिन्नर येथे स्थानिक खानावळी आणि चहाची सोय आहे.',
  //     hi: 'कृपया ऐतिहासिक मूर्तियों को नुकसान न पहुँचाएँ और स्वच्छता बनाए रखें।',
  //     en: 'Respect ASI conservation guidelines and avoid leaning on or touching weathered carvings.',
  //   },
  //   visitorTips: [
  //     { mr: 'दुपारी ३:३० नंतर तिरप्या सूर्यप्रकाशात शिखराची कोरीव कला अधिक स्पष्ट दिसते.', hi: 'दोपहर ३:३० के बाद तिरछी धूप में नक्काशी बेहद सुंदर दिखती है।', en: 'Visit after 3:30 PM for crisp side-lighting across the stone reliefs.' },
  //     { mr: 'सिन्नर गावातीलच प्राचीन ऐश्वर्येश्वर मंदिर आवर्जून पहावे.', hi: 'पास ही स्थित ऐश्वर्येश्वर मंदिर भी अवश्य देखें।', en: 'Combine with Sinnar’s smaller carved Aeshwareshwar Temple nearby.' },
  //   ],
  //   nearbySlugs: ['nandur-madhmeshwar-bird-sanctuary', 'panchavati-nashik', 'dadasaheb-phalke-smarak'],
  //   relatedBlogSlugs: ['gondeshwar-temple-hemadpanthi-sinnar'],
  // }
  
{
  slug: 'gondeshwar-temple-sinnar',
  layoutType: 'temple',
  name: { mr: 'गोंदेश्वर मंदिर, सिन्नर', hi: 'गोंदेश्वर मंदिर, सिन्नर', en: 'Gondeshwar Temple, Sinnar' },
  district: { mr: 'नाशिक', hi: 'नाशिक', en: 'Nashik' },
  region: 'north-maharashtra',
  categories: ['temples-heritage', 'caves-architecture'],
  nearNashik: true,
  weekendPick: false,
  featured: true,
  distanceFromNashikKm: '30',
  coordinates: { lat: '19.866830971485335° N', lng: '74.03274261370542° E', mapQuery: 'Gondeshwar+Temple,Sinnar,Maharashtra' },
  coverImage: getCoverImage(DESTINATION_IMAGE_SETS.gondeshwarTemple),
  galleryImages: getGalleryImageUrls(DESTINATION_IMAGE_SETS.gondeshwarTemple).map((src, index) => {
      const captions = [
        {
          mr: 'सिन्नर येथील यादवकालीन पंचायतन शैलीतील गोंदेश्वर महादेव मंदिर',
          hi: 'सिन्नर में यादवकालीन पंचायतन शैली का गोंदेश्वर शिव मंदिर',
          en: 'Central Bhumija-style shikhara and stone courtyard at Gondeshwar Temple, Sinnar',
        },
        {
          mr: 'गोंदेश्वर मंदिराच्या बाह्य भिंतींवरील सूक्ष्म पाषाण शिल्पकला व कोरीव काम',
          hi: 'गोंदेश्वर मंदिर की बाहरी दीवारों पर सूक्ष्म पाषाण शिल्पकला और नक्काशी',
          en: 'Intricate basalt relief carvings and narrative friezes along the exterior temple walls',
        },
        {
          mr: 'पंचायतन रचनेतील कोपऱ्यावरील उपमंदिर आणि स्वतंत्र नंदीमंडप',
          hi: 'पंचायतन शैली में कोने का उपमंदिर और अलंकृत नंदी मंडप',
          en: 'Corner Panchayatan sub-shrine and freestanding carved Nandi pavilion',
        },
        {
          mr: 'भारतीय पुरातत्व सर्वेक्षण (ASI) संरक्षित शांत प्रांगण व हेमाडपंथी स्थापत्य',
          hi: 'भारतीय पुरातत्व सर्वेक्षण (ASI) द्वारा संरक्षित शांत प्रांगण एवं हेमाडपंथी स्थापत्य',
          en: 'ASI-protected stone courtyard and interlocked Hemadpanthi basalt architecture',
        },
      ];
      return {
        src,
        caption: captions[index] || captions[0],
      };
    }),
  tagline: {
    mr: 'नाशिक जिल्ह्यातील यादवकालीन शिवपंचायतन मंदिर – प्राचीन स्थापत्य आणि अप्रतिम दगडी शिल्पकलेचा वारसा',
    hi: 'नासिक जिले का यादवकालीन शिवपंचायतन मंदिर – प्राचीन वास्तुकला और सुंदर पत्थर की नक्काशी',
    en: 'Discover the Yadava-era Shiva Panchayatana Temple – an architectural heritage of Sinnar, Nashik',
  },
  introduction: {
    mr: 'नाशिक जिल्ह्यातील सिन्नर येथे असलेले गोंदेश्वर (गोविंदेश्वर) मंदिर हे महाराष्ट्रातील प्रसिद्ध ऐतिहासिक मंदिरांपैकी एक आहे. साधारण अकराव्या ते बाराव्या शतकातील यादवकालीन स्थापत्याचा सुंदर नमुना असलेल्या या मंदिरात भव्य दगडी बांधकाम, नक्षीदार खांब आणि अप्रतिम शिल्पकला पाहायला मिळते. शिवपंचायतन रचनेसाठी प्रसिद्ध असलेले गोंदेश्वर मंदिर सिन्नर आणि नाशिक परिसरातील इतिहासप्रेमी व पर्यटकांसाठी महत्त्वाचे पर्यटनस्थळ आहे.',
    hi: 'नासिक जिले के सिन्नर में स्थित गोंदेश्वर (गोविंदेश्वर) मंदिर महाराष्ट्र के प्रसिद्ध ऐतिहासिक मंदिरों में से एक है। लगभग ग्यारहवीं से बारहवीं शताब्दी के यादवकालीन स्थापत्य का सुंदर उदाहरण इस मंदिर में भव्य पत्थर का निर्माण, नक्काशीदार स्तंभ और आकर्षक मूर्तियां देखने को मिलती हैं। अपनी शिवपंचायतन संरचना के लिए प्रसिद्ध यह मंदिर सिन्नर और नासिक के प्रमुख ऐतिहासिक पर्यटन स्थलों में शामिल है।',
    en: 'Located in Sinnar, Nashik district, Gondeshwar (Govindeshwar) Temple is one of Maharashtra’s notable historical temples. Believed to date back to the 11th–12th century Yadava period, this ancient Shiva temple features impressive stone construction, carved pillars and intricate sculptures. Known for its Shiva Panchayatana layout, Gondeshwar Temple is an important heritage attraction for visitors exploring Sinnar and Nashik.',
  },
  locationNote: {
    mr: 'सिन्नर शहर, जिल्हा नाशिक, महाराष्ट्र. नाशिक शहरापासून अंदाजे ३० किमी अंतरावर.',
    hi: 'सिन्नर शहर, जिला नासिक, महाराष्ट्र। नासिक शहर से लगभग ३० किलोमीटर की दूरी पर।',
    en: 'Sinnar town, Nashik district, Maharashtra, approximately 30 km from Nashik city.',
  },
  historyAndSignificance: {
    mr: 'गोंदेश्वर मंदिराची निर्मिती यादव राजवटीच्या काळात, साधारण अकराव्या ते बाराव्या शतकादरम्यान झाल्याचे मानले जाते. स्थानिक ऐतिहासिक नोंदींमध्ये या मंदिराचा संबंध यादव किंवा गवळी प्रमुख राव शिंगुणी यांच्या वंशातील राव गोविंद यांच्याशी जोडला जातो. मंदिराची शिवपंचायतन रचना हे त्याचे प्रमुख वैशिष्ट्य आहे. मध्यभागी भगवान शिव यांचे मुख्य मंदिर असून चारही बाजूंना सूर्यदेव, भगवान विष्णू, देवी पार्वती आणि भगवान गणेश यांची उपमंदिरे आहेत. उपलब्ध माहितीनुसार ४ मार्च १९०९ रोजी या मंदिराला राष्ट्रीय संरक्षित स्मारक म्हणून घोषित करण्यात आले.',
    hi: 'गोंदेश्वर मंदिर का निर्माण यादव राजवंश के शासनकाल में लगभग ग्यारहवीं से बारहवीं शताब्दी के बीच हुआ माना जाता है। स्थानीय ऐतिहासिक विवरणों में इसका संबंध यादव या गवली प्रमुख राव शिंगुणी के वंशज राव गोविंद से जोड़ा जाता है। मंदिर की सबसे खास विशेषता इसकी शिवपंचायतन संरचना है। केंद्र में भगवान शिव का मुख्य मंदिर है और चारों ओर सूर्यदेव, भगवान विष्णु, देवी पार्वती तथा भगवान गणेश के उपमंदिर स्थित हैं। उपलब्ध जानकारी के अनुसार ४ मार्च १९०९ को इसे राष्ट्रीय संरक्षित स्मारक घोषित किया गया था।',
    en: 'Gondeshwar Temple is believed to have been built during the Yadava dynasty, approximately between the 11th and 12th centuries. Some local historical accounts associate its construction with Rao Govind, a descendant of the Yadava or Gavli chief Rao Shinguni. Its distinctive feature is the Shiva Panchayatana layout, with a central shrine dedicated to Lord Shiva and four subsidiary shrines associated with Surya, Vishnu, Parvati and Ganesha. Available references mention that the temple was declared a nationally protected monument on 4 March 1909.',
  },
  attractionsAndArchitecture: [
    {
      mr: 'मध्यभागी भगवान शिव यांचे मुख्य मंदिर आणि चारही बाजूंना सूर्य, विष्णू, पार्वती व गणपती यांची उपमंदिरे असलेली वैशिष्ट्यपूर्ण शिवपंचायतन रचना.',
      hi: 'केंद्र में भगवान शिव का मुख्य मंदिर और चारों ओर सूर्य, विष्णु, पार्वती तथा गणेश के उपमंदिरों वाली विशिष्ट शिवपंचायतन संरचना।',
      en: 'Distinctive Shiva Panchayatana layout with a central Shiva shrine and four subsidiary shrines dedicated to Surya, Vishnu, Parvati and Ganesha.',
    },
    {
      mr: 'हेमाडपंती आणि भूमिज-नागर स्थापत्यशैलीचा प्रभाव असलेली दगडी रचना, उंच शिखरे आणि नक्षीदार खांब.',
      hi: 'हेमाडपंथी और भूमिज-नागर वास्तुकला के प्रभाव वाली पत्थर की संरचना, ऊंचे शिखर और नक्काशीदार स्तंभ।',
      en: 'Stone architecture influenced by Hemadpanthi and Bhumija-Nagara styles, featuring temple shikharas and carved pillars.',
    },
    {
      mr: 'मंदिराच्या भिंतींवरील देवदेवता, सुरसुंदरी आणि पौराणिक प्रसंगांची कोरीव शिल्पे.',
      hi: 'मंदिर की दीवारों पर देवी-देवताओं, सुरसुंदरियों और पौराणिक प्रसंगों की सुंदर पत्थर की नक्काशी।',
      en: 'Intricate stone sculptures depicting deities, Sursundaris and scenes from Hindu mythology.',
    },
  ],
  howToReach: {
    road: {
      mr: 'नाशिक शहरापासून सिन्नर साधारण ३० किमी अंतरावर आहे. नाशिक-सिन्नर मार्गाने खासगी वाहन किंवा उपलब्ध सार्वजनिक वाहतुकीने सिन्नरला पोहोचता येते.',
      hi: 'नासिक शहर से सिन्नर लगभग ३० किलोमीटर दूर है। नासिक-सिन्नर मार्ग से निजी वाहन या उपलब्ध सार्वजनिक परिवहन द्वारा यहां पहुंचा जा सकता है।',
      en: 'Sinnar is approximately 30 km from Nashik. Visitors can reach the town by private vehicle or available public transport via the Nashik–Sinnar road.',
    },
    rail: {
      mr: 'नाशिक रोड रेल्वे स्थानक हे सिन्नर परिसरासाठी जवळचे प्रमुख रेल्वे स्थानक आहे.',
      hi: 'नासिक रोड रेलवे स्टेशन सिन्नर क्षेत्र के लिए निकटतम प्रमुख रेलवे स्टेशन है।',
      en: 'Nashik Road Railway Station is the nearest major railway station serving the Sinnar area.',
    },
    air: {
      mr: 'नाशिक (ओझर) विमानतळ किंवा शिर्डी विमानतळावरून पुढे रस्त्याने सिन्नरला पोहोचता येते.',
      hi: 'नासिक (ओझर) हवाई अड्डे या शिरडी हवाई अड्डे से सड़क मार्ग द्वारा सिन्नर पहुंचा जा सकता है।',
      en: 'Visitors can continue by road to Sinnar from Nashik (Ozar) Airport or Shirdi Airport.',
    },
  },
  distances: [
    {
      from: { mr: 'नाशिक शहर', hi: 'नाशिक शहर', en: 'Nashik City' },
      distanceKm: '30 km',
      routeSummary: { mr: 'नाशिक-सिन्नर मार्ग', hi: 'नासिक-सिन्नर मार्ग', en: 'Via Nashik–Sinnar Road' },
    },
    {
      from: { mr: 'शिर्डी', hi: 'शिरडी', en: 'Shirdi' },
      distanceKm: '60 km',
      routeSummary: { mr: 'सिन्नर-शिर्डी मार्ग', hi: 'सिन्नर-शिरडी मार्ग', en: 'Via Sinnar–Shirdi Road' },
    },
    {
      from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
      distanceKm: '180 km',
      routeSummary: { mr: 'नाशिक-सिन्नर मार्गे', hi: 'नासिक-सिन्नर मार्ग से', en: 'Via Nashik–Sinnar Road' },
    },
  ],
  bestTime: {
    mr: 'गोंदेश्वर मंदिराला वर्षभर भेट देता येते. ऑक्टोबर ते मार्च हा काळ सिन्नर आणि नाशिक परिसरातील पर्यटनासाठी तुलनेने अनुकूल असतो. सकाळी किंवा दुपारनंतर मंदिरातील दगडी शिल्पकला आणि स्थापत्य शांतपणे पाहता येते.',
    hi: 'गोंदेश्वर मंदिर में साल भर जाया जा सकता है। अक्टूबर से मार्च के बीच सिन्नर और नासिक क्षेत्र का मौसम पर्यटन के लिए अपेक्षाकृत अनुकूल रहता है। सुबह या दोपहर बाद मंदिर की पत्थर की नक्काशी और वास्तुकला देखना अच्छा रहता है।',
    en: 'Gondeshwar Temple can be visited throughout the year. October to March generally offers more comfortable weather for exploring Sinnar and Nashik. Morning and late afternoon are suitable for observing the stone carvings and temple architecture.',
  },
  timingsAndFeesNote: {
    mr: 'गोंदेश्वर मंदिर हे संरक्षित ऐतिहासिक स्मारक आहे. प्रवेश आणि भेटीच्या वेळांबाबत अद्ययावत माहितीसाठी मंदिराच्या प्रवेशद्वारावरील अधिकृत सूचना तपासाव्यात.',
    hi: 'गोंदेश्वर मंदिर एक संरक्षित ऐतिहासिक स्मारक है। प्रवेश शुल्क और समय की नवीनतम जानकारी के लिए प्रवेश द्वार पर लगे आधिकारिक सूचना-पट्ट को देखें।',
    en: 'Gondeshwar Temple is a protected historical monument. Check the official notice board at the entrance for current visiting hours and entry information.',
  },
  visitorInfo: {
    mr: 'मंदिरातील प्राचीन शिल्पे आणि दगडी बांधकाम हा मौल्यवान वारसा आहे. शिल्पांवर लिहिणे, त्यांना नुकसान पोहोचवणे किंवा स्पर्श करणे टाळावे. मंदिर परिसर स्वच्छ ठेवावा.',
    hi: 'मंदिर की प्राचीन मूर्तियां और पत्थर की संरचना महत्वपूर्ण विरासत हैं। नक्काशी पर लिखने, उन्हें नुकसान पहुंचाने या छेड़छाड़ करने से बचें। मंदिर परिसर को स्वच्छ रखें।',
    en: 'The ancient sculptures and stone structures are valuable heritage. Avoid writing on, touching or damaging the carvings, and help keep the temple परिसर clean.',
  },
  visitorTips: [
    { mr: 'मंदिरातील कोरीव शिल्पे, खांब आणि शिखरे पाहण्यासाठी थोडा वेळ राखून ठेवा.', hi: 'मंदिर की नक्काशी, स्तंभ और शिखर देखने के लिए पर्याप्त समय रखें।', en: 'Allow enough time to explore the temple carvings, pillars and shikharas.' },
    { mr: 'सिन्नरमधील इतर ऐतिहासिक ठिकाणांची माहिती घेऊन एकत्र भेटीचे नियोजन करा.', hi: 'सिन्नर के अन्य ऐतिहासिक स्थलों की जानकारी लेकर एक साथ यात्रा की योजना बनाएं।', en: 'Explore other historical attractions in Sinnar and plan them together as part of your visit.' },
  ],
  nearbySlugs: ['nandur-madhmeshwar-bird-sanctuary', 'panchavati-nashik', 'dadasaheb-phalke-smarak'],
  relatedBlogSlugs: ['gondeshwar-temple-hemadpanthi-sinnar'],
},
  {
    slug: 'nandur-madhmeshwar-bird-sanctuary',
    layoutType: 'nature',
    name: { mr: 'नांदूर मधमेश्वर पक्षी अभयारण्य', hi: 'नांदूर मधमेश्वर पक्षी अभयारण्य', en: 'Nandur Madhmeshwar Bird Sanctuary' },
    district: { mr: 'नाशिक', hi: 'नाशिक', en: 'Nashik' },
    region: 'north-maharashtra',
    categories: ['wildlife', 'lakes-dams', 'sahyadri-nature'],
    nearNashik: true,
    weekendPick: true,
    featured: true,
    distanceFromNashikKm: '45',
    coordinates: { lat: '20.0156° N', lng: '74.1066° E', mapQuery: 'Nandur+Madhmeshwar+Bird+Sanctuary,Nashik,Maharashtra' },
    coverImage: IMAGES.nandurMadhmeshwar,
    galleryImages: [
      {
        src: IMAGES.nandurMadhmeshwar,
        caption: {
          mr: 'गोदावरी आणि कादवा संगमावरील शांत पाणथळ क्षेत्र व स्थलांतरित पक्षी',
          hi: 'गोदावरी और कादवा संगम पर शांत आर्द्रभूमि और प्रवासी पक्षी',
          en: 'Sunrise over the wetland reeds and migratory waterbirds at Nandur Madhmeshwar',
        },
      },
      {
        src: IMAGES.sahyadriWaterfall,
        caption: {
          mr: 'नाशिक जिल्ह्यातील समृद्ध निसर्ग व जलस्रोत',
          hi: 'नाशिक जिले की प्राकृतिक जल संपदा',
          en: 'Rich river-basin ecosystems across Nashik district',
        },
      },
    ],
    tagline: {
      mr: 'महाराष्ट्राचे पहिले रामसर पाणथळ क्षेत्र आणि हिवाळी स्थलांतरित पक्ष्यांचे नंदनवन',
      hi: 'महाराष्ट्र की पहली रामसर आर्द्रभूमि और शीतकालीन प्रवासी पक्षियों का शांत आश्रय',
      en: 'Maharashtra’s first Ramsar Wetland of International Importance at the Godavari–Kadwa confluence',
    },
    introduction: {
      mr: 'निफाड तालुक्यात गोदावरी आणि कादवा नद्यांच्या संगमावर असलेले नांदूर मधमेश्वर पक्षी अभयारण्य निसर्गप्रेमी व पक्षी निरीक्षकांसाठी अत्यंत महत्त्वाचे ठिकाण आहे. २०१९ मध्ये या पाणथळ क्षेत्राला महाराष्ट्रातील पहिले ‘रामसर स्थळ’ म्हणून आंतरराष्ट्रीय मान्यता मिळाली.',
      hi: 'निफाड तहसील में गोदावरी और कादवा नदियों के संगम पर स्थित नांदूर मधमेश्वर पक्षी अभयारण्य पक्षी प्रेमियों के लिए एक प्रमुख गंतव्य है। वर्ष २०१९ में इसे महाराष्ट्र की पहली अंतरराष्ट्रीय रामसर आर्द्रभूमि घोषित किया गया।',
      en: 'Formed at the confluence of the Godavari and Kadwa rivers in Niphad taluka, Nandur Madhmeshwar Bird Sanctuary is renowned for rich aquatic birdlife. In 2019, it became Maharashtra’s first Ramsar Wetland Site of International Importance.',
    },
    locationNote: {
      mr: 'चापडगाव / नांदूर मधमेश्वर, ता. निफाड, जि. नाशिक (नाशिकपासून सुमारे ४५ किमी पूर्वेस).',
      hi: 'तहसील निफाड, जिला नाशिक (नाशिक शहर से लगभग ४५ किमी पूर्व)।',
      en: 'Niphad taluka, Nashik district, approximately 45 km east of Nashik city.',
    },
    historyAndSignificance: {
      mr: '१९०७–१९१३ दरम्यान ब्रिटिश काळात सिंचनासाठी गोदावरी-कादवा संगमावर बंधारा (pick-up weir) बांधला गेला. कालांतराने गाळ साचून तयार झालेल्या लहान बेटांवर व दलदलीच्या क्षेत्रात शेकडो प्रजातींच्या स्थानिक व स्थलांतरित पक्ष्यांसाठी समृद्ध अधिवास निर्माण झाला. १९८६ मध्ये महाराष्ट्र शासनाने या भागाला पक्षी अभयारण्य म्हणून घोषित केले.',
      hi: 'बीसवीं शताब्दी के प्रारंभ में सिंचाई हेतु बने बंधारे के कारण यहाँ उथली झील और टापुओं का निर्माण हुआ, जो धीरे-धीरे पक्षियों का समृद्ध आवास बन गया। १९८६ में इसे अभयारण्य और २०१९ में रामसर स्थल का दर्जा मिला।',
      en: 'Originally created by an early 20th-century stone irrigation weir across the Godavari–Kadwa junction, siltation gradually formed shallow marshes and reed islands ideal for waterfowl. Declared a sanctuary in 1986, it earned Ramsar status in 2019.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'पक्षी निरीक्षण मनोरे (Watchtowers) आणि निसर्ग माहिती केंद्र (Interpretation Centre).',
        hi: 'पक्षी अवलोकन मचान (वॉचटावर) और वन विभाग का प्रकृति सूचना केंद्र।',
        en: 'Forest Department watchtowers and Nature Interpretation Centre overlooking the marshland.',
      },
      {
        mr: 'हिवाळी स्थलांतरित पक्षी: फ्लेमिंगो, स्पूनबिल, करकोचे, बदके, पेंटेड स्टॉर्क आणि विविध जलपक्षी (ऋतुनुसार दर्शन).',
        hi: 'शीतकालीन प्रवासी पक्षी: स्पूनबिल, स्टॉर्क, बगुले, बत्तख और अनेक जलपक्षी (मौसम के अनुसार)।',
        en: 'Seasonal avifauna: Waders, storks, ibises, herons, and winter migratory waterfowl depending on water levels.',
      },
      {
        mr: 'दगडी मधमेश्वर बंधारा आणि शांत ग्रामीण निसर्ग.',
        hi: 'ऐतिहासिक पाषाण बंधारा और शांत ग्रामीण परिवेश।',
        en: 'Historic stone pickup weir and tranquil rural riverfront views.',
      },
    ],
    howToReach: {
      road: {
        mr: 'नाशिकहून निफाड किंवा सायखेडा-चापडगाव मार्गे सुमारे १ तास १५ मिनिटांत वाहनाने पोहोचता येते.',
        hi: 'नाशिक से निफाड या सायखेडा मार्ग द्वारा कार या बस से लगभग सवा घंटे में पहुँचा जा सकता है।',
        en: 'About 1 hour 15 minutes by road from Nashik via Saykheda or Niphad.',
      },
      rail: {
        mr: 'निफाड रेल्वे स्थानक (सुमारे १५ किमी) आणि नाशिक रोड (सुमारे ३८ किमी).',
        hi: 'निफाड रेलवे स्टेशन (~१५ किमी) और नाशिक रोड (~३८ किमी)।',
        en: 'Niphad Railway Station (~15 km) and Nashik Road (~38 km).',
      },
      air: {
        mr: 'नाशिक (ओझर) विमानतळ सुमारे ३५ किमी अंतरावर आहे.',
        hi: 'नाशिक (ओझर) हवाई अड्डा लगभग ३५ किमी दूर है।',
        en: 'Nashik Airport (Ozar) is approximately 35 km away.',
      },
    },
    distances: [
      {
        from: { mr: 'नाशिक शहर', hi: 'नाशिक शहर', en: 'Nashik City' },
        distanceKm: '45 km',
        routeSummary: { mr: 'सायखेडा-चापडगाव मार्गे', hi: 'सायखेडा-चापडगांव मार्ग', en: 'Via Saykheda and Chapadgaon' },
      },
      {
        from: { mr: 'सिन्नर', hi: 'सिन्नर', en: 'Sinnar' },
        distanceKm: '32 km',
        routeSummary: { mr: 'नायगाव-चापडगाव ग्रामीण मार्गे', hi: 'नायगांव-चापडगांव मार्ग', en: 'Via Naigaon rural highway' },
      },
    ],
    bestTime: {
      mr: 'नोव्हेंबर ते फेब्रुवारी हा स्थलांतरित पक्ष्यांसाठी सर्वोत्तम हंगाम. सूर्योदयानंतर पहाटे ६:३० ते ९:३० ही वेळ पक्षी निरीक्षणासाठी उत्तम असते.',
      hi: 'नवंबर से फरवरी प्रवासी पक्षियों के लिए सर्वोत्तम समय है। सुबह सूर्योदय के बाद शांत वातावरण में पक्षी अधिक सक्रिय रहते हैं।',
      en: 'November to February is peak winter migration season. Early mornings right after sunrise offer the calmest light and active birdlife.',
    },
    timingsAndFeesNote: {
      mr: 'अभयारण्य महाराष्ट्र वनविभागाच्या व्यवस्थापनाखाली आहे. प्रवेश वेळ, तिकीट व कॅमेरा शुल्क गेटवरील अधिकृत फलकानुसार तपासावे.',
      hi: 'महाराष्ट्र वन विभाग द्वारा संचालित; प्रवेश समय व कैमरा शुल्क गेट काउंटर पर जाँचें।',
      en: 'Managed by Maharashtra Forest Department—verify current gate hours, entry tickets, and camera fees at the entrance counter.',
    },
    visitorInfo: {
      mr: 'शांतता पाळावी, भडक रंगाचे कपडे टाळावेत आणि दुर्बीण सोबत ठेवावी.',
      hi: 'शांति बनाए रखें, हल्के प्राकृतिक रंग के कपड़े पहनें और दूरबीन साथ रखें।',
      en: 'Wear muted earth tones, keep voices low, stay on marked trails, and carry binoculars.',
    },
    visitorTips: [
      { mr: 'सूर्योदयाच्या सुमारास पोहोचल्यास पक्ष्यांची हालचाल सर्वाधिक दिसते.', hi: 'सूर्योदय के समय पहुँचने पर पक्षी सबसे अधिक सक्रिय मिलते हैं।', en: 'Arrive near sunrise when feeding activity along the reed beds peaks.' },
      { mr: 'सिन्नरचे गोंदेश्वर मंदिर (३२ किमी) या भेटीसोबत सहज जोडता येते.', hi: 'इसे सिन्नर के गोंदेश्वर मंदिर के साथ एक दिन में देखा जा सकता है।', en: 'Pair an early morning birding visit with Gondeshwar Temple in Sinnar (32 km away).' },
    ],
    nearbySlugs: ['gondeshwar-temple-sinnar', 'panchavati-nashik'],
    relatedBlogSlugs: ['nandur-madhmeshwar-birdwatching-guide'],
  },
  {
    slug: 'dadasaheb-phalke-smarak',
    layoutType: 'nature',
    name: { mr: 'दादासाहेब फाळके स्मारक, नाशिक', hi: 'दादासाहेब फाल्के स्मारक, नाशिक', en: 'Dadasaheb Phalke Smarak, Nashik' },
    district: { mr: 'नाशिक', hi: 'नाशिक', en: 'Nashik' },
    region: 'north-maharashtra',
    categories: ['caves-architecture', 'weekend-getaways'],
    nearNashik: true,
    weekendPick: false,
    featured: false,
    distanceFromNashikKm: '8',
    coordinates: { lat: '19.9415° N', lng: '73.7491° E', mapQuery: 'Dadasaheb+Phalke+Smarak,Nashik,Maharashtra' },
    coverImage: IMAGES.pandavleniCaves,
    galleryImages: [
      {
        src: IMAGES.pandavleniCaves,
        caption: {
          mr: 'फाळके स्मारकाच्या वरच्या डोंगरावरील प्राचीन त्रिरश्मी (पांडवलेणी) बौद्ध लेणी',
          hi: 'दादासाहेब फाल्के स्मारक के ठीक ऊपर स्थित प्राचीन पांडवलेणी बौद्ध गुफाएँ',
          en: 'Ancient rock-cut Pandavleni (Trirashmi) Buddhist caves overlooking Dadasaheb Phalke Smarak',
        },
      },
      {
        src: IMAGES.panchavatiGhats,
        caption: {
          mr: 'नाशिक शहराचा ऐतिहासिक वारसा परिसर',
          hi: 'नाशिक शहर की सांस्कृतिक विरासत',
          en: 'Historic cultural heritage across Nashik city',
        },
      },
    ],
    tagline: {
      mr: 'पांडवलेणीच्या पायथ्याशी भारतीय चित्रपटसृष्टीचे जनक दादासाहेब फाळके यांचे स्मारक',
      hi: 'पांडवलेणी की तलहटी में भारतीय सिनेमा के जनक दादासाहेब फाल्के को समर्पित स्मारक',
      en: 'Memorial and exhibition complex honoring cinema pioneer Dadasaheb Phalke beneath the Pandavleni hills',
    },
    introduction: {
      mr: 'मुंबई-आग्रा महामार्गावर (NH 160) पांडवलेणी (त्रिरश्मी लेणी) डोंगराच्या पायथ्याशी भारतीय चित्रपटसृष्टीचे जनक धुंडिराज गोविंद ऊर्फ दादासाहेब फाळके यांचे भव्य स्मारक उभारले आहे. नाशिक शहरापासून अवघ्या ८ किमी अंतरावरील हे ठिकाण कुटुंबासह भेटीसाठी लोकप्रिय आहे.',
      hi: 'मुंबई-आगरा राजमार्ग पर पांडवलेणी पहाड़ी की तलहटी में भारतीय सिनेमा के जनक दादासाहेब फाल्के का स्मारक स्थित है। नाशिक शहर से मात्र ८ किमी दूर यह स्थान पांडवलेणी गुफाओं की यात्रा के साथ आसानी से देखा जा सकता है।',
      en: 'Located at the base of the Pandavleni (Trirashmi) Caves along NH 160, Dadasaheb Phalke Smarak commemorates Dhundiraj Govind Phalke—pioneer of Indian cinema and creator of Raja Harishchandra (1913). Just 8 km from central Nashik, it pairs naturally with a visit to the ancient caves above.',
    },
    locationNote: {
      mr: 'पांडवलेणी पायथा, मुंबई-आग्रा महामार्ग (NH 160), नाशिकपासून सुमारे ८ किमी.',
      hi: 'पांडवलेणी तलहटी, मुंबई-आगरा राजमार्ग, नाशिक से लगभग ८ किमी।',
      en: 'Base of Pandavleni Caves, Mumbai–Agra Highway (NH 160), ~8 km southwest of Nashik.',
    },
    historyAndSignificance: {
      mr: 'दादासाहेब फाळके यांचा जन्म नाशिक जिल्ह्यातील त्र्यंबकेश्वर येथे झाला आणि त्यांनी १९१३ मध्ये भारताचा पहिला पूर्ण लांबीचा मूकपट ‘राजा हरिश्चंद्र’ तयार केला. त्यांच्या कार्याची स्मृती जपण्यासाठी नाशिक महानगरपालिकेने हे स्मारक, प्रदर्शन दालन आणि उद्यान विकसित केले आहे. वरच्या डोंगरावर इ.स.पूर्व काळातील प्राचीन बौद्ध त्रिरश्मी (पांडवलेणी) लेणी आहेत.',
      hi: 'त्र्यंबकेश्वर (नाशिक जिला) में जन्मे दादासाहेब फाल्के ने १९१३ में भारत की पहली पूर्ण लंबाई की मूक फिल्म ‘राजा हरिश्चंद्र’ बनाई थी। उनके योगदान को समर्पित इस परिसर के ठीक ऊपर प्राचीन पांडवलेणी बौद्ध गुफाएँ स्थित हैं।',
      en: 'Born in Trimbakeshwar in Nashik district, Phalke directed India’s first full-length feature film, Raja Harishchandra (1913). The memorial complex features exhibition galleries, open gardens, and direct access to the trail climbing up to the ancient Buddhist Trirashmi (Pandavleni) Caves.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'दादासाहेब फाळके जीवनपट व चित्रपट इतिहास प्रदर्शन दालन.',
        hi: 'दादासाहेब फाल्के के जीवन व प्रारंभिक भारतीय सिनेमा पर आधारित प्रदर्शनी।',
        en: 'Exhibition hall documenting Dadasaheb Phalke’s life and early Indian cinema milestones.',
      },
      {
        mr: 'पांडवलेणी (त्रिरश्मी लेणी): स्मारकाच्या मागील पायऱ्यांनी पोहोचता येणारी २४ प्राचीन बौद्ध लेणी.',
        hi: 'पांडवलेणी गुफाएँ: परिसर के ठीक ऊपर स्थित प्राचीन बौद्ध शैलकृत गुफाएँ।',
        en: 'Pandavleni (Trirashmi) Caves: Ancient rock-cut Buddhist viharas and chaityas situated immediately above the complex.',
      },
      {
        mr: 'विस्तीर्ण उद्यान आणि पांडवलेणी डोंगराची पार्श्वभूमी.',
        hi: 'हरा-भरा उद्यान और पांडवलेणी पहाड़ी का सुंदर परिदृश्य।',
        en: 'Landscaped lawns set directly beneath the steep basalt face of Pandavleni hill.',
      },
    ],
    howToReach: {
      road: {
        mr: 'नाशिक सीबीएस किंवा मुंबई नाका येथून शहर बस व ऑटो-रिक्षाने १५–२० मिनिटांत पोहोचता येते.',
        hi: 'नाशिक सीबीएस या मुंबई नाका से ऑटो या सिटी बस से १५–२० मिनट में पहुँचा जा सकता है।',
        en: '15–20 minutes by auto-rickshaw or city bus from Nashik CBS along NH 160.',
      },
      rail: {
        mr: 'नाशिक रोड रेल्वे स्थानक (सुमारे ११ किमी).',
        hi: 'नाशिक रोड रेलवे स्टेशन (~११ किमी)।',
        en: 'Nashik Road Railway Station (~11 km).',
      },
      air: {
        mr: 'नाशिक (ओझर) विमानतळ सुमारे २८ किमी.',
        hi: 'नाशिक हवाई अड्डा (~२८ किमी)।',
        en: 'Nashik Airport (Ozar) is ~28 km away.',
      },
    },
    distances: [
      {
        from: { mr: 'नाशिक सीबीएस', hi: 'नाशिक सीबीएस', en: 'Nashik CBS' },
        distanceKm: '8 km',
        routeSummary: { mr: 'मुंबई-आग्रा महामार्ग (NH 160)', hi: 'मुंबई-आगरा रोड', en: 'Via Mumbai–Agra Highway (NH 160)' },
      },
      {
        from: { mr: 'इगतपुरी', hi: 'इगतपुरी', en: 'Igatpuri' },
        distanceKm: '38 km',
        routeSummary: { mr: 'एनएच १६० (नाशिक दिशेने)', hi: 'एनएच 160 मार्ग', en: 'Northeast along NH 160' },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मार्चदरम्यान सकाळी पांडवलेणी लेणी पाहून नंतर स्मारक पाहणे सोयीचे ठरते.',
      hi: 'अक्टूबर से मार्च के बीच सुबह या शाम का समय अनुकूल है।',
      en: 'October to March. Pairing an early morning climb to Pandavleni Caves with a visit to the memorial below makes a balanced half-day itinerary.',
    },
    timingsAndFeesNote: {
      mr: 'स्मारक उद्यान, प्रदर्शन दालन व पांडवलेणीचे प्रवेश शुल्क आणि वेळा स्थानिक प्रशासन / ASI फलकावर तपासाव्यात.',
      hi: 'प्रदर्शनी व पांडवलेणी का समय तथा प्रवेश शुल्क स्थानीय काउंटर पर जाँचें।',
      en: 'Gallery timings and ASI ticket counters for Pandavleni Caves are posted at the respective entrances.',
    },
    visitorInfo: {
      mr: 'पांडवलेणी चढाईसाठी पाण्याची बाटली व आरामदायक बूट सोबत ठेवावेत.',
      hi: 'पांडवलेणी चढ़ाई के लिए पानी और आरामदायक जूते साथ रखें।',
      en: 'Carry drinking water and comfortable walking shoes if climbing the steps to Pandavleni Caves.',
    },
    visitorTips: [
      { mr: 'सकाळी ८ वाजण्यापूर्वी पांडवलेणी चढल्यास ऊन लागत नाही.', hi: 'सुबह जल्दी गुफाओं की चढ़ाई आरामदायक रहती है।', en: 'Climb to Pandavleni before 8:00 AM for cooler stone steps.' },
    ],
    nearbySlugs: ['panchavati-nashik', 'anjaneri-hills-nashik', 'myanmar-gate-igatpuri'],
    relatedBlogSlugs: ['phalke-smarak-pandavleni-nashik-trail'],
  },
  {
    slug: 'myanmar-gate-igatpuri',
    layoutType: 'nature',
    name: { mr: 'म्यानमार गेट आणि धम्मगिरी, इगतपुरी', hi: 'म्यांमार गेट और धम्मगिरि, इगतपुरी', en: 'Myanmar Gate & Dhammagiri, Igatpuri' },
    district: { mr: 'नाशिक', hi: 'नाशिक', en: 'Nashik' },
    region: 'north-maharashtra',
    categories: ['sahyadri-nature', 'waterfalls', 'weekend-getaways'],
    nearNashik: true,
    weekendPick: true,
    featured: true,
    distanceFromNashikKm: '45',
    coordinates: { lat: '19.7019° N', lng: '73.5539° E', mapQuery: 'Dhammagiri+Myanmar+Gate,Igatpuri,Maharashtra' },
    coverImage: IMAGES.myanmarGate,
    galleryImages: [
      {
        src: IMAGES.myanmarGate,
        caption: {
          mr: 'इगतपुरीच्या धुक्यांनी वेढलेल्या डोंगरांच्या पार्श्वभूमीवरील म्यानमार गेट',
          hi: 'इगतपुरी की हरी-भरी धुंधभरी पहाड़ियों के बीच स्थित म्यांमार गेट',
          en: 'Ornate Burmese-style Myanmar Gate framed by misty Sahyadri monsoon hills in Igatpuri',
        },
      },
      {
        src: IMAGES.sahyadriWaterfall,
        caption: {
          mr: 'पावसाळ्यातील इगतपुरी व कसारा घाट परिसरातील निसर्गरम्य धबधबे',
          hi: 'मानसून के दौरान इगतपुरी और कसारा घाट के हरे-भरे झरने',
          en: 'Monsoon waterfalls tumbling down basalt cliffs around Igatpuri',
        },
      },
      {
        src: IMAGES.anjaneriPlateau,
        caption: {
          mr: 'नाशिक–इगतपुरी सह्याद्री डोंगररांग',
          hi: 'नाशिक–इगतपुरी सह्याद्रि पर्वत श्रृंखला',
          en: 'Emerald hills along the Nashik–Igatpuri Sahyadri crest',
        },
      },
    ],
    tagline: {
      mr: 'इगतपुरीतील विपश्यना केंद्राचे सुवर्ण बर्मी प्रवेशद्वार आणि सह्याद्रीतील पावसाळी शांतता',
      hi: 'इगतपुरी में विपश्यना अकादमी का बर्मी शैली का प्रवेशद्वार और सह्याद्रि की शांत वादियाँ',
      en: 'Burmese pagoda-style gateway of Dhammagiri Vipassana Academy amidst the misty Igatpuri hills',
    },
    introduction: {
      mr: 'मुंबई-नाशिक महामार्गावरील इगतपुरी हे सह्याद्रीच्या कुशीत वसलेले शांत थंड हवेचे ठिकाण आहे. येथील धम्मगिरी विपश्यना आंतरराष्ट्रीय केंद्राचे ‘म्यानमार गेट’ हे बर्मी स्थापत्यशैलीतील सुवर्ण प्रवेशद्वार आणि आजूबाजूच्या हिरव्या डोंगररांगा प्रवाशांचे लक्ष वेधून घेतात.',
      hi: 'मुंबई-नाशिक राजमार्ग पर बसा इगतपुरी सह्याद्रि की पहाड़ियों से घिरा एक शांत पर्वतीय नगर है। यहाँ स्थित विपश्यना अंतरराष्ट्रीय अकादमी (धम्मगिरि) का बर्मी शैली का म्यांमार गेट और मानसून की हरियाली इसे विशेष बनाती है।',
      en: 'Set atop the Kasara Ghat pass on the Mumbai–Nashik corridor, Igatpuri is known for cool monsoon clouds and green valleys. Its most photographed landmark, Myanmar Gate, marks the entrance to the Vipassana International Academy (Dhammagiri), framed dramatically by Sahyadri peaks.',
    },
    locationNote: {
      mr: 'इगतपुरी शहर, जि. नाशिक (नाशिकपासून सुमारे ४५ किमी आणि मुंबईपासून सुमारे १२० किमी).',
      hi: 'इगतपुरी, जिला नाशिक (नाशिक से लगभग ४५ किमी और मुंबई से लगभग १२० किमी)।',
      en: 'Igatpuri town, Nashik district (~45 km southwest of Nashik, ~120 km northeast of Mumbai).',
    },
    historyAndSignificance: {
      mr: 'धम्मगिरी येथील विपश्यना आंतरराष्ट्रीय केंद्राची स्थापना १९७६ मध्ये आचार्य स. ना. गोयंका यांनी केली. प्राचीन भारतीय ध्यानपद्धती विपश्यना म्यानमारमध्ये जतन राहिली आणि पुन्हा भारतात आली—या सांस्कृतिक नात्याचे प्रतीक म्हणून बर्मी पॅगोडा शैलीतील प्रवेशद्वार उभारण्यात आले आहे.',
      hi: 'धम्मगिरि विपश्यना केंद्र की स्थापना १९७६ में आचार्य सत्यनारायण गोयंका द्वारा की गई थी। भारत और म्यांमार के बीच विपश्यना ध्यान परंपरा के ऐतिहासिक संबंध को यह बर्मी शैली का प्रवेशद्वार दर्शाता है।',
      en: 'Founded in 1976 by S. N. Goenka, Dhammagiri is one of the world’s largest centers for teaching Vipassana meditation. The ornate Burmese gateway honors the preservation of the ancient Vipassana tradition in Myanmar prior to its return to India.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'म्यानमार गेट: पारंपरिक बर्मी सुवर्ण नक्षीकाम असलेले भव्य प्रवेशद्वार आणि शांत वृक्षराजी.',
        hi: 'म्यांमार गेट: पारंपरिक बर्मी पगोडा स्थापत्य शैली का भव्य स्वर्णिम प्रवेशद्वार।',
        en: 'Myanmar Gate: Multi-tiered golden Burmese archway set along a tree-lined hillside approach.',
      },
      {
        mr: 'कसारा घाट व इगतपुरी परिसर: पावसाळ्यात असंख्य धबधबे, धुके आणि भातशेतीचे विहंगम दृश्य.',
        hi: 'कसारा घाट और इगतपुरी की वादियाँ: मानसून के झरने, धुंध और हरियाली से भरे दृश्य।',
        en: 'Kasara Ghat & Surroundings: Monsoon waterfalls, misty valleys, and views toward the Kalsubai–Alang range.',
      },
      {
        mr: 'भावली धरण आणि त्रिंगलवाडी किल्ला: इगतपुरी परिसरातील पाहण्याजोगी निसर्गरम्य ठिकाणे.',
        hi: 'भावली बांध और त्रिंगलवाडी किला: इगतपुरी के आसपास के प्रमुख प्राकृतिक व ऐतिहासिक स्थल।',
        en: 'Bhavali Dam & Tringalwadi Fort: Scenic reservoir and historic hill fort situated nearby.',
      },
    ],
    howToReach: {
      road: {
        mr: 'नाशिकहून NH 160 महामार्गाने सुमारे १ तासात, तर मुंबईहून समृद्धी किंवा जुन्या आग्रा महामार्गाने २.५ ते ३ तासांत पोहोचता येते.',
        hi: 'नाशिक से एनएच 160 द्वारा लगभग १ घंटे और मुंबई से लगभग ३ घंटे में पहुँचा जा सकता है।',
        en: '1 hour from Nashik or ~2.5–3 hours from Mumbai via NH 160 / Samruddhi corridor.',
      },
      rail: {
        mr: 'इगतपुरी रेल्वे स्थानक (मध्य रेल्वे) म्यानमार गेटपासून अवघ्या २ किमी अंतरावर आहे.',
        hi: 'इगतपुरी रेलवे स्टेशन (मध्य रेलवे) म्यांमार गेट से मात्र २ किमी दूर है।',
        en: 'Igatpuri Railway Station on the Central Line lies barely 2 km from Myanmar Gate.',
      },
      air: {
        mr: 'नाशिक (ओझर) विमानतळ सुमारे ६५ किमी आणि मुंबई विमानतळ सुमारे १२५ किमी.',
        hi: 'नाशिक हवाई अड्डा (~६५ किमी) और मुंबई हवाई अड्डा (~१२५ किमी)।',
        en: 'Nashik Airport (~65 km) and Mumbai Airport (~125 km).',
      },
    },
    distances: [
      {
        from: { mr: 'नाशिक शहर', hi: 'नाशिक शहर', en: 'Nashik City' },
        distanceKm: '45 km',
        routeSummary: { mr: 'मुंबई-आग्रा महामार्ग (NH 160)', hi: 'एनएच 160 (घोटी मार्ग)', en: 'NH 160 via Ghoti' },
      },
      {
        from: { mr: 'मुंबई (ठाणे मार्गे)', hi: 'मुंबई', en: 'Mumbai' },
        distanceKm: '120 km',
        routeSummary: { mr: 'कसारा घाट मार्गे NH 160', hi: 'कसारा घाट मार्ग', en: 'Via Thane and Kasara Ghat' },
      },
    ],
    bestTime: {
      mr: 'जुलै ते सप्टेंबर (पावसाळी धुके व धबधबे) आणि ऑक्टोबर ते फेब्रुवारी (थंड, स्वच्छ हवामान).',
      hi: 'जुलाई से सितंबर (मानसून के लिए) और अक्टूबर से फरवरी (सुखद ठंड के लिए)।',
      en: 'July to September for monsoon mist and greenery, or October to February for clear highland air.',
    },
    timingsAndFeesNote: {
      mr: 'धम्मगिरी हे सक्रिय ध्यानकेंद्र आहे; मुख्य ध्यान परिसरात केवळ नोंदणीकृत साधकांना प्रवेश असतो. अभ्यागत नियम केंद्राच्या गेटवर तपासावेत.',
      hi: 'यह सक्रिय ध्यान केंद्र है; आंतरिक ध्यान परिसर केवल पंजीकृत साधकों के लिए है।',
      en: 'Dhammagiri is an active meditation center with no commercial entry ticket; inner meditation halls are strictly restricted to enrolled students.',
    },
    visitorInfo: {
      mr: 'गेटजवळ शांतता पाळणे बंधनकारक असून अभ्यागत प्रवेश व छायाचित्रण याबाबत केंद्राच्या नियमांचा आदर करावा.',
      hi: 'कृपया परिसर में पूर्ण शांति बनाए रखें और नियमों का सम्मान करें।',
      en: 'Maintain complete silence near the gateway and follow on-site visitor and photography rules.',
    },
    visitorTips: [
      { mr: 'पावसाळ्यात मध्य रेल्वेने इगतपुरीला येणे सर्वात आरामदायी ठरते.', hi: 'मानसून में ट्रेन से इगतपुरी पहुँचना बेहद सुविधाजनक है।', en: 'Taking a Central Railway train into Igatpuri avoids foggy Kasara Ghat driving.' },
      { mr: 'मोठा आवाज किंवा संगीत पूर्णतः टाळावे.', hi: 'ध्यान केंद्र के पास शोर न करें।', en: 'Keep phones silent and avoid loud group chatter near the academy.' },
    ],
    nearbySlugs: ['trimbakeshwar-jyotirlinga', 'dadasaheb-phalke-smarak', 'anjaneri-hills-nashik'],
    relatedBlogSlugs: ['igatpuri-myanmar-gate-monsoon-guide'],
  },
  {
    slug: 'kamakhya-devi-temple-nashik',
    layoutType: 'temple',
    name: { mr: 'कामाख्या देवी मंदिर, नाशिक परिसर', hi: 'कामाख्या देवी मंदिर, नाशिक क्षेत्र', en: 'Kamakhya Devi Temple, Nashik Region' },
    district: { mr: 'नाशिक', hi: 'नाशिक', en: 'Nashik' },
    region: 'north-maharashtra',
    categories: ['temples-heritage', 'sahyadri-nature'],
    nearNashik: true,
    weekendPick: false,
    featured: false,
    distanceFromNashikKm: '35',
    coordinates: { lat: '20.12° N', lng: '73.85° E', mapQuery: 'Kamakhya+Devi+Temple,Nashik,Maharashtra' },
    coverImage: IMAGES.gondeshwarTemple,
    galleryImages: [
      {
        src: IMAGES.gondeshwarTemple,
        caption: {
          mr: 'नाशिक जिल्ह्यातील ग्रामीण व डोंगर परिसरातील शांत मंदिर परंपरा',
          hi: 'नाशिक जिले के शांत ग्रामीण और पर्वतीय मंदिर परिवेश की झलक',
          en: 'Quiet rural temple surroundings in the Nashik district landscape',
        },
      },
    ],
    tagline: {
      mr: 'नाशिक परिसरातील शांत ग्रामीण वातावरणात वसलेले देवीचे भक्तिस्थान',
      hi: 'नाशिक क्षेत्र के शांत ग्रामीण परिवेश में स्थित शक्ति उपासना का मंदिर',
      en: 'Peaceful regional Shakti shrine set amidst the quiet rural hills of Nashik district',
    },
    introduction: {
      mr: 'नाशिक जिल्ह्यात अनेक प्राचीन व प्रादेशिक शक्तिस्थाने आहेत, त्यापैकी कामाख्या देवी मंदिर हे स्थानिक भाविकांमध्ये श्रद्धास्थान म्हणून ओळखले जाते. शहराच्या गजबजाटापासून दूर शांत ग्रामीण परिसरात वसलेल्या या मंदिरात नवरात्र व पौर्णिमेला भाविकांची उपस्थिती असते.',
      hi: 'नाशिक जिले के ग्रामीण अंचल में स्थित कामाख्या देवी मंदिर स्थानीय श्रद्धालुओं के बीच आस्था का शांत केंद्र है। शहर के शोरगुल से दूर स्थित इस मंदिर में नवरात्रि और विशेष तिथियों पर दर्शनार्थी आते हैं।',
      en: 'Tucked away from city traffic in the rural stretches of Nashik district, Kamakhya Devi Temple is visited by local devotees seeking quiet darshan. Its calm countryside setting makes it a reflective stop alongside Nashik’s wider heritage circuit.',
    },
    locationNote: {
      mr: 'नाशिक जिल्हा परिसर (प्रवासापूर्वी अचूक ग्रामीण मार्ग व स्थानिक फलक तपासून घ्यावेत).',
      hi: 'नाशिक जिला क्षेत्र (यात्रा से पहले सटीक ग्रामीण सड़क मार्ग की स्थानीय पुष्टि कर लें)।',
      en: 'Rural Nashik district (confirm exact village turn-off via local signage or navigation before departure).',
    },
    attractionsAndArchitecture: [
      {
        mr: 'शांत गर्भगृह आणि ग्रामीण परिसरातील मोकळे प्रांगण.',
        hi: 'शांत गर्भगृह और खुला ग्रामीण मंदिर प्रांगण।',
        en: 'Peaceful sanctum and open rural temple courtyard.',
      },
      {
        mr: 'परिसरातील शेती व सह्याद्रीच्या लहान टेकड्यांचे निसर्गरम्य दृश्य.',
        hi: 'आसपास के खेतों और पहाड़ियों का शांत प्राकृतिक वातावरण।',
        en: 'Surrounding farmland and gentle foothill countryside views.',
      },
    ],
    howToReach: {
      road: {
        mr: 'नाशिक शहरातून खाजगी वाहन किंवा स्थानिक राज्य परिवहन बसने जवळच्या मुख्य गावापर्यंत पोहोचून मंदिराकडे जाता येते.',
        hi: 'नाशिक शहर से निजी वाहन या स्थानीय बस सेवा द्वारा मंदिर तक पहुँचा जा सकता है।',
        en: 'Best reached by private vehicle or local transport from Nashik city; confirm the final village road locally.',
      },
      rail: {
        mr: 'नाशिक रोड हे जिल्ह्यातील प्रमुख रेल्वे स्थानक आहे.',
        hi: 'नाशिक रोड जिले का प्रमुख रेलवे स्टेशन है।',
        en: 'Nashik Road is the primary railway hub serving the district.',
      },
      air: {
        mr: 'नाशिक (ओझर) विमानतळ हे सर्वात जवळचे विमानतळ आहे.',
        hi: 'नाशिक (ओझर) हवाई अड्डा निकटतम विमानतल है।',
        en: 'Nashik Airport (Ozar) is the closest airport.',
      },
    },
    distances: [
      {
        from: { mr: 'नाशिक शहर', hi: 'नाशिक शहर', en: 'Nashik City' },
        distanceKm: '~30–40 km',
        routeSummary: { mr: 'नाशिक जिल्हा राज्यमार्ग व स्थानिक ग्रामीण रस्ता', hi: 'जिला राजमार्ग व ग्रामीण सड़क', en: 'Via district highway and local village approach' },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मार्च आणि नवरात्रोत्सव. दुपारी ऊन तीव्र असल्याने सकाळची वेळ उत्तम.',
      hi: 'अक्टूबर से मार्च तथा नवरात्रि। सुबह का समय दर्शन के लिए सबसे उपयुक्त रहता है।',
      en: 'October to March and Navratri. Morning visits are most comfortable.',
    },
    timingsAndFeesNote: {
      mr: 'प्रवेश शुल्क नाही; ग्रामीण मंदिराच्या दर्शन वेळा स्थानिक पातळीवर खात्री कराव्यात.',
      hi: 'कोई प्रवेश शुल्क नहीं; दर्शन समय स्थानीय स्तर पर जाँचें।',
      en: 'Free entry; verify local rural shrine timings on arrival.',
    },
    visitorInfo: {
      mr: 'ग्रामीण भागातील मंदिर असल्याने पिण्याचे पाणी सोबत ठेवावे. मंदिराचे पावित्र्य व स्वच्छता राखावी.',
      hi: 'पीने का पानी साथ रखें और मंदिर परिसर की स्वच्छता बनाए रखें।',
      en: 'Carry drinking water and keep the peaceful rural premises clean.',
    },
    visitorTips: [
      { mr: 'सकाळच्या शांत वेळेत भेट देणे सोयीचे ठरते.', hi: 'सुबह के समय दर्शन अधिक सुगम रहता है।', en: 'Plan a morning visit before rural midday heat.' },
    ],
    nearbySlugs: ['panchavati-nashik', 'gondeshwar-temple-sinnar'],
    relatedBlogSlugs: ['panchavati-dawn-walk-nashik'],
  },
  {
    slug: 'raigad-fort-maharashtra',
    layoutType: 'fort',
    name: { mr: 'किल्ले रायगड', hi: 'रायगढ़ किला', en: 'Raigad Fort' },
    district: { mr: 'रायगड', hi: 'रायगढ़', en: 'Raigad' },
    region: 'konkan',
    categories: ['forts-history', 'sahyadri-nature', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: true,
    coordinates: { lat: '18.2347° N', lng: '73.4464° E', mapQuery: 'Raigad+Fort,Mahad,Maharashtra' },
    coverImage: IMAGES.sahyadriFort,
    galleryImages: [
      {
        src: IMAGES.sahyadriFort,
        caption: {
          mr: 'सह्याद्रीच्या उंच कड्यावरील ऐतिहासिक मराठा दुर्ग स्थापत्य',
          hi: 'सह्याद्रि की ऊँची पहाड़ी पर स्थित ऐतिहासिक मराठा दुर्ग वास्तुकला',
          en: 'Basalt ramparts and ridge views across the historic Sahyadri hills',
        },
      },
      {
        src: IMAGES.sahyadriWaterfall,
        caption: {
          mr: 'पावसाळ्यातील रायगड व सह्याद्री घाटातील निसर्ग',
          hi: 'मानसून में सह्याद्रि पर्वतों की हरियाली और झरने',
          en: 'Monsoon greenery cascading down steep Sahyadri cliffs',
        },
      },
      {
        src: IMAGES.anjaneriPlateau,
        caption: {
          mr: 'सह्याद्रीतील ऐतिहासिक डोंगरवाटा',
          hi: 'सह्याद्रि की प्राचीन पर्वतीय पगडंडी',
          en: 'Stepped stone mountain trails across Maharashtra forts',
        },
      },
    ],
    tagline: {
      mr: 'छत्रपती शिवाजी महाराजांच्या हिंदवी स्वराज्याची ऐतिहासिक राजधानी',
      hi: 'छत्रपति शिवाजी महाराज के मराठा साम्राज्य की ऐतिहासिक राजधानी',
      en: 'The storied hill capital of the Maratha Empire where Chhatrapati Shivaji Maharaj was crowned in 1674',
    },
    introduction: {
      mr: 'रायगड जिल्ह्यातील महाड तालुक्यात सह्याद्रीच्या उंच डोंगरावर वसलेला रायगड हा महाराष्ट्राच्या इतिहासातील अत्यंत अभिमानास्पद दुर्ग आहे. ६ जून १६७४ रोजी येथे छत्रपती शिवाजी महाराजांचा राज्याभिषेक सोहळा संपन्न झाला.',
      hi: 'रायगढ़ जिले के महाड क्षेत्र में सह्याद्रि की ऊँची पहाड़ी पर स्थित रायगढ़ किला मराठा साम्राज्य की राजधानी था। ६ जून १६७४ को यहीं छत्रपति शिवाजी महाराज का भव्य राज्याभिषेक हुआ था।',
      en: 'Crowning a steep Sahyadri ridge in Mahad taluka, Raigad Fort served as the capital of Chhatrapati Shivaji Maharaj’s Swarajya. On 6 June 1674, his coronation took place here, making the hill plateau one of Maharashtra’s most revered heritage sites.',
    },
    locationNote: {
      mr: 'पाचाड गावाजवळ, ता. महाड, जि. रायगड (पुण्यापासून सुमारे १४० किमी, मुंबईपासून सुमारे १७० किमी).',
      hi: 'पाचाड गाँव के पास, महाड, जिला रायगढ़ (पुणे से ~१४० किमी, मुंबई से ~१७० किमी)।',
      en: 'Near Pachad village, Mahad taluka, Raigad district (~140 km from Pune, ~170 km from Mumbai).',
    },
    historyAndSignificance: {
      mr: 'पूर्वी ‘रायरी’ म्हणून ओळखल्या जाणाऱ्या या दुर्गम डोंगराची निवड छत्रपती शिवाजी महाराजांनी राजधानीसाठी केली आणि हिरोजी इंदुलकर यांनी येथे राजसदर, बाजारपेठ, जगदीश्वर मंदिर, होळीचा माळ आणि भक्कम महादरवाजा उभारला. आजही गडावरील वास्तूंचे अवशेष तत्कालीन नगररचना व स्थापत्य शास्त्राची साक्ष देतात.',
      hi: 'पहले ‘रायरी’ के नाम से प्रसिद्ध इस अभेद्य पहाड़ी को छत्रपति शिवाजी महाराज ने अपनी राजधानी बनाया और वास्तुकार हिरोजी इंदुलकर ने यहाँ राजदरबार, बाजारपेठ, महादरवाजा और जगदीश्वर मंदिर का निर्माण किया।',
      en: 'Originally called Rairi, the precipitous massif was fortified and rebuilt by chief architect Hiroji Indulkar into an entire royal citadel—complete with the Raj Sabha (court), Bazaar Peth, Jagadishwar Temple, Nagarkhana, and towering Maha Darwaza.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'महादरवाजा व चित्तदरवाजा: शत्रूला सहज भेदू न येणारी कल्पक बुरूज रचना.',
        hi: 'महादरवाजा और चित्तदरवाजा: सामरिक दृष्टि से निर्मित सुदृढ़ प्रवेशद्वार।',
        en: 'Maha Darwaza & Chitta Darwaza: Strategically angled basalt fortifications guarding the ascent.',
      },
      {
        mr: 'राजसदर, नगारखाना आणि बाजारपेठ: ध्वनिक्षेपण शास्त्राचा उत्कृष्ट नमुना असलेले राजसदर व घोड्यावरून खरेदी करता येईल अशी बाजारपेठ.',
        hi: 'राजदरबार, नगारखाना और बाजारपेठ: उत्कृष्ट ध्वनि-स्थापत्य और ऐतिहासिक नगर नियोजन।',
        en: 'Raj Sabha, Nagarkhana & Bazaar Peth: Acoustic royal court and elevated stone market street.',
      },
      {
        mr: 'जगदीश्वर मंदिर, छत्रपती शिवाजी महाराज समाधी, टकमक टोक आणि हिरकणी बुरूज.',
        hi: 'जगदीश्वर मंदिर, समाधि स्थल, टकमक टोक और हिरकणी बुर्ज।',
        en: 'Jagadishwar Temple, Samadhi of Chhatrapati Shivaji Maharaj, Takmak Tok, and Hirakani Buruj.',
      },
    ],
    howToReach: {
      road: {
        mr: 'पुण्याहून ताम्हिणी घाट किंवा वरंधा घाट मार्गे महाड-पाचाड येथे पोहोचता येते. मुंबईहून मुंबई-गोवा महामार्गाने (NH 66) महाडमार्गे पाचाडला जाता येते.',
        hi: 'पुणे से ताम्हिणी या वरंधा घाट होते हुए और मुंबई से एनएच 66 (महाड मार्ग) द्वारा पाचाड पहुँचा जा सकता है।',
        en: 'Accessible by road from Pune via Tamhini/Varandha Ghat (~140 km) and from Mumbai via NH 66 through Mahad (~170 km) to Pachad base.',
      },
      rail: {
        mr: 'कोकण रेल्वेवरील वीर (Veer) रेल्वे स्थानक महाडजवळ सुमारे ४० किमी अंतरावर आहे.',
        hi: 'कोंकण रेलवे पर वीर (Veer) रेलवे स्टेशन लगभग ४० किमी दूर है।',
        en: 'Veer Railway Station on the Konkan Railway line is roughly 40 km from the fort base.',
      },
      air: {
        mr: 'पुणे विमानतळ (~१४५ किमी) आणि मुंबई विमानतळ (~१७५ किमी).',
        hi: 'पुणे (~१४५ किमी) और मुंबई (~१७५ किमी) निकटतम हवाई अड्डे हैं।',
        en: 'Pune Airport (~145 km) and Mumbai Airport (~175 km).',
      },
    },
    distances: [
      {
        from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
        distanceKm: '140 km',
        routeSummary: { mr: 'ताम्हिणी घाट-माणगाव-पाचाड मार्गे', hi: 'ताम्हिणी घाट-माणगांव मार्ग', en: 'Via Tamhini Ghat, Mangaon & Pachad' },
      },
      {
        from: { mr: 'मुंबई', hi: 'मुंबई', en: 'Mumbai' },
        distanceKm: '170 km',
        routeSummary: { mr: 'मुंबई-गोवा महामार्ग (NH 66) महाडमार्गे', hi: 'एनएच 66 (महाड मार्ग)', en: 'NH 66 via Mahad to Pachad' },
      },
    ],
    bestTime: {
      mr: 'नोव्हेंबर ते मार्च हा गड फिरण्यासाठी उत्तम काळ. पावसाळ्यात धुके व जोरदार वाऱ्यामुळे टकमक टोकाजवळ अत्यंत काळजी घ्यावी.',
      hi: 'नवंबर से मार्च किले के भ्रमण के लिए सर्वोत्तम समय है। मानसून में तेज हवा और फिसलन के कारण सावधानी आवश्यक है।',
      en: 'November to March offers clear views and safe walking conditions. During monsoon, high winds and mist require extra caution near cliff edges.',
    },
    timingsAndFeesNote: {
      mr: 'पाचाड येथून सुमारे १,७००+ पायऱ्यांनी पायी चढता येते किंवा रायगड रोपवेने जाता येते. ASI प्रवेश व रोपवे तिकीट दर अधिकृत काऊंटरवर तपासावेत.',
      hi: 'पाचाड से पैदल चढ़ाई या रायगढ़ रोपवे उपलब्ध है; ASI व रोपवे शुल्क काउंटर पर जाँचें।',
      en: 'Climb via the 1,700+ stone steps from Pachad or use Raigad Ropeway; verify current ASI monument and ropeway ticket rates on-site.',
    },
    visitorInfo: {
      mr: 'गडाचे ऐतिहासिक पावित्र्य व स्वच्छता जपावी. संपूर्ण गड पाहण्यासाठी किमान ४ ते ५ तास वेळ हातात ठेवावा.',
      hi: 'किले की ऐतिहासिक गरिमा और स्वच्छता बनाए रखें; पूरे भ्रमण के लिए ४–५ घंटे रखें।',
      en: 'Allow at least 4–5 hours on the summit plateau and strictly maintain heritage cleanliness.',
    },
    visitorTips: [
      { mr: 'सकाळी लवकर पाचाडला पोहोचल्यास रोपवे रांग आणि दुपारचे ऊन टाळता येते.', hi: 'सुबह जल्दी पहुँचने से रोपवे की भीड़ से बचा जा सकता है।', en: 'Reach Pachad early morning to avoid weekend ropeway queues.' },
      { mr: 'टोपी, पिण्याचे पाणी आणि आरामदायक शूज सोबत ठेवावेत.', hi: 'टोपी, पानी और मजबूत जूते साथ रखें।', en: 'Carry sun protection, drinking water, and walking shoes for the sprawling plateau.' },
    ],
    nearbySlugs: ['tarkarli-sindhudurg-konkan', 'myanmar-gate-igatpuri'],
    relatedBlogSlugs: ['anjaneri-trimbakeshwar-weekend-guide'],
  },
  {
    slug: 'tarkarli-sindhudurg-konkan',
    layoutType: 'coastal',
    name: { mr: 'तारकर्ली आणि किल्ले सिंधुदुर्ग, कोकण', hi: 'तारकर्ली और सिंधुदुर्ग किला, कोंकण', en: 'Tarkarli & Sindhudurg Fort, Konkan' },
    district: { mr: 'सिंधुदुर्ग', hi: 'सिंधुदुर्ग', en: 'Sindhudurg' },
    region: 'konkan',
    categories: ['konkan-beaches', 'forts-history', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: true,
    coordinates: { lat: '16.0405° N', lng: '73.4628° E', mapQuery: 'Sindhudurg+Fort+Tarkarli,Malvan,Maharashtra' },
    coverImage: IMAGES.konkanCoast,
    galleryImages: [
      {
        src: IMAGES.konkanCoast,
        caption: {
          mr: 'कोकणचा जांभा दगडातील किनारा, नारळीच्या बागा आणि समुद्रातील ऐतिहासिक जलदुर्ग',
          hi: 'कोंकण का लेटराइट तट, नारियल के बाग और अरब सागर में स्थित ऐतिहासिक जलदुर्ग',
          en: 'Laterite coastal cliffs, coconut groves, and a historic sea fort along the Konkan coast',
        },
      },
      {
        src: IMAGES.sahyadriFort,
        caption: {
          mr: 'मराठा साम्राज्याचा डोंगरी व सागरी दुर्ग स्थापत्य वारसा',
          hi: 'मराठा साम्राज्य की दुर्ग स्थापत्य विरासत',
          en: 'Maratha fortification architecture spanning the Sahyadris to the Konkan sea',
        },
      },
    ],
    tagline: {
      mr: 'मालवण किनाऱ्यावरील ऐतिहासिक जलदुर्ग सिंधुदुर्ग आणि तारकर्लीचा स्वच्छ समुद्रकिनारा',
      hi: 'मालवण तट पर ऐतिहासिक जलदुर्ग सिंधुदुर्ग और तारकर्ली का शांत स्वच्छ समुद्र तट',
      en: 'Chhatrapati Shivaji Maharaj’s 17th-century island sea fort off Malvan and the clear backwaters of Tarkarli',
    },
    introduction: {
      mr: 'सिंधुदुर्ग जिल्ह्यातील मालवण आणि तारकर्ली परिसर कोकणच्या सागरी इतिहासाचा आणि निसर्गसौंदर्याचा संगम आहे. अरबी समुद्रातील कुरटे बेटावर उभारलेला अभेद्य सिंधुदुर्ग जलदुर्ग आणि कर्ली नदीच्या मुखाजवळील तारकर्ली किनारा कोकण भ्रमंतीचे प्रमुख केंद्र आहे.',
      hi: 'सिंधुदुर्ग जिले का मालवण और तारकर्ली क्षेत्र कोंकण के सामुद्रिक इतिहास और प्राकृतिक सौंदर्य का अनूठा संगम है। अरब सागर में कुरटे द्वीप पर निर्मित सिंधुदुर्ग किला और शांत तारकर्ली तट यात्रियों के लिए विशेष आकर्षण हैं।',
      en: 'Malvan and Tarkarli in Sindhudurg district combine Maratha naval heritage with serene coastal scenery. Just off the Malvan jetty rises Sindhudurg Fort on Kurte island, while south of town Tarkarli stretches between the Arabian Sea and the Karli river backwaters.',
    },
    locationNote: {
      mr: 'मालवण तालुका, जि. सिंधुदुर्ग, दक्षिण कोकण (पुण्यापासून सुमारे ४०० किमी, कोल्हापूरपासून सुमारे १६० किमी).',
      hi: 'मालवण, जिला सिंधुदुर्ग, दक्षिण कोंकण (कोल्हापुर से ~१६० किमी, पुणे से ~४०० किमी)।',
      en: 'Malvan taluka, Sindhudurg district, southern Konkan (~160 km from Kolhapur, ~400 km from Pune).',
    },
    historyAndSignificance: {
      mr: 'किल्ले सिंधुदुर्गचे बांधकाम छत्रपती शिवाजी महाराजांनी १६६४ मध्ये कुरटे बेटावर सुरू केले. मजबूत तटबंदी, लपलेला मुख्य दरवाजा आणि समुद्राच्या लाटांना तोंड देणारी शिसें-चुन्याची पायाभरणी ही या जलदुर्गाची वैशिष्ट्ये आहेत. गडावर छत्रपती शिवाजी महाराजांचे प्रसिद्ध शिवराजेश्वर मंदिर आहे.',
      hi: 'सिंधुदुर्ग किले का निर्माण छत्रपति शिवाजी महाराज ने १६६४ में कुरटे द्वीप पर प्रारंभ किया था। इसकी विशाल समुद्री तटबंदी, छिपा हुआ प्रवेशद्वार और भीतर स्थित शिवराजेश्वर मंदिर अद्वितीय ऐतिहासिक धरोहर हैं।',
      en: 'Construction of Sindhudurg Fort began in 1664 under Chhatrapati Shivaji Maharaj on rocky Kurte island. Renowned for its concealed main entrance, thick basalt walls, sweet-water wells within a saltwater sea, and the Shivrajeshwar Temple, it remains a landmark of Maratha maritime strategy.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'किल्ले सिंधुदुर्ग: मालवण जेट्टीवरून स्थानिक बोटीने पोहोचता येणारा ऐतिहासिक जलदुर्ग व शिवराजेश्वर मंदिर.',
        hi: 'सिंधुदुर्ग जलदुर्ग: मालवण जेट्टी से नाव द्वारा पहुँचने योग्य ऐतिहासिक समुद्री किला।',
        en: 'Sindhudurg Sea Fort: Reached by local ferry boats from Malvan jetty, featuring sprawling ramparts and Shivrajeshwar Temple.',
      },
      {
        mr: 'तारकर्ली किनारा व देवबाग संगम: कर्ली नदी आणि अरबी समुद्राच्या संगमाचे शांत दृश्य.',
        hi: 'तारकर्ली तट और देवबाग संगम: करली नदी और अरब सागर का शांत संगम।',
        en: 'Tarkarli Beach & Devbag Sangam: Clear coastal waters meeting the tranquil Karli estuary.',
      },
      {
        mr: 'रॉक गार्डन व मालवणी खाद्यसंस्कृती: कोकणातील पारंपरिक स्थानिक जीवनशैलीचा अनुभव.',
        hi: 'रॉक गार्डन और पारंपरिक मालवणी संस्कृति का अनुभव।',
        en: 'Malvan Rock Garden & local Konkani culinary heritage.',
      },
    ],
    howToReach: {
      road: {
        mr: 'कोल्हापूरहून गगनबावडा किंवा फोंडा घाट मार्गे कणकवली-मालवण (सुमारे ४ ते ५ तास).',
        hi: 'कोल्हापुर से फोंडा घाट होते हुए कणकवली-मालवण मार्ग द्वारा लगभग ४–५ घंटे।',
        en: 'From Kolhapur via Phonda Ghat and Kankavli (~160 km), or via Mumbai–Goa Highway (NH 66) turning west at Kasal.',
      },
      rail: {
        mr: 'कोकण रेल्वेवरील कुडाळ (सुमारे ३२ किमी) व सिंधुदुर्ग (ओरोस) ही जवळची रेल्वे स्थानके आहेत.',
        hi: 'कोंकण रेलवे पर कुडाल (~३२ किमी) और सिंधुदुर्ग निकटतम रेलवे स्टेशन हैं।',
        en: 'Kudal (~32 km) and Sindhudurg (Oros) on the Konkan Railway are the closest railheads.',
      },
      air: {
        mr: 'सिंधुदुर्ग (चिपी) विमानतळ तारकर्लीपासून सुमारे २० किमी अंतरावर आहे.',
        hi: 'सिंधुदुर्ग (चिपी) हवाई अड्डा लगभग २० किमी दूरी पर स्थित है।',
        en: 'Sindhudurg Airport (Chipi) lies roughly 20 km from Tarkarli.',
      },
    },
    distances: [
      {
        from: { mr: 'कोल्हापूर', hi: 'कोल्हापुर', en: 'Kolhapur' },
        distanceKm: '160 km',
        routeSummary: { mr: 'फोंडा घाट-कणकवली-मालवण मार्गे', hi: 'फोंडा घाट-कणकवली मार्ग', en: 'Via Phonda Ghat & Kankavli' },
      },
      {
        from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
        distanceKm: '400 km',
        routeSummary: { mr: 'सातारा-कोल्हापूर-कणकवली मार्गे', hi: 'सातारा-कोल्हापुर-कणकवली मार्ग', en: 'NH 48 to Kolhapur, then via Phonda Ghat' },
      },
      {
        from: { mr: 'मुंबई', hi: 'मुंबई', en: 'Mumbai' },
        distanceKm: '520 km',
        routeSummary: { mr: 'मुंबई-गोवा महामार्ग (NH 66) कसालमार्गे', hi: 'एनएच 66 कसाल मार्ग', en: 'Via NH 66 turning at Kasal' },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मार्च. पावसाळ्यात (जून ते सप्टेंबर) समुद्र खवळलेला असल्याने सिंधुदुर्ग किल्ल्याची बोट सेवा बंद असते.',
      hi: 'अक्टूबर से मार्च। मानसून (जून–सितंबर) में समुद्री परिस्थितियों के कारण किले की नाव सेवा बंद रहती है।',
      en: 'October to March. Ferry boats to Sindhudurg Fort generally suspend operations during the monsoon (June–September) due to rough seas.',
    },
    timingsAndFeesNote: {
      mr: 'मालवण जेट्टीवरून अधिकृत बोट फेरी तिकीट व वेळा भरती-ओहोटी आणि हवामानानुसार बदलतात; जेट्टी काऊंटरवर खात्री करावी.',
      hi: 'मालवण जेट्टी से नाव टिकट और समय ज्वार-भाटा व मौसम के अनुसार बदलते हैं।',
      en: 'Official Malvan jetty ferry tickets and departure windows vary with tides and sea conditions—verify at the jetty counter.',
    },
    visitorInfo: {
      mr: 'किनाऱ्यावर सुरक्षिततेच्या सूचना पाळाव्यात आणि स्थानिक परवानाधारक बोट सेवाच वापरावी.',
      hi: 'तट पर सुरक्षा निर्देश मानें और केवल पंजीकृत नाव सेवा का उपयोग करें।',
      en: 'Observe coastal safety flags and use only licensed local ferry operators.',
    },
    visitorTips: [
      { mr: 'सकाळी ९:०० ते ११:०० या वेळेत सिंधुदुर्ग किल्ला फिरल्यास उन्हाचा त्रास कमी होतो.', hi: 'सुबह ९ से ११ के बीच किले का भ्रमण आरामदायक रहता है।', en: 'Take an early morning ferry to Sindhudurg Fort before midday coastal sun.' },
      { mr: 'संध्याकाळी देवबाग संगम व तारकर्ली किनाऱ्यावरील सूर्यास्त नक्की पहावा.', hi: 'शाम को देवबाग संगम और तारकर्ली सूर्यास्त अवश्य देखें।', en: 'Head south to Devbag Sangam for calm late-afternoon sunset views.' },
    ],
    nearbySlugs: ['raigad-fort-maharashtra'],
    relatedBlogSlugs: ['panchavati-dawn-walk-nashik'],
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}
