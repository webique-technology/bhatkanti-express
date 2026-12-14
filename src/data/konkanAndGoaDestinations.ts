import { IMAGES } from './images';
import type { Destination } from '../types/content';

export const KONKAN_AND_GOA_DESTINATIONS: Destination[] = [
  // =========================================================================
  // KONKAN FAMOUS BEACHES
  // =========================================================================
  {
    slug: 'alibaug-kashid-beach-konkan',
    layoutType: 'coastal',
    name: {
      mr: 'अलिबाग आणि काशीद बीच, कोकण',
      hi: 'अलीबाग और काशीद बीच, कोंकण',
      en: 'Alibaug & Kashid Beach, Konkan',
    },
    district: { mr: 'रायगड', hi: 'रायगढ़', en: 'Raigad' },
    region: 'konkan',
    categories: ['konkan-beaches', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: true,
    coordinates: {
      lat: '18.6520° N',
      lng: '72.8642° E',
      mapQuery: 'Kashid+Beach+Alibaug,Raigad,Maharashtra',
    },
    coverImage: IMAGES.konkanGoldenBeach,
    galleryImages: [
      {
        src: IMAGES.konkanGoldenBeach,
        caption: {
          mr: 'काशीद व अलिबाग किनाऱ्यावरील पांढरी-सोनेरी वाळू आणि सुरूच्या बागा',
          hi: 'काशीद और अलीबाग तट की सुनहरी-सफेद रेत व कैसुरीना वृक्ष',
          en: 'Soft golden-white sand and swaying casuarina groves along the Kashid–Alibaug shoreline',
        },
      },
      {
        src: IMAGES.konkanSeaFort,
        caption: {
          mr: 'अलिबाग किनाऱ्यासमोर अरबी समुद्रात उभा ऐतिहासिक कुलाबा जलदुर्ग',
          hi: 'अलीबाग तट के सामने अरब सागर में स्थित ऐतिहासिक कोलाबा जलदुर्ग',
          en: 'Historic Kolaba Sea Fort standing just off the Alibaug shoreline',
        },
      },
      {
        src: IMAGES.konkanWaterSports,
        caption: {
          mr: 'नागाव व काशीद किनाऱ्यावरील सुरक्षित जलक्रीडा अनुभव',
          hi: 'नागांव और काशीद तट पर सुरक्षित जलक्रीड़ा गतिविधियाँ',
          en: 'Coastal water activities along the calm bays of Nagaon and Kashid',
        },
      },
    ],
    tagline: {
      mr: 'मुंबईपासून रो-रो फेरीने तासाभरात पोहोचता येणारे अलिबाग, नागाव आणि पांढऱ्या वाळूचा काशीद किनारा',
      hi: 'मुंबई से रो-रो फेरी द्वारा कुछ ही समय में पहुँचने योग्य अलीबाग, नागांव और सफेद रेत वाला काशीद तट',
      en: 'North Konkan’s signature coastal escape pairing Alibaug’s heritage waterfront with Kashid’s 3-km white-sand bay',
    },
    introduction: {
      mr: 'रायगड जिल्ह्यातील अलिबाग आणि त्याच्या दक्षिणेस सुमारे ३० किमी अंतरावरील काशीद बीच हे उत्तर कोकणातील सर्वाधिक लोकप्रिय समुद्रकिनारे आहेत. अलिबागमधील कुलाबा किल्ला, नागाव व अक्षीचे नारळी-पोफळीचे किनारे आणि काशीदची मऊ पांढरी वाळू व सुरूची झाडे यामुळे हा परिसर मुंबई व पुण्यातील पर्यटकांची पहिली पसंती ठरतो.',
      hi: 'रायगढ़ जिले में स्थित अलीबाग और उससे लगभग ३० किमी दक्षिण में फैला काशीद बीच उत्तर कोंकण के सबसे प्रसिद्ध समुद्र तट हैं। अलीबाग का कोलाबा किला, नागांव व अक्षी के शांत किनारे और काशीद की सफेद रेत मुंबई व पुणे से सप्ताहांत यात्रा के लिए आदर्श हैं।',
      en: 'Alibaug and Kashid Beach in Raigad district form North Konkan’s most accessible coastal circuit. While Alibaug links walkable sea-fort history with lively Konkani dining, Kashid—30 km south along the coastal highway—offers a sweeping 3 km crescent of soft white sand framed by casuarina trees and the Phansad hills.',
    },
    locationNote: {
      mr: 'अलिबाग व काशीद, जि. रायगड (मुंबईपासून रस्तेमार्गे ~९५–१२५ किमी किंवा भाऊचा धक्का ते मांडवा रो-रो फेरी ~१ तास; पुण्यापासून ~१४०–१७० किमी).',
      hi: 'अलीबाग व काशीद, जिला रायगढ़ (मुंबई से सड़क मार्ग ~९५–१२५ किमी या मांडवा रो-रो फेरी ~१ घंटा; पुणे से ~१४०–१७० किमी)।',
      en: 'Alibaug & Kashid, Raigad district (~95–125 km by road from Mumbai or ~1 hr Ro-Pax ferry to Mandwa Jetty; ~140–170 km from Pune).',
    },
    historyAndSignificance: {
      mr: '१७व्या शतकात सरखेल कान्होजी आंग्रे यांच्या मराठा आरमाराचे प्रमुख केंद्र अलिबाग होते. परिसरातील बेने इस्रायल समाजाचे ऐतिहासिक वारसास्थळ आणि किनारी बागांमुळे अलिबागला कोकणाचे ऐतिहासिक प्रवेशद्वार मानले जाते.',
      hi: '१७वीं शताब्दी में सरखेल कान्होजी आंग्रे के मराठा नौसेना के प्रमुख केंद्र के रूप में अलीबाग का ऐतिहासिक महत्व रहा है।',
      en: 'Developed in the 17th century under Maratha Naval Chief Sarkhel Kanhoji Angre, Alibaug served as a strategic coastal garrison guarding the Konkan seaboard.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'काशीद बीच (१८.४३२८° N, ७२.७७१९° E): सुरूच्या झाडांची सावली, स्वच्छ निळे पाणी आणि शांत सूर्यास्त.',
        hi: 'काशीद बीच: सफेद रेत, कैसुरीना वृक्षों की छाया और शांत सूर्यास्त के दृश्य।',
        en: 'Kashid Beach (18.4328° N, 72.7719° E): 3 km white-sand bay backed by casuarina groves and clear surf.',
      },
      {
        mr: 'अलिबाग, नागाव आणि किहीम बीच: जलक्रीडा, नारळी-पोफळीच्या वाड्या आणि कुलाबा किल्ल्याचे विहंगम दृश्य.',
        hi: 'अलीबाग, नागांव और किहीम तट: जलक्रीड़ा, नारियल के बाग और कोलाबा किले का दृश्य।',
        en: 'Alibaug, Nagaon & Kihim Beaches: Family-friendly shoreline with Kolaba Fort views and coastal cottages.',
      },
      {
        mr: 'फणसाड वन्यजीव अभयारण्य: काशीदजवळचे किनारी सदाहरित जंगल व पक्षीनिरीक्षण मार्ग.',
        hi: 'फणसाड वन्यजीव अभयारण्य: काशीद के पास स्थित शांत तटीय वन और नेचर ट्रेल्स।',
        en: 'Phansad Wildlife Sanctuary: Coastal woodland reserve located right inland from Kashid Beach.',
      },
    ],
    howToReach: {
      road: {
        mr: 'मुंबईहून पेण-वडखळ मार्गे अलिबाग (~९५ किमी) व पुढे रेवदंडा मार्गे काशीद (~१२५ किमी). पुण्याहून खोपोली-पेण मार्गे अलिबाग (~१४० किमी).',
        hi: 'मुंबई से पेण-वडखळ होकर अलीबाग (~९५ किमी) व आगे काशीद (~१२५ किमी); पुणे से खोपोली-पेण मार्ग (~१४० किमी)।',
        en: 'From Mumbai via Pen–Wadkhal (~95 km to Alibaug, ~125 km to Kashid); from Pune via Khopoli–Pen (~140 km). Alternatively take the Mumbai (Ferry Wharf) to Mandwa Ro-Pax ferry with vehicles.',
      },
      rail: {
        mr: 'पेण रेल्वे स्थानक (~३० किमी) हे अलिबागसाठी सर्वात जवळचे स्थानक असून काशीदसाठी रोहा रेल्वे स्थानक (~५० किमी) किंवा पनवेल (~६० किमी) सोयीचे आहे.',
        hi: 'अलीबाग के लिए पेण (~३० किमी) व पनवेल (~६० किमी), तथा काशीद के लिए रोहा (~५० किमी) निकटतम रेलवे स्टेशन हैं।',
        en: 'Pen Railway Station (~30 km) and Panvel (~60 km) serve Alibaug; Roha Railway Station (~50 km) connects south toward Kashid.',
      },
      air: {
        mr: 'मुंबई छत्रपती शिवाजी महाराज आंतरराष्ट्रीय विमानतळ (~१००–१३० किमी) आणि नवी मुंबई परिसर.',
        hi: 'मुंबई अंतरराष्ट्रीय हवाई अड्डा (~१००–१३० किमी) सबसे निकट है।',
        en: 'Chhatrapati Shivaji Maharaj International Airport, Mumbai (~100–130 km).',
      },
    },
    distances: [
      {
        from: { mr: 'मुंबई', hi: 'मुंबई', en: 'Mumbai' },
        distanceKm: '95–125 km',
        routeSummary: {
          mr: 'मांडवा रो-रो फेरी (~१ तास) किंवा पनवेल-पेण रस्ता',
          hi: 'मांडवा रो-रो फेरी या पनवेल-पेण सड़क मार्ग',
          en: 'Via Mandwa Ro-Pax Ferry (~1 hr) or NH 66 via Pen',
        },
      },
      {
        from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
        distanceKm: '140–170 km',
        routeSummary: {
          mr: 'मुंबई-पुणे एक्स्प्रेसवे-खोपोली-पेण मार्गे',
          hi: 'खोपोली-पेण मार्ग से अलीबाग और काशीद',
          en: 'Via Express Highway, Khopoli & Pen',
        },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मार्च हा सर्वोत्तम कालावधी. पावसाळ्यात काशीदच्या लाटा जोरदार असतात, त्यामुळे पाण्यात उतरणे टाळावे.',
      hi: 'अक्टूबर से मार्च सर्वोत्तम समय है। मानसून में तेज़ समुद्री लहरों के कारण पानी में जाने से बचें।',
      en: 'October to March brings calm turquoise seas and pleasant evenings. Avoid entering the sea during monsoon swells (June–September).',
    },
    timingsAndFeesNote: {
      mr: 'समुद्रकिनाऱ्यावर प्रवेश विनामूल्य आहे. पार्किंग व जलक्रीडा शुल्क स्थानिक ग्रामपंचायत/ऑपरेटरच्या दरपत्रकानुसार असते.',
      hi: 'समुद्र तट पर प्रवेश निशुल्क है; पार्किंग व जलक्रीड़ा शुल्क स्थानीय दरों के अनुसार लागू होते हैं।',
      en: 'Public beach access is free. Verify Ro-Pax ferry schedules in advance during weekends and public holidays.',
    },
    visitorInfo: {
      mr: 'काशीद किनाऱ्यावर भरतीच्या वेळी जोरदार करंट असतो; लाईफगार्ड्सच्या सूचना व धोक्याच्या झेंड्यांचे पालन करावे.',
      hi: 'काशीद तट पर ज्वार के समय तेज़ धारा रहती है; लाइफगार्ड के निर्देशों का पालन करें।',
      en: 'Kashid can have strong undercurrents at high tide—always swim only in lifeguard-monitored zones.',
    },
    visitorTips: [
      {
        mr: 'मुंबईहून जाताना मांडवा रो-रो फेरीने प्रवास केल्यास २ ते ३ तासांचा रस्तेप्रवास वाचतो.',
        hi: 'मुंबई से मांडवा रो-रो फेरी लेने पर सड़क यातायात का समय काफी बचता है।',
        en: 'Book the Mandwa Ro-Pax ferry from Mumbai early on weekends to skip highway traffic.',
      },
      {
        mr: 'अलिबाग-काशीद सहलीत कुलाबा किल्ला आणि मुरुड-जंजिरा किल्ला एकत्र पाहता येतात.',
        hi: 'इस यात्रा में कोलाबा किला और मुरुड-जंजीरा जलदुर्ग आसानी से जोड़े जा सकते हैं।',
        en: 'Pair Kashid Beach with Kolaba Fort to the north and Murud-Janjira Fort 20 km further south.',
      },
    ],
    nearbySlugs: ['kolaba-fort-alibaug-konkan', 'murud-janjira-fort-konkan', 'diveagar-beach-konkan'],
    relatedBlogSlugs: ['konkan-coastal-road-trip-beaches-guide'],
  },
  {
    slug: 'diveagar-beach-konkan',
    layoutType: 'coastal',
    name: {
      mr: 'दिवेआगर बीच, रायगड (कोकण)',
      hi: 'दिवेआगर बीच, रायगढ़ (कोंकण)',
      en: 'Diveagar Beach, Konkan',
    },
    district: { mr: 'रायगड', hi: 'रायगढ़', en: 'Raigad' },
    region: 'konkan',
    categories: ['konkan-beaches', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: false,
    coordinates: {
      lat: '18.2045° N',
      lng: '72.9836° E',
      mapQuery: 'Diveagar+Beach,Shrivardhan,Raigad,Maharashtra',
    },
    coverImage: IMAGES.konkanCoast,
    galleryImages: [
      {
        src: IMAGES.konkanCoast,
        caption: {
          mr: 'दिवेआगरचा सुमारे ४ किमी लांब स्वच्छ आणि शांत समुद्रकिनारा',
          hi: 'दिवेआगर का लगभग ४ किमी लंबा स्वच्छ और शांत समुद्र तट',
          en: 'Diveagar’s expansive 4-km clean shoreline lined with coastal palms',
        },
      },
      {
        src: IMAGES.konkanGoldenBeach,
        caption: {
          mr: 'सुरूच्या राईतून दिसणारा कोकणातील निसर्गरम्य सूर्यास्त',
          hi: 'सुरू के पेड़ों के बीच कोंकण तट पर सुनहरा सूर्यास्त',
          en: 'Golden sunset light filtering through casuarina trees along the Raigad coast',
        },
      },
    ],
    tagline: {
      mr: 'सुमारे ४ किमी लांब स्वच्छ किनारा, सुरूच्या बागा आणि शांत कोकणी गावाचा अनुभव',
      hi: 'लगभग ४ किमी लंबा शांत तट, नारियल-सुपारी के बाग और पारंपरिक कोंकणी आतिथ्य',
      en: 'A serene 4-km stretch of clean sand, swaying suru groves, and authentic Konkani homestays in Shrivardhan taluka',
    },
    introduction: {
      mr: 'रायगड जिल्ह्यातील श्रीवर्धन तालुक्यात वसलेले दिवेआगर हे कोकणातील शांत, स्वच्छ आणि सुरक्षित समुद्रकिनाऱ्यांसाठी प्रसिद्ध आहे. सुमारे ४ किमी लांबीचा मऊ वाळूचा किनारा, किनाऱ्यालगतची सुरूची घनदाट झाडे आणि नारळी-पोफळीच्या वाड्यांमध्ये असलेली कोकणी घरगुती निवासस्थाने यामुळे कुटुंबांसाठी हे आदर्श ठिकाण आहे.',
      hi: 'रायगढ़ जिले के श्रीवर्धन तालुका में स्थित दिवेआगर अपने ४ किमी लंबे स्वच्छ, समतल और शांत समुद्र तट के लिए प्रसिद्ध है। सुपारी और नारियल के बागों के बीच पारंपरिक कोंकणी होमस्टे इसे परिवारों के लिए उत्कृष्ट बनाते हैं।',
      en: 'Tucked in Shrivardhan taluka of Raigad district, Diveagar is cherished for its gentle, flat 4-km sandy beach bordered by dense casuarina trees and betel-nut orchards. Together with nearby Shrivardhan and Harihareshwar, it forms the classic Raigad coastal triangle.',
    },
    locationNote: {
      mr: 'दिवेआगर, ता. श्रीवर्धन, जि. रायगड (पुण्यापासून ताम्हिणी घाटाद्वारे ~१६५ किमी; मुंबईपासून ~१८० किमी).',
      hi: 'दिवेआगर, तालुका श्रीवर्धन, जिला रायगढ़ (पुणे से ~१६५ किमी; मुंबई से ~१८० किमी)।',
      en: 'Diveagar, Shrivardhan taluka, Raigad district (~165 km from Pune via Tamhini Ghat; ~180 km from Mumbai).',
    },
    attractionsAndArchitecture: [
      {
        mr: 'दिवेआगर किनारा व सुरूबन: सकाळी व संध्याकाळी पायी फिरण्यासाठी व स्थलांतरित समुद्री पक्षी पाहण्यासाठी उत्तम किनारा.',
        hi: 'दिवेआगर तट और कैसुरीना वन: सुबह-शाम की सैर व शांत सूर्यास्त के लिए आदर्श।',
        en: 'Diveagar Beach & Suru Groves: Wide, flat shoreline ideal for morning walks and calm sunset views.',
      },
      {
        mr: 'सुवर्ण गणेश मंदिर आणि रूपनारायण मंदिर: गावातील शांत धार्मिक व ऐतिहासिक वारसास्थळे.',
        hi: 'सुवर्ण गणेश मंदिर और रूपनारायण मंदिर: गाँव के प्रमुख पारंपरिक मंदिर।',
        en: 'Suvarna Ganesh Temple & Roopnarayan Temple: Revered village temples nestled amidst palm groves.',
      },
      {
        mr: 'दिघी बंदर आणि आगरदांडा जेट्टी: मुरुड-जंजिराकडे जाण्यासाठी रो-रो फेरी व समुद्री प्रवासाचा अनुभव.',
        hi: 'दिघी बंदरगाह और आगरदांडा जेट्टी: मुरुड की ओर समुद्री फेरी का मनोहारी मार्ग।',
        en: 'Dighi Jetty & Coastal Drive: Scenic coastal cliff road connecting Diveagar toward Shrivardhan and Harihareshwar.',
      },
    ],
    howToReach: {
      road: {
        mr: 'पुण्याहून ताम्हिणी घाट-माणगाव-म्हसळा मार्गे दिवेआगर (~१६५ किमी). मुंबईहून मुंबई-गोवा महामार्गाने (NH 66) माणगावमार्गे (~१८० किमी).',
        hi: 'पुणे से ताम्हिणी घाट-माणगांव-म्हसळा होकर (~१६५ किमी) और मुंबई से एनएच 66 माणगांव मार्ग से (~१८० किमी)।',
        en: 'From Pune via Tamhini Ghat–Mangaon–Mhasala (~165 km); from Mumbai via NH 66 turning right at Mangaon (~180 km).',
      },
      rail: {
        mr: 'कोकण रेल्वेवरील माणगाव रेल्वे स्थानक (~४५–५० किमी) हे सर्वात जवळचे स्थानक आहे.',
        hi: 'कोंकण रेलवे पर माणगांव रेलवे स्टेशन (~४५–५० किमी) सबसे निकटतम है।',
        en: 'Mangaon Railway Station (~45–50 km) on the Konkan Railway is the nearest railhead.',
      },
      air: {
        mr: 'पुणे विमानतळ (~१७० किमी) आणि मुंबई विमानतळ (~१९० किमी).',
        hi: 'पुणे (~१७० किमी) और मुंबई (~१९० किमी) निकटतम हवाई अड्डे हैं।',
        en: 'Pune Airport (~170 km) and Mumbai Airport (~190 km).',
      },
    },
    distances: [
      {
        from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
        distanceKm: '165 km',
        routeSummary: {
          mr: 'ताम्हिणी घाट-माणगाव-म्हसळा मार्गे',
          hi: 'ताम्हिणी घाट-माणगांव-म्हसळा मार्ग',
          en: 'Via Tamhini Ghat, Mangaon & Mhasala',
        },
      },
      {
        from: { mr: 'मुंबई', hi: 'मुंबई', en: 'Mumbai' },
        distanceKm: '180 km',
        routeSummary: {
          mr: 'मुंबई-गोवा महामार्ग (NH 66) माणगावमार्गे',
          hi: 'एनएच 66 माणगांव मार्ग',
          en: 'NH 66 via Mangaon & Mhasala',
        },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मार्च. ताम्हिणी घाटातील हिरवाईचा आनंद घेण्यासाठी सप्टेंबर-ऑक्टोबर हा काळ विशेष रमणीय असतो.',
      hi: 'अक्टूबर से मार्च सर्वोत्तम समय है। सितंबर-अक्टूबर में ताम्हिणी घाट की हरियाली भी अद्भुत रहती है।',
      en: 'October to March offers pleasant coastal weather; post-monsoon October combines lush Tamhini Ghat drives with clear skies.',
    },
    timingsAndFeesNote: {
      mr: 'किनाऱ्यावर प्रवेश शुल्क नाही. स्थानिक खानावळी व होमस्टेमध्ये घरगुती जेवणासाठी आगाऊ ऑर्डर देणे सोयीचे ठरते.',
      hi: 'तट पर प्रवेश निशुल्क है; स्थानीय होमस्टे में भोजन के लिए पहले से सूचना देना बेहतर रहता है।',
      en: 'Beach entry is free. Inform local Konkani homestays a few hours ahead for freshly prepared home-style meals.',
    },
    visitorInfo: {
      mr: 'दिवेआगर-श्रीवर्धन-हरिहरेश्वर हा किनारी डोंगररस्ता अत्यंत नयनरम्य असून तो दिवसाच्या प्रकाशातच प्रवास करावा.',
      hi: 'दिवेआगर-श्रीवर्धन-हरिहरेश्वर का तटीय मार्ग अत्यंत सुंदर है; इसे दिन के उजाले में तय करें।',
      en: 'Drive the scenic coastal ridge road between Diveagar, Shrivardhan, and Harihareshwar during daylight hours for panoramic sea views.',
    },
    visitorTips: [
      {
        mr: 'ताज्या उकडीच्या मोदकांचा आणि सोलकढीचा आस्वाद स्थानिक कोकणी घरगुती जेवणात घ्यावा.',
        hi: 'पारंपरिक उकडीचे मोदक और सोलकढ़ी का स्वाद स्थानीय होमस्टे में अवश्य लें।',
        en: 'Pre-order traditional Ukadiche Modak and Solkadhi at local village homestays.',
      },
      {
        mr: 'दिवेआगरपासून हरिहरेश्वर केवळ ३५ किमी अंतरावर असल्याने दोन्ही ठिकाणे एकाच सहलीत पूर्ण होतात.',
        hi: 'दिवेआगर से हरिहरेश्वर मात्र ३५ किमी है, इसलिए दोनों एक ही यात्रा में आसानी से घूमे जा सकते हैं।',
        en: 'Combine Diveagar with Shrivardhan (18 km) and Harihareshwar Temple (35 km) over a single weekend.',
      },
    ],
    nearbySlugs: ['harihareshwar-mandir-konkan', 'murud-janjira-fort-konkan', 'alibaug-kashid-beach-konkan'],
    relatedBlogSlugs: ['konkan-coastal-road-trip-beaches-guide'],
  },
  {
    slug: 'dapoli-murud-beach-konkan',
    layoutType: 'coastal',
    name: {
      mr: 'दापोली, मुरुड आणि हर्णे बीच (रत्नागिरी)',
      hi: 'दापोली, मुरुड और हर्णे बीच (रत्नागिरी)',
      en: 'Dapoli, Murud & Harnai Beach, Konkan',
    },
    district: { mr: 'रत्नागिरी', hi: 'रत्नागिरी', en: 'Ratnagiri' },
    region: 'konkan',
    categories: ['konkan-beaches', 'sahyadri-nature', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: false,
    coordinates: {
      lat: '17.7667° N',
      lng: '73.1833° E',
      mapQuery: 'Murud+Beach+Dapoli,Ratnagiri,Maharashtra',
    },
    coverImage: IMAGES.konkanGoldenBeach,
    galleryImages: [
      {
        src: IMAGES.konkanGoldenBeach,
        caption: {
          mr: 'दापोली परिसरातील मुरुड व कर्दे येथील स्वच्छ समुद्रकिनारा',
          hi: 'दापोली क्षेत्र का शांत मुरुड और कर्दे समुद्र तट',
          en: 'Wide calm sands along the Murud–Karde beach belt near Dapoli',
        },
      },
      {
        src: IMAGES.konkanSeaFort,
        caption: {
          mr: 'हर्णे बंदराजवळ समुद्रात उभा असलेला ऐतिहासिक सुवर्णदुर्ग किल्ला',
          hi: 'हर्णे बंदरगाह के सामने स्थित ऐतिहासिक सुवर्णदुर्ग जलदुर्ग',
          en: 'Historic Suvarnadurg sea fort rising offshore near Harnai Port',
        },
      },
    ],
    tagline: {
      mr: 'कोकणचे ‘मिनी महाबळेश्वर’ दापोली, डॉल्फिन सफारीसाठी प्रसिद्ध मुरुड-कर्दे किनारा आणि हर्णे बंदर',
      hi: 'कोंकण का ‘मिनी महाबलेश्वर’ दापोली, डॉल्फिन दर्शन हेतु प्रसिद्ध मुरुड-कर्दे तट और हर्णे बंदरगाह',
      en: 'Cool coastal plateaus of Dapoli meeting dolphin-watching bays at Murud–Karde and historic Harnai Port',
    },
    introduction: {
      mr: 'रत्नागिरी जिल्ह्यातील दापोली हे वर्षभर थंड व आल्हाददायक हवामानामुळे ‘कोकणचे मिनी महाबळेश्वर’ म्हणून ओळखले जाते. दापोलीपासून अवघ्या १२–१५ किमी अंतरावर मुरुड, कर्दे, लाडघर आणि हर्णे हे स्वच्छ किनारे आहेत. पहाटेची डॉल्फिन सफारी, हर्णे बंदरातील मासळी लिलाव आणि सुवर्णदुर्ग जलदुर्ग ही येथील प्रमुख आकर्षणे आहेत.',
      hi: 'रत्नागिरी जिले में स्थित दापोली अपने वर्षभर सुहावने मौसम के कारण ‘कोंकण का मिनी महाबलेश्वर’ कहलाता है। यहाँ से १२–१५ किमी की दूरी पर मुरुड, कर्दे, लाडघर और हर्णे के सुंदर तट स्थित हैं, जो सुबह की डॉल्फिन बोट राइड के लिए लोकप्रिय हैं।',
      en: 'Known as the “Mini Mahabaleshwar of Konkan” for its year-round cool breeze, Dapoli in Ratnagiri district pairs hilltop orchards with a remarkable chain of beaches—Murud, Karde, Ladghar, and Harnai—just 12–15 km down to the sea.',
    },
    locationNote: {
      mr: 'दापोली व मुरुड-कर्दे किनारा, जि. रत्नागिरी (पुण्यापासून ~१९५ किमी; मुंबईपासून ~२२५ किमी).',
      hi: 'दापोली व मुरुड-कर्दे तट, जिला रत्नागिरी (पुणे से ~१९५ किमी; मुंबई से ~२२५ किमी)।',
      en: 'Dapoli & Murud–Karde coast, Ratnagiri district (~195 km from Pune; ~225 km from Mumbai).',
    },
    attractionsAndArchitecture: [
      {
        mr: 'मुरुड व कर्दे बीच: सकाळी लवकर बोटीतून शांत समुद्रात डॉल्फिन दर्शनासाठी प्रसिद्ध.',
        hi: 'मुरुड और कर्दे बीच: प्रातःकालीन डॉल्फिन दर्शन बोट सफारी के लिए प्रसिद्ध।',
        en: 'Murud & Karde Beaches: Famous for calm early-morning boat rides to spot Indian Ocean humpback dolphins.',
      },
      {
        mr: 'कड्यावरचा गणपती (आंजर्ले) व केशवराज मंदिर (आसूद): दापोली परिसरातील प्राचीन कोकणी मंदिरे.',
        hi: 'कड्यावरचा गणपति (आंजर्ले) और केशवराज मंदिर: शांत पहाड़ी व जंगल मार्ग से जुड़े प्राचीन मंदिर।',
        en: 'Kadyavarcha Ganpati (Anjarle) & Keshavraj Temple (Asud): Iconic hilltop and forest-spring shrines around Dapoli.',
      },
      {
        mr: 'पन्हाळेकाजी लेणी व उन्हवरे गरम पाण्याचे झरे: निसर्ग व प्राचीन स्थापत्याचा अनोखा संगम.',
        hi: 'पन्हालेकाजी गुफाएँ और उन्हवरे के प्राकृतिक गर्म पानी के झरने।',
        en: 'Panhalekaji Rock-Cut Caves & Unhavare Hot Springs: Historic Buddhist–Nath caves and natural thermal springs.',
      },
    ],
    howToReach: {
      road: {
        mr: 'पुण्याहून ताम्हिणी घाट-माणगाव-मंडणगड मार्गे (~१९५ किमी) किंवा भोर-महाड मार्गे दापोली. मुंबईहून NH 66 ने खेडमार्गे (~२२५ किमी).',
        hi: 'पुणे से ताम्हिणी घाट-माणगांव-मंडणगढ़ मार्ग (~१९५ किमी) और मुंबई से एनएच 66 खेड मार्ग से (~२२५ किमी)।',
        en: 'From Pune via Tamhini Ghat–Mangaon–Mandangad (~195 km); from Mumbai via NH 66 turning west at Khed (~225 km).',
      },
      rail: {
        mr: 'कोकण रेल्वेवरील खेड रेल्वे स्थानक (~३० किमी) हे दापोलीसाठी सर्वात जवळचे व सोयीचे स्थानक आहे.',
        hi: 'कोंकण रेलवे पर खेड रेलवे स्टेशन (~३० किमी) सबसे निकट है।',
        en: 'Khed Railway Station (~30 km) on the Konkan Railway is the closest major railhead.',
      },
      air: {
        mr: 'पुणे विमानतळ (~२०० किमी) किंवा मुंबई विमानतळ (~२३० किमी).',
        hi: 'पुणे (~२०० किमी) और मुंबई (~२३० किमी) निकटतम हवाई अड्डे हैं।',
        en: 'Pune Airport (~200 km) and Mumbai Airport (~230 km).',
      },
    },
    distances: [
      {
        from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
        distanceKm: '195 km',
        routeSummary: {
          mr: 'ताम्हिणी घाट-माणगाव-मंडणगड मार्गे',
          hi: 'ताम्हिणी घाट-माणगांव-मंडणगढ़ मार्ग',
          en: 'Via Tamhini Ghat, Mangaon & Mandangad',
        },
      },
      {
        from: { mr: 'मुंबई', hi: 'मुंबई', en: 'Mumbai' },
        distanceKm: '225 km',
        routeSummary: {
          mr: 'मुंबई-गोवा महामार्ग (NH 66) खेडमार्गे',
          hi: 'एनएच 66 खेड मार्ग से दापोली',
          en: 'NH 66 via Mahad and Khed',
        },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मे. डॉल्फिन सफारी व सुवर्णदुर्ग बोट सेवा ऑक्टोबर ते मे दरम्यानच सुरू असते.',
      hi: 'अक्टूबर से मई सर्वोत्तम समय है; मानसून में बोट व डॉल्फिन सफारी बंद रहती हैं।',
      en: 'October to May. Early morning dolphin-spotting boats and Suvarnadurg ferries operate outside the monsoon season.',
    },
    timingsAndFeesNote: {
      mr: 'डॉल्फिन सफारी सहसा सकाळी ७:०० ते १०:०० दरम्यान मुरुड-कर्दे किनाऱ्यावरून निघते; परवानाधारक स्थानिक बोट सेवाच निवडावी.',
      hi: 'डॉल्फिन बोट सफारी सुबह ७:०० से १०:०० के बीच संचालित होती है; केवल पंजीकृत नाव सेवा का उपयोग करें।',
      en: 'Dolphin-watching boats depart Murud and Karde between 7:00 AM and 10:00 AM; always use licensed local boatmen with life jackets.',
    },
    visitorInfo: {
      mr: 'लाडघरचा ‘तामस तीर्थ’ लालसर किनारा, आंजर्ले कासव संवर्धन केंद्र (फेब्रुवारी-एप्रिल) आणि हर्णे बंदर ही ठिकाणे २ दिवसांत आरामात पाहता येतात.',
      hi: 'लाडघर, आंजर्ले और हर्णे बंदरगाह सहित दापोली भ्रमण के लिए २ दिन का समय पर्याप्त रहता है।',
      en: 'Plan a 2-night stay to enjoy Murud–Karde, Harnai Port, Suvarnadurg Fort, Ladghar’s red beach, and Anjarle.',
    },
    visitorTips: [
      {
        mr: 'सकाळी ७:३० च्या सुमारास समुद्र शांत असताना डॉल्फिन दिसण्याची शक्यता सर्वाधिक असते.',
        hi: 'सुबह ७:३० के आसपास शांत समुद्र में डॉल्फिन दिखने की संभावना सबसे अधिक होती है।',
        en: 'Reach Karde or Murud beach by 7:30 AM for the calmest sea and best dolphin sightings.',
      },
      {
        mr: 'संध्याकाळी हर्णे बंदरातील पारंपरिक मासळी लिलाव पाहण्याचा अनुभव वेगळाच असतो.',
        hi: 'शाम के समय हर्णे बंदरगाह की पारंपरिक मछली नीलामी देखना एक अनूठा स्थानीय अनुभव है।',
        en: 'Visit Harnai Port in the late afternoon to witness the bustling traditional coastal fish auction.',
      },
    ],
    nearbySlugs: ['suvarnadurg-fort-dapoli-konkan', 'ganpatipule-mandir-beach-konkan', 'harihareshwar-mandir-konkan'],
    relatedBlogSlugs: ['konkan-coastal-road-trip-beaches-guide'],
  },
  {
    slug: 'devbag-bhogwe-beach-konkan',
    layoutType: 'coastal',
    name: {
      mr: 'देवबाग संगम आणि भोगवे बीच (मालवण, कोकण)',
      hi: 'देवबाग संगम और भोगवे बीच (मालवण, कोंकण)',
      en: 'Devbag Sangam & Bhogwe Beach, Konkan',
    },
    district: { mr: 'सिंधुदुर्ग', hi: 'सिंधुदुर्ग', en: 'Sindhudurg' },
    region: 'konkan',
    categories: ['konkan-beaches', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: true,
    coordinates: {
      lat: '16.0356° N',
      lng: '73.4683° E',
      mapQuery: 'Devbag+Sangam+Beach,Malvan,Sindhudurg,Maharashtra',
    },
    coverImage: IMAGES.tarkarliScuba,
    galleryImages: [
      {
        src: IMAGES.tarkarliScuba,
        caption: {
          mr: 'देवबाग-तारकर्ली परिसरातील स्वच्छ पारदर्शक निळे समुद्रपाणी आणि स्कूबा अनुभव',
          hi: 'देवबाग-तारकर्ली का स्वच्छ नीला समुद्री जल और स्नॉर्कलिंग अनुभव',
          en: 'Crystal-clear Arabian Sea waters off Devbag and Tarkarli in Sindhudurg',
        },
      },
      {
        src: IMAGES.konkanGoldenBeach,
        caption: {
          mr: 'कर्ली नदी आणि अरबी समुद्राच्या दरम्यान पसरलेली देवबागची निसर्गसुंदर वाळूची पट्टी',
          hi: 'करली नदी और अरब सागर के बीच फैली देवबाग की शांत रेतीली पट्टी',
          en: 'Narrow golden sand spit between the Karli backwaters and the Arabian Sea',
        },
      },
    ],
    tagline: {
      mr: 'एका बाजूला कर्ली नदीचे शांत बॅकवॉटर आणि दुसऱ्या बाजूला अरबी समुद्र—दक्षिण कोकणातील सर्वांत स्वच्छ किनारा',
      hi: 'एक ओर करली नदी का शांत बैकवॉटर और दूसरी ओर अरब सागर—दक्षिण कोंकण का स्वच्छतम तट',
      en: 'Where the Karli River meets the Arabian Sea: tranquil backwater islands, dolphin bays, and Bhogwe’s unspoiled shore',
    },
    introduction: {
      mr: 'सिंधुदुर्ग जिल्ह्यात तारकर्लीच्या दक्षिणेस असलेले देवबाग हे एक अद्वितीय बेटसदृश निसर्गस्थळ आहे. येथे एका बाजूला अरबी समुद्राच्या निळ्या लाटा आणि दुसऱ्या बाजूला कर्ली नदीचे शांत पाणी आहे. देवबाग संगमावरून बोटीने त्सुनामी आयलंड, गोल्डन रॉक आणि निसर्गरम्य भोगवे किनाऱ्याची सफर करता येते.',
      hi: 'सिंधुदुर्ग जिले में तारकर्ली के दक्षिण में स्थित देवबाग एक अद्भुत तटीय पट्टी है, जिसके एक ओर अरब सागर और दूसरी ओर शांत करली नदी बहती है। यहाँ से सुनामी आइलैंड, संगम और शांत भोगवे तट तक नौका विहार किया जाता है।',
      en: 'Stretching south of Tarkarli in Sindhudurg district, Devbag is a slender sandbar framed by the Arabian Sea on the west and the emerald Karli estuary on the east. Across the river mouth lies pristine Bhogwe Beach—celebrated for clean white sand, casuarina hills, and calm waters.',
    },
    locationNote: {
      mr: 'देवबाग व भोगवे, ता. मालवण, जि. सिंधुदुर्ग (कोल्हापूरपासून ~१६५ किमी; पुण्यापासून ~३९५ किमी; गोव्यापासून ~११० किमी).',
      hi: 'देवबाग व भोगवे, मालवण, जिला सिंधुदुर्ग (कोल्हापुर से ~१६५ किमी; गोवा से ~११० किमी)।',
      en: 'Devbag & Bhogwe, Malvan–Vengurla coast, Sindhudurg (~165 km from Kolhapur; ~110 km north of North Goa).',
    },
    attractionsAndArchitecture: [
      {
        mr: 'देवबाग संगम व त्सुनामी आयलंड: कर्ली नदी व समुद्राचा संगम आणि सुरक्षित बॅकवॉटर जलक्रीडा.',
        hi: 'देवबाग संगम और सुनामी आइलैंड: करली नदी व समुद्र का संगम और बैकवॉटर बोटिंग।',
        en: 'Devbag Sangam & Tsunami Island: Scenic estuarine sandbar for calm kayaking, boating, and birdwatching.',
      },
      {
        mr: 'भोगवे बीच व निवती किल्ला: गर्दीपासून दूर स्वच्छ किनारा आणि किल्ल्यावरून दिसणारे संगमाचे दृश्य.',
        hi: 'भोगवे बीच और निवती किला: शांत निर्मल समुद्र तट और पहाड़ी किले से अद्भुत दृश्य।',
        en: 'Bhogwe Beach & Nivati Fort: Uncrowded white-sand cove overlooked by historic Nivati cliff fort.',
      },
      {
        mr: 'मालवणी खाद्यसंस्कृती: घावणे-चटणी, आंबोळी, सोलकढी आणि ताज्या कोकणी मेजवानीची चव.',
        hi: 'पारंपरिक मालवणी व्यंजन और शांत बैकवॉटर होमस्टे का अनुभव।',
        en: 'Authentic Malvani coastal cuisine and waterfront family homestays.',
      },
    ],
    howToReach: {
      road: {
        mr: 'कोल्हापूरहून फोंडा घाट-कणकवली-मालवण मार्गे देवबाग (~१६५ किमी). पुण्याहून NH 48 ने कोल्हापूरमार्गे (~३९५ किमी). गोव्याहून NH 66 ने कुडाळ-मालवण मार्गे (~११० किमी).',
        hi: 'कोल्हापुर से फोंडा घाट-कणकवली-मालवण होकर (~१६५ किमी) या गोवा से एनएच 66 कुडाल मार्ग से (~११० किमी)।',
        en: 'From Kolhapur via Phonda Ghat–Kankavli–Malvan (~165 km); easily paired with North Goa (~110 km via NH 66).',
      },
      rail: {
        mr: 'कोकण रेल्वेवरील कुडाळ रेल्वे स्थानक (~३५–४० किमी) किंवा सिंधुदुर्ग स्थानक हे सर्वात जवळचे स्थानक आहे.',
        hi: 'कोंकण रेलवे पर कुडाल रेलवे स्टेशन (~३५–४० किमी) सबसे निकटतम है।',
        en: 'Kudal Railway Station (~35–40 km) on the Konkan Railway is the primary railhead.',
      },
      air: {
        mr: 'सिंधुदुर्ग (चिपी) विमानतळ (~२२ किमी) आणि गोवा मोपा (मनोहर आंतरराष्ट्रीय) विमानतळ (~७५ किमी).',
        hi: 'सिंधुदुर्ग चिपी हवाई अड्डा (~२२ किमी) और गोवा मोपा हवाई अड्डा (~७५ किमी)।',
        en: 'Sindhudurg Chipi Airport (~22 km) and Manohar International Airport, Mopa, Goa (~75 km).',
      },
    },
    distances: [
      {
        from: { mr: 'सिंधुदुर्ग चिपी विमानतळ', hi: 'चिपी हवाई अड्डा', en: 'Sindhudurg Chipi Airport' },
        distanceKm: '22 km',
        routeSummary: {
          mr: 'चिपी-परुळे-मालवण-देवबाग मार्गे',
          hi: 'चिपी-मालवण-देवबाग मार्ग',
          en: 'Direct coastal road via Malvan',
        },
      },
      {
        from: { mr: 'गोवा (पणजी / उत्तर गोवा)', hi: 'गोवा (उत्तर गोवा)', en: 'North Goa' },
        distanceKm: '110 km',
        routeSummary: {
          mr: 'NH 66 सावंतवाडी-कुडाळ-मालवण मार्गे',
          hi: 'एनएच 66 सावंतवाड़ी-कुडाल मार्ग',
          en: 'NH 66 via Sawantwadi & Kudal',
        },
      },
      {
        from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
        distanceKm: '395 km',
        routeSummary: {
          mr: 'सातारा-कोल्हापूर-फोंडा घाट-मालवण मार्गे',
          hi: 'कोल्हापुर-फोंडा घाट मार्ग',
          en: 'NH 48 to Kolhapur, then via Phonda Ghat',
        },
      },
    ],
    bestTime: {
      mr: 'नोव्हेंबर ते मार्च हा काळ स्वच्छ पाणी, बोटिंग आणि स्कूबा डायव्हिंगसाठी सर्वोत्तम असतो.',
      hi: 'नवंबर से मार्च साफ समुद्री जल, बोटिंग और स्नॉर्कलिंग के लिए सर्वोत्तम समय है।',
      en: 'November to March offers the clearest underwater visibility for snorkelling, scuba, and calm estuary boating.',
    },
    timingsAndFeesNote: {
      mr: 'बॅकवॉटर सफारी व स्कूबा डायव्हिंगचे दर हंगामानुसार बदलतात; शासनमान्य व लाईफ-जॅकेट सुविधा असलेल्या ऑपरेटरचीच निवड करावी.',
      hi: 'बैकवॉटर नौका विहार व जलक्रीड़ा हेतु केवल पंजीकृत और सुरक्षा उपकरण युक्त ऑपरेटर चुनें।',
      en: 'Use only certified local operators with life jackets for Sangam boat tours and water sports.',
    },
    visitorInfo: {
      mr: 'देवबागचा रस्ता अरुंद असल्याने स्थानिक पार्किंगचे नियम पाळावेत आणि किनाऱ्यावर प्लास्टिक कचरा करू नये.',
      hi: 'देवबाग की सड़क संकरी है; निर्धारित पार्किंग का उपयोग करें और तट को प्लास्टिक-मुक्त रखें।',
      en: 'The narrow peninsula lane through Devbag village is best driven slowly; keep this fragile estuarine shore plastic-free.',
    },
    visitorTips: [
      {
        mr: 'सकाळची संगम बोट राइड घेतल्यास डॉल्फिन आणि शांत कर्ली खाडीचा अप्रतिम अनुभव मिळतो.',
        hi: 'सुबह की संगम बोट राइड में डॉल्फिन और शांत करली खाड़ी का सुंदर अनुभव मिलता है।',
        en: 'Take the 8:00 AM Sangam boat circuit for gentle light, golden sandbars, and dolphin sightings.',
      },
      {
        mr: 'दक्षिण कोकण आणि गोवा एकत्र फिरण्यासाठी देवबाग हे उत्कृष्ट थांब्याचे ठिकाण आहे.',
        hi: 'दक्षिण कोंकण और गोवा की संयुक्त यात्रा के लिए देवबाग बेहतरीन पड़ाव है।',
        en: 'Devbag pairs effortlessly with Sindhudurg Fort and onward road trips into North Goa.',
      },
    ],
    nearbySlugs: ['tarkarli-sindhudurg-konkan', 'kunkeshwar-mandir-devgad-konkan', 'north-goa-beaches-forts'],
    relatedBlogSlugs: ['konkan-coastal-road-trip-beaches-guide', 'konkan-to-goa-4-day-itinerary-from-mumbai-pune'],
  },

  // =========================================================================
  // KONKAN FAMOUS FORTS (SEA FORTS)
  // =========================================================================
  {
    slug: 'murud-janjira-fort-konkan',
    layoutType: 'fort',
    name: {
      mr: 'किल्ले मुरुड-जंजिरा, रायगड (कोकण)',
      hi: 'मुरुड-जंजीरा जलदुर्ग, रायगढ़ (कोंकण)',
      en: 'Murud-Janjira Sea Fort, Konkan',
    },
    district: { mr: 'रायगड', hi: 'रायगढ़', en: 'Raigad' },
    region: 'konkan',
    categories: ['forts-history', 'konkan-beaches', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: true,
    coordinates: {
      lat: '18.2990° N',
      lng: '72.9644° E',
      mapQuery: 'Murud+Janjira+Fort,Rajapuri,Raigad,Maharashtra',
    },
    coverImage: IMAGES.konkanSeaFort,
    galleryImages: [
      {
        src: IMAGES.konkanSeaFort,
        caption: {
          mr: 'अरबी समुद्रातील अजिंक्य मानला जाणारा अभेद्य मुरुड-जंजिरा जलदुर्ग',
          hi: 'अरब सागर में स्थित अजेय ऐतिहासिक मुरुड-जंजीरा जलदुर्ग',
          en: 'The impregnable island ramparts of Murud-Janjira rising directly out of the Arabian Sea',
        },
      },
      {
        src: IMAGES.konkanGoldenBeach,
        caption: {
          mr: 'जंजिरा परिसरातील मुरुड आणि काशीदचा निसर्गरम्य कोकण किनारा',
          hi: 'जंजीरा के पास स्थित मुरुड और काशीद का सुंदर तट',
          en: 'Nearby palm-fringed Murud shoreline across the bay from the fort',
        },
      },
    ],
    tagline: {
      mr: 'अरबी समुद्रातील २२ एकरांवर पसरलेला अजिंक्य जलदुर्ग, कलाल बांगडी तोफ आणि समुद्राच्या मधोमध गोड्या पाण्याचे तलाव',
      hi: 'अरब सागर के बीच २२ एकड़ में फैला अजेय जलदुर्ग, प्रसिद्ध कलाल बांगड़ी तोप और मीठे पानी के तालाब',
      en: 'India’s famed unconquered 22-acre island sea fort featuring 40-ft basalt walls, Kalal Bangdi cannon, and freshwater lakes mid-sea',
    },
    introduction: {
      mr: 'रायगड जिल्ह्यातील मुरुडजवळील राजपुरी बंदरापासून समुद्रात सुमारे अर्धा किमी आत वसलेला मुरुड-जंजिरा हा भारतातील सर्वात अभेद्य जलदुर्गांपैकी एक मानला जातो. सुमारे ४० फूट उंच काळ्या दगडाची तटबंदी, १९ गोलाकार बुरूज आणि समुद्राच्या खाऱ्या पाण्यात असूनही गडावर असलेले गोड्या पाण्याचे तलाव हे येथील अद्वितीय स्थापत्य चमत्कार आहेत.',
      hi: 'रायगढ़ जिले के मुरुड के पास राजपुरी जेट्टी से अरब सागर में स्थित मुरुड-जंजीरा भारत के सबसे अभेद्य जलदुर्गों में से एक है। लगभग ४० फीट ऊँची तटबंदी, १९ गोल बुर्ज और खारे समुद्र के बीच मीठे पानी के दो बड़े तालाब इसकी अद्भुत विशेषता हैं।',
      en: 'Standing on an oval rocky island off Rajapuri Jetty near Murud in Raigad district, Murud-Janjira is renowned as one of India’s strongest sea forts. Enclosed by 40-foot black basalt walls and 19 rounded bastions, it remarkably preserves two deep freshwater tanks surrounded entirely by saltwater.',
    },
    locationNote: {
      mr: 'राजपुरी जेट्टी, मुरुड, जि. रायगड (अलिबागपासून ~५२ किमी; मुंबईपासून ~१५५ किमी; पुण्यापासून ~१६५ किमी).',
      hi: 'राजपुरी जेट्टी, मुरुड, जिला रायगढ़ (अलीबाग से ~५२ किमी; मुंबई से ~१५५ किमी; पुणे से ~१६५ किमी)।',
      en: 'Accessible via sailboat/ferry from Rajapuri Jetty near Murud, Raigad (~52 km south of Alibaug; ~155 km from Mumbai).',
    },
    historyAndSignificance: {
      mr: '१५व्या शतकात स्थानिक कोळी बांधवांनी उभारलेल्या लाकडी कोटाचे पुढे अहमदनगरच्या निजामशाहीतील मलिक अंबरने सुमारे १५६७ मध्ये मजबूत दगडी जलदुर्गात रूपांतर केले. पुढे सिद्दी राज्यकर्त्यांच्या ताब्यात राहिलेल्या या गडावर पोर्तुगीज, ब्रिटिश तसेच मराठ्यांनी अनेक मोहिमा केल्या; छत्रपती संभाजी महाराजांनी जंजिऱ्यासमोर पद्मदुर्ग (कासा) हा जलदुर्ग बांधून जोरदार आव्हान उभे केले होते.',
      hi: '१५वीं शताब्दी में कोली मछुआरों द्वारा निर्मित लकड़ी के ढाँचे को लगभग १५६७ में मलिक अंबर ने मजबूत पत्थर के जलदुर्ग में परिवर्तित किया। सिद्दी शासकों के अधीन यह किला पुर्तगालियों, अंग्रेजों और मराठों के कई आक्रमणों के बावजूद अजेय रहा।',
      en: 'Originally a 15th-century wooden coastal bastion built by local Koli fishermen, it was fortified in dressed stone under Malik Ambar around 1567 and held by the Siddis of Janjira. Despite repeated sieges by Portuguese, British, and Maratha fleets—including Chhatrapati Sambhaji Maharaj’s dramatic 1682 campaign—Janjira remained unconquered.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'लपलेला मुख्य दरवाजा व पंजात हत्ती पकडलेल्या वाघाचे शिल्प: गडाच्या अभेद्य सामर्थ्याचे प्रतीक.',
        hi: 'छिपा हुआ मुख्य द्वार और छह हाथियों को दबाए सिंह का प्रतीकात्मक शिल्प।',
        en: 'Concealed Main Gate & Lion-Elephant Carving: Famous sculpture symbolizing the fort’s maritime power.',
      },
      {
        mr: 'कलाल बांगडी, लांडा कासम आणि चावरी तोफा: पंचधातूच्या ऐतिहासिक अजस्त्र तोफा.',
        hi: 'कलाल बांगड़ी, लांडा कासम और चावरी जैसी विशाल ऐतिहासिक तोपें।',
        en: 'Kalal Bangdi, Landa Kasam & Chavri Cannons: Massive five-metal cannons resting on the bastions.',
      },
      {
        mr: 'गोड्या पाण्याचे तलाव व नवाबाचा राजवाडा: समुद्राच्या मधोमध वर्षभर गोडे पाणी देणारे दोन मोठे तलाव व पाच मजली वाड्याचे अवशेष.',
        hi: 'मीठे पानी के दो विशाल तालाब और नवाब के महल के भव्य अवशेष।',
        en: 'Freshwater Tanks & Nawab’s Palace Ruins: Two natural sweet-water reservoirs and multi-storey palace ruins.',
      },
    ],
    howToReach: {
      road: {
        mr: 'मुंबईहून अलिबाग-काशीद मार्गे किंवा रोहा-मुरुड मार्गे राजपुरी जेट्टी (~१५५ किमी). पुण्याहून ताम्हिणी घाट-रोहा-मुरुड मार्गे (~१६५ किमी).',
        hi: 'मुंबई से अलीबाग-काशीद या रोहा मार्ग से (~१५५ किमी) और पुणे से ताम्हिणी घाट-रोहा मार्ग से (~१६५ किमी)।',
        en: 'Drive from Mumbai via Alibaug–Kashid or NH 66–Roha (~155 km), or from Pune via Tamhini Ghat–Roha–Murud (~165 km) to Rajapuri Jetty.',
      },
      rail: {
        mr: 'कोकण रेल्वेवरील रोहा रेल्वे स्थानक (~४२ किमी) हे सर्वात जवळचे स्थानक आहे.',
        hi: 'कोंकण रेलवे पर रोहा रेलवे स्टेशन (~४२ किमी) निकटतम स्टेशन है।',
        en: 'Roha Railway Station (~42 km) on the Konkan Railway is the nearest railhead.',
      },
      air: {
        mr: 'मुंबई विमानतळ (~१६० किमी) आणि पुणे विमानतळ (~१७० किमी).',
        hi: 'मुंबई (~१६० किमी) और पुणे (~१७० किमी) निकटतम हवाई अड्डे हैं।',
        en: 'Mumbai Airport (~160 km) and Pune Airport (~170 km).',
      },
    },
    distances: [
      {
        from: { mr: 'अलिबाग', hi: 'अलीबाग', en: 'Alibaug' },
        distanceKm: '52 km',
        routeSummary: {
          mr: 'रेवदंडा-काशीद-मुरुड-राजपुरी जेट्टी मार्गे',
          hi: 'रेवदंडा-काशीद-मुरुड मार्ग',
          en: 'Scenic coastal road via Kashid & Murud',
        },
      },
      {
        from: { mr: 'मुंबई', hi: 'मुंबई', en: 'Mumbai' },
        distanceKm: '155 km',
        routeSummary: {
          mr: 'पनवेल-पेण-रोहा-मुरुड मार्गे',
          hi: 'पनवेल-पेण-रोहा-मुरुड मार्ग',
          en: 'Via Pen, Roha & Murud to Rajapuri Jetty',
        },
      },
      {
        from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
        distanceKm: '165 km',
        routeSummary: {
          mr: 'ताम्हिणी घाट-रोहा-मुरुड मार्गे',
          hi: 'ताम्हिणी घाट-रोहा-मुरुड मार्ग',
          en: 'Via Tamhini Ghat, Kolad & Roha',
        },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मे. पावसाळ्यात (जून ते सप्टेंबर) समुद्र खवळलेला असल्याने राजपुरीहून गडावर जाणारी बोट सेवा बंद असते.',
      hi: 'अक्टूबर से मई। मानसून (जून–सितंबर) में समुद्री लहरों के कारण नाव सेवा बंद रहती है।',
      en: 'October to May. Sailboat ferries from Rajapuri Jetty suspend operations during the monsoon (June–September).',
    },
    timingsAndFeesNote: {
      mr: 'राजपुरी जेट्टीवरून स्थानिक शिडाच्या/मोटार बोटी साधारणतः सकाळी ७:०० ते संध्याकाळी ५:३०–६:०० दरम्यान चालतात. बोट तिकीट व ASI शुल्क जेट्टी काऊंटरवर तपासावे.',
      hi: 'राजपुरी जेट्टी से नावें सामान्यतः सुबह ७:०० से शाम ६:०० बजे तक चलती हैं; टिकट दर काउंटर पर जाँचें।',
      en: 'Local sail/motor boats operate from Rajapuri Jetty roughly 7:00 AM to 6:00 PM (tide & weather permitting). Confirm official boat and ASI fees at the jetty.',
    },
    visitorInfo: {
      mr: 'गडाच्या दारापाशी बोटीतून उतरताना दगडी पायऱ्या निसरड्या असू शकतात; स्थानिक मार्गदर्शक (गाईड) घेतल्यास गडाचा इतिहास अधिक समृद्धपणे समजतो.',
      hi: 'किले के प्रवेश पर नाव से उतरते समय फिसलन हो सकती है; सावधानी रखें और पानी साथ लेकर जाएँ।',
      en: 'Step carefully onto the stone landing steps from the boat, carry drinking water, and allow 90 minutes inside the fort.',
    },
    visitorTips: [
      {
        mr: 'सकाळी ८:०० ते १०:३० या वेळेत राजपुरी जेट्टीवर पोहोचल्यास बोट रांग आणि दुपारचे ऊन टाळता येते.',
        hi: 'सुबह जल्दी राजपुरी जेट्टी पहुँचने से भीड़ और तेज़ धूप से बचाव होता है।',
        en: 'Reach Rajapuri Jetty before 10:00 AM to beat weekend boat queues and midday heat.',
      },
      {
        mr: 'मुरुड बीच, काशीद बीच आणि खोखरी गुंबज ही जवळील ठिकाणे एकाच दिवसात सहज पाहता येतात.',
        hi: 'मुरुड बीच और काशीद बीच को जंजीरा यात्रा के साथ आसानी से जोड़ा जा सकता है।',
        en: 'Combine Murud-Janjira with Murud Beach and a sunset stop at Kashid Beach.',
      },
    ],
    nearbySlugs: ['alibaug-kashid-beach-konkan', 'kolaba-fort-alibaug-konkan', 'diveagar-beach-konkan'],
    relatedBlogSlugs: ['konkan-maratha-sea-forts-janjira-vijaydurg-sindhudurg'],
  },
  {
    slug: 'vijaydurg-fort-konkan',
    layoutType: 'fort',
    name: {
      mr: 'किल्ले विजयदुर्ग, सिंधुदुर्ग (कोकण)',
      hi: 'विजयदुर्ग किला, सिंधुदुर्ग (कोंकण)',
      en: 'Vijaydurg Fort, Konkan',
    },
    district: { mr: 'सिंधुदुर्ग', hi: 'सिंधुदुर्ग', en: 'Sindhudurg' },
    region: 'konkan',
    categories: ['forts-history', 'konkan-beaches', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: true,
    coordinates: {
      lat: '16.5608° N',
      lng: '73.3333° E',
      mapQuery: 'Vijaydurg+Fort,Devgad,Sindhudurg,Maharashtra',
    },
    coverImage: IMAGES.konkanSeaFort,
    galleryImages: [
      {
        src: IMAGES.konkanSeaFort,
        caption: {
          mr: 'तिहेरी तटबंदीने वेढलेला व मराठा आरमाराचे बलस्थान असलेला किल्ले विजयदुर्ग',
          hi: 'तिहरी तटबंदी से सुरक्षित मराठा नौसेना का ऐतिहासिक गढ़ विजयदुर्ग',
          en: 'Triple-walled coastal bastions of Vijaydurg guarding the Waghotan Creek and Arabian Sea',
        },
      },
      {
        src: IMAGES.konkanCoast,
        caption: {
          mr: 'सिंधुदुर्ग जिल्ह्यातील जांभ्या दगडांचा रमणीय किनारा',
          hi: 'सिंधुदुर्ग का लेटराइट तटीय सौंदर्य और अरब सागर',
          en: 'Laterite headlands and calm Arabian Sea waters along Devgad–Vijaydurg',
        },
      },
    ],
    tagline: {
      mr: '‘पूर्वेकडील जिब्राल्टर’ व UNESCO जागतिक वारसा यादीत समाविष्ट (२०२५) मराठा आरमाराचा अभेद्य किल्ला',
      hi: '‘पूर्व का जिब्राल्टर’ व UNESCO विश्व धरोहर (२०२५) में शामिल मराठा नौसेना का गौरवशाली दुर्ग',
      en: 'The “Eastern Gibraltar” and UNESCO World Heritage Maratha Military Landscape fort with a submerged stone sea wall',
    },
    introduction: {
      mr: 'सिंधुदुर्ग जिल्ह्यातील देवगड तालुक्यात वाघोटण खाडी आणि अरबी समुद्राच्या मुखावर वसलेला विजयदुर्ग हा सिंधुदुर्ग किनाऱ्यावरील सर्वात प्राचीन व सामर्थ्यशाली जलदुर्ग आहे. तिहेरी भक्कम तटबंदी, २७ बुरूज आणि समुद्राखाली बांधलेली गुप्त दगडी भिंत यामुळे त्याला ‘पूर्वेकडील जिब्राल्टर’ म्हणून ओळखले जाते. २०२५ मध्ये या किल्ल्याचा समावेश UNESCO च्या ‘मराठा मिलिटरी लँडस्केप्स ऑफ इंडिया’ जागतिक वारसा यादीत झाला आहे.',
      hi: 'सिंधुदुर्ग जिले के देवगढ़ तालुका में वाघोटन खाड़ी के मुहाने पर स्थित विजयदुर्ग कोंकण का सबसे प्राचीन और सशक्त समुद्री किला है। तिहरी तटबंदी और समुद्र के भीतर बनी गुप्त पत्थर की दीवार के कारण इसे ‘पूर्व का जिब्राल्टर’ कहा जाता है और २०२५ में इसे UNESCO विश्व धरोहर में स्थान मिला है।',
      en: 'Guarding the mouth of the Waghotan Creek in Devgad taluka, Vijaydurg is the oldest sea fort on the Sindhudurg coast and a 2025 UNESCO World Heritage site under the Maratha Military Landscapes of India. Surrounded by water on three sides yet reachable directly by road, it boasts triple stone ramparts and an ingenious submerged sea wall engineered to wreck enemy ships.',
    },
    locationNote: {
      mr: 'विजयदुर्ग गाव, ता. देवगड, जि. सिंधुदुर्ग (कोल्हापूरपासून ~१५० किमी; रत्नागिरीपासून ~१०० किमी).',
      hi: 'विजयदुर्ग, तालुका देवगढ़, जिला सिंधुदुर्ग (कोल्हापुर से ~१५० किमी; रत्नागिरी से ~१०० किमी)।',
      en: 'Vijaydurg village, Devgad taluka, Sindhudurg district (~150 km from Kolhapur; ~100 km south of Ratnagiri).',
    },
    historyAndSignificance: {
      mr: 'या किल्ल्याची मूळ उभारणी शिलाहार राजा भोज (द्वितीय) यांनी ११९३ ते १२०५ दरम्यान केली होती. पूर्वी ‘घेरिया’ नावाने ओळखला जाणारा हा गड छत्रपती शिवाजी महाराजांनी १६५३ मध्ये जिंकून त्याची तिहेरी तटबंदी मजबूत केली आणि त्याचे नाव ‘विजयदुर्ग’ ठेवले. पुढे सरखेल कान्होजी आंग्रे यांनी विजयदुर्गला मराठा आरमाराचे प्रमुख मुख्यालय बनवले. १८६८ मध्ये सूर्याचे निरीक्षण करताना हेलियम वायूच्या शोधाशीही विजयदुर्गच्या ‘साहेबाच्या ओट्याचा’ ऐतिहासिक वैज्ञानिक संबंध आहे.',
      hi: 'मूल रूप से ११९३–१२०५ में शिलाहार शासक राजा भोज द्वितीय द्वारा निर्मित इस किले को छत्रपति शिवाजी महाराज ने मजबूत कर ‘विजयदुर्ग’ नाम दिया। सरखेल कान्होजी आंग्रे के नेतृत्व में यह मराठा नौसेना का प्रमुख केंद्र बना। १८६८ के सूर्यग्रहण के दौरान हीलियम की वैज्ञानिक खोज से भी इसका ऐतिहासिक जुड़ाव है।',
      en: 'Originally built by Shilahara ruler Raja Bhoja II (1193–1205 AD) as Gheria, the fort was captured and substantially expanded by Chhatrapati Shivaji Maharaj, who renamed it Vijaydurg. Under Admiral Kanhoji Angre, it became the premier naval dockyard of the Maratha Navy. Remarkably, in 1868, astronomers observing a solar eclipse from Vijaydurg’s bastion contributed to the discovery of the element helium.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'तिहेरी तटबंदी व २७ बुरूज: गोमुखी प्रवेशद्वार आणि समुद्राखाली सुमारे १० फूट खोल लपवलेली १२२ मीटर लांब दगडी भिंत.',
        hi: 'तिहरी तटबंदी, २७ बुर्ज और समुद्र के भीतर छिपी प्राचीन रक्षात्मक दीवार।',
        en: 'Triple Ramparts & Submerged Sea Wall: 27 massive bastions and a 122-m underwater barrier protecting the harbour.',
      },
      {
        mr: 'खलबतखाना, दारूगोळ्याची कोठारे आणि भुयारी मार्ग: मराठाकालीन रणनीती व स्थापत्याचा जिवंत पुरावा.',
        hi: 'खलबतखाना, बारूदखाना और ऐतिहासिक वाघोटन खाड़ी गोदी (डॉकयार्ड)।',
        en: 'Khalbatkhana, Ammunition Depots & Maratha Dry Dock: Historic naval ship-repair dock upstream on Waghotan Creek.',
      },
      {
        mr: 'साहेबाचा ओटा (हेलियम निरीक्षण स्थळ) आणि किल्ल्यावरून दिसणारा अरबी समुद्राचा विस्तीर्ण नजारा.',
        hi: '१८६८ के सूर्यग्रहण व हीलियम शोध से जुड़ा ऐतिहासिक अवलोकन चबूतरा।',
        en: '1868 Solar Eclipse Platform & Panoramic Sea Views over the Arabian Sea.',
      },
    ],
    howToReach: {
      road: {
        mr: 'रत्नागिरीहून राजापूर-विजयदुर्ग मार्गे (~१०० किमी) किंवा कोल्हापूरहून गगनबावडा-तळेरे-देवगड मार्गे विजयदुर्ग (~१५० किमी). गडाच्या दरवाजापर्यंत थेट रस्ता असल्याने बोटीची गरज लागत नाही.',
        hi: 'कोल्हापुर से गगनबावड़ा-तलेरे मार्ग (~१५० किमी) या रत्नागिरी-राजापुर मार्ग (~१०० किमी) द्वारा सीधे सड़क से किले तक पहुँचा जा सकता है।',
        en: 'No ferry is required—Vijaydurg is connected directly by road from Kolhapur via Gaganbawda–Talere (~150 km) and from NH 66 via Tarale/Rajapur.',
      },
      rail: {
        mr: 'कोकण रेल्वेवरील राजापूर रोड (~५० किमी) किंवा कणकवली रेल्वे स्थानक (~७५ किमी) जवळचे रेल्वे स्थानक आहे.',
        hi: 'कोंकण रेलवे पर राजापुर रोड (~५० किमी) या कणकवली (~७५ किमी) निकटतम रेलवे स्टेशन हैं।',
        en: 'Rajapur Road (~50 km) and Kankavli (~75 km) on the Konkan Railway are the closest railheads.',
      },
      air: {
        mr: 'सिंधुदुर्ग (चिपी) विमानतळ (~८५ किमी) आणि गोवा मोपा विमानतळ (~१३५ किमी).',
        hi: 'सिंधुदुर्ग चिपी हवाई अड्डा (~८५ किमी) और गोवा मोपा हवाई अड्डा (~१३५ किमी)।',
        en: 'Sindhudurg Chipi Airport (~85 km) and Manohar International Airport, Mopa (~135 km).',
      },
    },
    distances: [
      {
        from: { mr: 'कुणकेश्वर मंदिर (देवगड)', hi: 'कुणकेश्वर मंदिर', en: 'Kunkeshwar Mandir (Devgad)' },
        distanceKm: '32 km',
        routeSummary: {
          mr: 'देवगड-विजयदुर्ग किनारी महामार्गे',
          hi: 'देवगढ़-विजयदुर्ग तटीय मार्ग',
          en: 'Scenic Devgad coastal highway',
        },
      },
      {
        from: { mr: 'कोल्हापूर', hi: 'कोल्हापुर', en: 'Kolhapur' },
        distanceKm: '150 km',
        routeSummary: {
          mr: 'गगनबावडा घाट-तळेरे-विजयदुर्ग मार्गे',
          hi: 'गगनबावड़ा घाट-तलेरे मार्ग',
          en: 'Via Gaganbawda Ghat & Talere',
        },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मार्च. थेट रस्ता असल्यामुळे पावसाळ्यातही गडाचे बाह्य सौंदर्य पाहता येते, मात्र तटबंदीवर सावधगिरी बाळगावी.',
      hi: 'अक्टूबर से मार्च भ्रमण के लिए सर्वोत्तम है। सीधे सड़क संपर्क के कारण वर्षभर पहुँचा जा सकता है।',
      en: 'October to March provides clear skies and refreshing coastal winds; accessible year-round by road.',
    },
    timingsAndFeesNote: {
      mr: 'किल्ला साधारणतः सूर्योदयापासून सूर्यास्तापर्यंत (सकाळी ८:०० ते संध्याकाळी ६:००) खुला असतो; भारतीय पुरातत्त्व सर्वेक्षण (ASI) चे नियम लागू आहेत.',
      hi: 'किला सूर्योदय से सूर्यास्त तक खुला रहता है; ASI संरक्षण नियमों का पालन करें।',
      en: 'Open during daylight hours (approx. sunrise to sunset). Protected ASI monument—no boat ticket needed.',
    },
    visitorInfo: {
      mr: 'विजयदुर्ग पाहताना देवगडची प्रसिद्ध हापूस आंब्याची बाग (एप्रिल-मे) आणि कुणकेश्वर मंदिर सहज जोडता येते.',
      hi: 'विजयदुर्ग के साथ देवगढ़ का कुणकेश्वर मंदिर और देवगढ़ बीच एक ही दिन में आसानी से देखे जा सकते हैं।',
      en: 'Pair Vijaydurg with Kunkeshwar Mandir (32 km) and Devgad Windmill Garden along the coastal road.',
    },
    visitorTips: [
      {
        mr: 'किल्ल्यावर पूर्ण फेरफटका मारण्यासाठी किमान १.५ ते २ तास वेळ व पिण्याचे पाणी सोबत ठेवावे.',
        hi: 'किले का पूरा भ्रमण करने के लिए १.५–२ घंटे और पीने का पानी साथ रखें।',
        en: 'Allow 1.5–2 hours to walk the upper ramparts and carry drinking water and sun protection.',
      },
      {
        mr: 'विजयदुर्ग जेट्टीवरून संध्याकाळच्या वेळी किल्ल्याच्या बाहेरील अभेद्य तटबंदीचे सुंदर छायाचित्रण करता येते.',
        hi: 'शाम के समय जेट्टी से किले की विशाल समुद्री तटबंदी का अद्भुत दृश्य दिखाई देता है।',
        en: 'Visit in the late afternoon for golden light across the massive laterite bastions.',
      },
    ],
    nearbySlugs: ['kunkeshwar-mandir-devgad-konkan', 'tarkarli-sindhudurg-konkan', 'ganpatipule-mandir-beach-konkan'],
    relatedBlogSlugs: ['konkan-maratha-sea-forts-janjira-vijaydurg-sindhudurg'],
  },
  {
    slug: 'suvarnadurg-fort-dapoli-konkan',
    layoutType: 'fort',
    name: {
      mr: 'किल्ले सुवर्णदुर्ग आणि कनकदुर्ग, हर्णे (दापोली)',
      hi: 'सुवर्णदुर्ग और कनकदुर्ग किला, हर्णे (दापोली)',
      en: 'Suvarnadurg & Kanakdurg Fort, Harnai (Dapoli)',
    },
    district: { mr: 'रत्नागिरी', hi: 'रत्नागिरी', en: 'Ratnagiri' },
    region: 'konkan',
    categories: ['forts-history', 'konkan-beaches', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: false,
    coordinates: {
      lat: '17.8169° N',
      lng: '73.0850° E',
      mapQuery: 'Suvarnadurg+Fort,Harnai,Dapoli,Ratnagiri,Maharashtra',
    },
    coverImage: IMAGES.konkanSeaFort,
    galleryImages: [
      {
        src: IMAGES.konkanSeaFort,
        caption: {
          mr: 'हर्णे बंदराजवळ अरबी समुद्रात उभा ऐतिहासिक सुवर्णदुर्ग जलदुर्ग',
          hi: 'हर्णे तट के सामने अरब सागर में स्थित ऐतिहासिक सुवर्णदुर्ग किला',
          en: 'Suvarnadurg’s sea-carved basalt walls off Harnai Port in Ratnagiri',
        },
      },
      {
        src: IMAGES.konkanGoldenBeach,
        caption: {
          mr: 'हर्णे व मुरुड दापोलीचा स्वच्छ कोकण किनारा',
          hi: 'हर्णे और मुरुड-दापोली का सुंदर समुद्र तट',
          en: 'Harnai and Murud shoreline directly opposite the island fortress',
        },
      },
    ],
    tagline: {
      mr: 'कोकणचा ‘सोनेरी जलदुर्ग’—छत्रपती शिवाजी महाराजांनी १६६० मध्ये जिंकलेला व UNESCO वारसा यादीतील ऐतिहासिक किल्ला',
      hi: 'कोंकण का ‘स्वर्ण जलदुर्ग’—छत्रपति शिवाजी महाराज द्वारा १६६० में सुदृढ़ किया गया ऐतिहासिक समुद्री किला',
      en: 'The “Golden Sea Fort” off Harnai Port—a UNESCO-inscribed Maratha naval bastion paired with onshore Kanakdurg Fort',
    },
    introduction: {
      mr: 'रत्नागिरी जिल्ह्यातील दापोली तालुक्यात हर्णे बंदरासमोर अरबी समुद्रात सुमारे ८ एकर बेटावर उभा असलेला सुवर्णदुर्ग हा कोकणचा अभिमान आहे. सुवर्णदुर्गाच्या संरक्षणासाठी किनाऱ्यावर कनकदुर्ग, फत्तेगड आणि गोवागड हे तीन उपकिल्ले बांधले गेले होते. २०२५ मध्ये सुवर्णदुर्गाचा UNESCO च्या मराठा मिलिटरी लँडस्केप्स यादीत समावेश झाला आहे.',
      hi: 'रत्नागिरी जिले के दापोली में हर्णे बंदरगाह के सामने समुद्र में ८ एकड़ द्वीप पर निर्मित सुवर्णदुर्ग एक प्रसिद्ध मराठा जलदुर्ग है। इसकी सुरक्षा के लिए तट पर कनकदुर्ग, फतेहगढ़ और गोवागढ़ के उप-किले बने हैं।',
      en: 'Occupying an 8-acre rocky islet just 15 minutes by boat from Harnai Port in Dapoli, Suvarnadurg (“Golden Fort”) formed the heart of a four-fort defensive cluster alongside landward Kanakdurg, Fattegad, and Goagad. Inscribed in 2025 as part of the UNESCO World Heritage Maratha Military Landscapes of India, it offers raw, uncrowded coastal heritage.',
    },
    locationNote: {
      mr: 'हर्णे बंदर, ता. दापोली, जि. रत्नागिरी (दापोलीपासून ~१५ किमी; पुण्यापासून ~२१० किमी; मुंबईपासून ~२३५ किमी).',
      hi: 'हर्णे बंदरगाह, दापोली, जिला रत्नागिरी (दापोली से ~१५ किमी; पुणे से ~२१० किमी)।',
      en: 'Off Harnai Port, Dapoli taluka, Ratnagiri district (~15 km from Dapoli town; ~210 km from Pune).',
    },
    historyAndSignificance: {
      mr: 'आदिलशाही काळात उभारलेला हा जलदुर्ग छत्रपती शिवाजी महाराजांनी १६६० मध्ये ताब्यात घेऊन त्याची भव्य तटबंदी व बुरूज नव्याने मजबूत केले. पुढे सरखेल कान्होजी आंग्रे यांचे जन्मस्थान व आरमाराचे प्रमुख केंद्र म्हणून सुवर्णदुर्ग मराठा सागरी सामर्थ्याचे प्रतीक ठरले.',
      hi: 'आदिलशाही काल में बने इस किले को छत्रपति शिवाजी महाराज ने १६६० में जीतकर मजबूत किया। यह महान मराठा नौसेना प्रमुख सरखेल कान्होजी आंग्रे का प्रमुख समुद्री गढ़ था।',
      en: 'Originally built under the Adil Shahi dynasty and captured by Chhatrapati Shivaji Maharaj in 1660, Suvarnadurg was reinforced with interlocking stone ramparts and later served as a major base for Admiral Kanhoji Angre.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'कासवाचे कोरीव शिल्प व मारुती मूर्ती: मुख्य प्रवेशद्वारावरील वैशिष्ट्यपूर्ण दगडी कोरीवकाम.',
        hi: 'प्रवेश द्वार पर उकेरा गया प्रसिद्ध कछुए का शिल्प और हनुमान प्रतिमा।',
        en: 'Carved Tortoise Relief & Hanuman Shrine: Distinctive sculptures greeting visitors at the sea gate.',
      },
      {
        mr: 'कनकदुर्ग व हर्णे दीपगृह (लाइटहाऊस): मुख्य भूमीवरून सहज जाता येणारा कनकदुर्ग व तिथून दिसणारा संपूर्ण सुवर्णदुर्ग.',
        hi: 'कनकदुर्ग और हर्णे लाइटहाउस: मुख्य भूमि से सुवर्णदुर्ग का विहंगम दृश्य।',
        en: 'Kanakdurg Fort & Harnai Lighthouse: Walkable mainland fort overlooking Suvarnadurg across the channel.',
      },
      {
        mr: 'पाण्याची टाकी व विशाल दगडी तटबंदी: थेट खडकातून घडवलेली अभेद्य सागरी भिंत.',
        hi: 'प्राकृतिक चट्टान से जुड़ी विशाल पाषाण तटबंदी और जलकुंड।',
        en: 'Rock-Cut Bastions & Cisterns: Walls seamlessly keyed into the dark coastal basalt reef.',
      },
    ],
    howToReach: {
      road: {
        mr: 'दापोलीहून आसूद-मुरुड मार्गे हर्णे बंदर (~१५ किमी). पुण्याहून ताम्हिणी घाट-मंडणगड-दापोली मार्गे (~२१० किमी).',
        hi: 'दापोली से मुरुड होकर हर्णे बंदरगाह (~१५ किमी); पुणे से ताम्हिणी घाट-दापोली मार्ग (~२१० किमी)।',
        en: 'Drive 15 km west from Dapoli town via Asud–Murud to Harnai Port; from Pune (~210 km) or Mumbai (~235 km).',
      },
      rail: {
        mr: 'कोकण रेल्वेवरील खेड रेल्वे स्थानक (~३५ किमी) सर्वात जवळचे आहे.',
        hi: 'कोंकण रेलवे पर खेड रेलवे स्टेशन (~३५ किमी) निकटतम स्टेशन है।',
        en: 'Khed Railway Station (~35 km) on the Konkan Railway.',
      },
      air: {
        mr: 'पुणे विमानतळ (~२१० किमी) आणि मुंबई विमानतळ (~२४० किमी).',
        hi: 'पुणे (~२१० किमी) और मुंबई (~२४० किमी) निकटतम हवाई अड्डे हैं।',
        en: 'Pune Airport (~210 km) and Mumbai Airport (~240 km).',
      },
    },
    distances: [
      {
        from: { mr: 'दापोली', hi: 'दापोली', en: 'Dapoli Town' },
        distanceKm: '15 km',
        routeSummary: {
          mr: 'दापोली-मुरुड-हर्णे बंदर मार्गे',
          hi: 'दापोली-मुरुड-हर्णे मार्ग',
          en: 'Direct coastal descent via Murud to Harnai',
        },
      },
      {
        from: { mr: 'खेड रेल्वे स्थानक', hi: 'खेड रेलवे स्टेशन', en: 'Khed Railway Station' },
        distanceKm: '35 km',
        routeSummary: {
          mr: 'खेड-दापोली-हर्णे मार्गे',
          hi: 'खेड-दापोली-हर्णे मार्ग',
          en: 'Via Dapoli town to Harnai Port',
        },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मे. पावसाळ्यात हर्णे बंदरातून सुवर्णदुर्गला जाणारी बोट सेवा बंद असते; मात्र कनकदुर्गवरून किल्ला पाहता येतो.',
      hi: 'अक्टूबर से मई। मानसून में नाव सेवा बंद रहती है, किंतु कनकदुर्ग से दृश्य देखा जा सकता है।',
      en: 'October to May for island ferry crossings. During monsoon, boat ferries close, though onshore Kanakdurg remains accessible.',
    },
    timingsAndFeesNote: {
      mr: 'हर्णे बंदरातून स्थानिक बोटी सकाळी ८:०० ते संध्याकाळी ५:०० दरम्यान भरती-ओहोटीनुसार सुटतात (~१५ मिनिटांचा प्रवास).',
      hi: 'हर्णे बंदरगाह से नावें सुबह ८:०० से शाम ५:०० के बीच ज्वार के अनुसार चलती हैं (~१५ मिनट की यात्रा)।',
      en: 'Boats depart Harnai Port roughly 8:00 AM–5:00 PM depending on tides (~15 min crossing). Verify return boat wait time before landing.',
    },
    visitorInfo: {
      mr: 'किल्ल्यावर कोणतेही दुकान नाही, त्यामुळे पुरेसे पिण्याचे पाणी व टोपी सोबत ठेवावी आणि मजबूत शूज वापरावेत.',
      hi: 'किले के भीतर दुकानें नहीं हैं, इसलिए पीने का पानी और मजबूत जूते अवश्य साथ रखें।',
      en: 'There are no shops on the island—carry drinking water, sun protection, and gripping footwear for uneven stone paths.',
    },
    visitorTips: [
      {
        mr: 'सकाळी कनकदुर्ग व सुवर्णदुर्ग पाहून दुपारी मुरुड-कर्दे बीचवर निवांत वेळ घालवता येतो.',
        hi: 'सुबह सुवर्णदुर्ग और कनकदुर्ग देखकर शाम मुरुड-कर्दे तट पर बिताई जा सकती है।',
        en: 'Visit Suvarnadurg in the morning and climb Kanakdurg for sweeping late-afternoon photographs of the island.',
      },
    ],
    nearbySlugs: ['dapoli-murud-beach-konkan', 'harihareshwar-mandir-konkan', 'ganpatipule-mandir-beach-konkan'],
    relatedBlogSlugs: ['konkan-maratha-sea-forts-janjira-vijaydurg-sindhudurg'],
  },
  {
    slug: 'kolaba-fort-alibaug-konkan',
    layoutType: 'fort',
    name: {
      mr: 'किल्ले कुलाबा, अलिबाग (रायगड)',
      hi: 'कोलाबा किला, अलीबाग (रायगढ़)',
      en: 'Kolaba Fort, Alibaug (Konkan)',
    },
    district: { mr: 'रायगड', hi: 'रायगढ़', en: 'Raigad' },
    region: 'konkan',
    categories: ['forts-history', 'konkan-beaches', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: false,
    coordinates: {
      lat: '18.6344° N',
      lng: '72.8642° E',
      mapQuery: 'Kolaba+Fort,Alibaug,Raigad,Maharashtra',
    },
    coverImage: IMAGES.konkanSeaFort,
    galleryImages: [
      {
        src: IMAGES.konkanSeaFort,
        caption: {
          mr: 'अलिबाग किनाऱ्यासमोर ओहोटीच्या वेळी पायी जाता येणारा ऐतिहासिक कुलाबा जलदुर्ग',
          hi: 'अलीबाग तट के सामने स्थित ऐतिहासिक कोलाबा जलदुर्ग',
          en: 'Kolaba Sea Fort standing ~1.5 km off Alibaug Beach in Raigad',
        },
      },
      {
        src: IMAGES.konkanGoldenBeach,
        caption: {
          mr: 'अलिबाग समुद्रकिनारा व कुलाबा परिसराचे संध्याकाळचे दृश्य',
          hi: 'अलीबाग तट का मनोहारी सूर्यास्त दृश्य',
          en: 'Alibaug shoreline looking out toward the historic Maratha naval fort',
        },
      },
    ],
    tagline: {
      mr: 'छत्रपती शिवाजी महाराजांनी उभारलेला आणि ओहोटीच्या वेळी अलिबाग किनाऱ्यावरून पायी पोहोचता येणारा जलदुर्ग',
      hi: 'छत्रपति शिवाजी महाराज द्वारा सुदृढ़ किया गया ऐतिहासिक जलदुर्ग, जहाँ निम्न ज्वार में पैदल पहुँचा जा सकता है',
      en: 'Chhatrapati Shivaji Maharaj’s final coastal fort—walkable across the seabed from Alibaug Beach at low tide',
    },
    introduction: {
      mr: 'अलिबाग समुद्रकिनाऱ्यापासून सुमारे १.५ किमी आत अरबी समुद्रात वसलेला किल्ले कुलाबा हा रायगडमधील एक महत्त्वाचा व सहज पोहोचता येणारा जलदुर्ग आहे. ओहोटीच्या वेळी अलिबाग किनाऱ्यावरून पायी किंवा घोडागाडीने थेट किल्ल्याच्या महादरवाजापर्यंत जाता येते, तर भरतीच्या वेळी बोटीचा वापर करावा लागतो.',
      hi: 'अलीबाग तट से लगभग १.५ किमी समुद्र के भीतर स्थित कोलाबा किला कोंकण के सबसे सुगम जलदुर्गों में से एक है। निम्न ज्वार (लो टाइड) के समय समुद्र तट से पैदल या घोड़ागाड़ी से सीधे किले तक पहुँचा जा सकता है।',
      en: 'Located 1.5 km off Alibaug Beach, Kolaba Fort offers one of the Konkan coast’s most unique heritage walks: during low tide, visitors walk straight across the sandy seabed to the basalt gates, while boats operate at high tide.',
    },
    locationNote: {
      mr: 'अलिबाग बीचसमोर, ता. अलिबाग, जि. रायगड (मुंबईपासून ~९५ किमी; पुण्यापासून ~१४० किमी).',
      hi: 'अलीबाग बीच के सामने, जिला रायगढ़ (मुंबई से ~९५ किमी; पुणे से ~१४० किमी)।',
      en: '1.5 km off Alibaug Beach, Raigad district (~95 km from Mumbai; ~140 km from Pune).',
    },
    historyAndSignificance: {
      mr: '१६८० मध्ये छत्रपती शिवाजी महाराजांनी अलिबागजवळील या बेटाची आरमारी केंद्र म्हणून निवड करून बांधकाम सुरू केले आणि पुढे छत्रपती संभाजी महाराजांनी ते पूर्ण केले. सरखेल कान्होजी आंग्रे यांच्या नेतृत्वाखाली कुलाबा किल्ला ब्रिटिश व पोर्तुगीज आरमाराविरोधात मराठ्यांचा प्रमुख तळ बनला. किल्ल्यातील गोड्या पाण्याचे तलाव व सिद्धीविनायक मंदिर आजही सुस्थितीत आहेत.',
      hi: '१६८० में छत्रपति शिवाजी महाराज द्वारा प्रारंभ और संभाजी महाराज द्वारा पूर्ण यह किला सरखेल कान्होजी आंग्रे के नेतृत्व में मराठा नौसेना का प्रमुख कमान केंद्र था।',
      en: 'Chosen by Chhatrapati Shivaji Maharaj in 1680 as one of his final strategic fortifications and completed by Chhatrapati Sambhaji Maharaj, Kolaba became the command seat of Maratha Admiral Sarkhel Kanhoji Angre.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'गणेश पंचायतन (सिद्धिविनायक मंदिर): १७५९ मध्ये राघोजी आंग्रे यांनी बांधलेले शांत मंदिर व गोड्या पाण्याचा तलाव.',
        hi: 'सिद्धीविनायक मंदिर (गणेश पंचायतन) और किले के भीतर स्थित मीठे पानी का तालाब।',
        en: 'Siddhivinayak Temple & Sweet-Water Tank: 18th-century Ganesh Panchayatan built by Raghoji Angre inside the sea fort.',
      },
      {
        mr: 'सरजकोट, महादरवाजा आणि ऐतिहासिक तोफा: समुद्राच्या लाटांशी झुंजणारी सुमारे २५ फूट उंच दगडी तटबंदी.',
        hi: 'महादरवाजा, प्राचीन तोपें और २५ फीट ऊँची सुदृढ़ तटबंदी।',
        en: 'Maha Darwaza, Bastions & Historic Cannons: 25-ft basalt walls inlaid with traditional animal carvings.',
      },
    ],
    howToReach: {
      road: {
        mr: 'मुंबईहून पेण-वडखळ मार्गे अलिबाग बीच (~९५ किमी) किंवा मांडवा रो-रो फेरीने मांडव्याहून रिक्षा/कॅब (~१८ किमी). पुण्याहून खोपोली-पेण मार्गे (~१४० किमी).',
        hi: 'मुंबई से पेण मार्ग (~९५ किमी) या मांडवा फेरी से अलीबाग बीच पहुँचें; पुणे से ~१४० किमी।',
        en: 'Reach Alibaug Beach by road from Mumbai (~95 km), Pune (~140 km), or via Mandwa Ro-Pax Ferry (18 km north of Alibaug).',
      },
      rail: {
        mr: 'पेण रेल्वे स्थानक (~३० किमी) सर्वात जवळचे आहे.',
        hi: 'पेण रेलवे स्टेशन (~३० किमी) सबसे निकटतम रेलवे स्टेशन है।',
        en: 'Pen Railway Station (~30 km) is the closest railhead.',
      },
      air: {
        mr: 'मुंबई विमानतळ (~१०० किमी).',
        hi: 'मुंबई हवाई अड्डा (~१०० किमी)।',
        en: 'Mumbai Airport (~100 km).',
      },
    },
    distances: [
      {
        from: { mr: 'मांडवा जेट्टी', hi: 'मांडवा जेट्टी', en: 'Mandwa Jetty' },
        distanceKm: '18 km',
        routeSummary: {
          mr: 'मांडवा-किहीम-अलिबाग बीच मार्गे',
          hi: 'मांडवा-अलीबाग सीधा मार्ग',
          en: 'Direct coastal road from Mandwa Ferry terminal',
        },
      },
      {
        from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
        distanceKm: '140 km',
        routeSummary: {
          mr: 'खोपोली-पेण-अलिबाग मार्गे',
          hi: 'खोपोली-पेण-अलीबाग मार्ग',
          en: 'Via Khopoli & Pen',
        },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मे. जाण्यापूर्वी अलिबागच्या भरती-ओहोटीच्या (Tide) वेळा नक्की तपासून जावे.',
      hi: 'अक्टूबर से मई। किले में जाने से पहले अलीबाग के ज्वार-भाटा (टाइड) का समय अवश्य जाँच लें।',
      en: 'October to May. Check Alibaug tide timings before visiting so you can walk across safely at low tide.',
    },
    timingsAndFeesNote: {
      mr: 'साधारणतः सकाळी १०:०० ते संध्याकाळी ५:०० दरम्यान (भरती-ओहोटीनुसार) प्रवेश दिला जातो. ASI प्रवेश शुल्क व बोट/घोडागाडी दर स्थानिक काऊंटरवर तपासावेत.',
      hi: 'प्रवेश समय ज्वार के अनुसार सामान्यतः सुबह १०:०० से शाम ५:०० बजे तक रहता है।',
      en: 'Access follows tidal windows (roughly 10:00 AM–5:00 PM). Check ASI entry and horse-cart/boat charges on-site.',
    },
    visitorInfo: {
      mr: 'भरती सुरू होण्यापूर्वीच किल्ल्यातून परत किनाऱ्यावर येणे अत्यंत आवश्यक आहे; पाण्यात सहज चालता येतील अशी पादत्राणे वापरावीत.',
      hi: 'उच्च ज्वार शुरू होने से पहले किले से तट पर लौट आएँ और आरामदायक फुटवियर पहनें।',
      en: 'Return to Alibaug Beach well before high tide rises; wear water-friendly sandals for the seabed walk.',
    },
    visitorTips: [
      {
        mr: 'ओहोटीच्या वेळी पायी जाताना समुद्री खडक निसरडे असू शकतात, त्यामुळे सावधगिरीने चालावे.',
        hi: 'निम्न ज्वार के समय गीली चट्टानों पर सावधानी से चलें।',
        en: 'Watch your step on wet barnacle-covered rocks when crossing at low tide.',
      },
    ],
    nearbySlugs: ['alibaug-kashid-beach-konkan', 'murud-janjira-fort-konkan'],
    relatedBlogSlugs: ['konkan-maratha-sea-forts-janjira-vijaydurg-sindhudurg'],
  },

  // =========================================================================
  // KONKAN FAMOUS MANDIRS
  // =========================================================================
  {
    slug: 'ganpatipule-mandir-beach-konkan',
    layoutType: 'temple',
    name: {
      mr: 'श्री क्षेत्र गणपतीपुळे मंदिर आणि बीच (रत्नागिरी)',
      hi: 'श्री क्षेत्र गणपतीपुले मंदिर और बीच (रत्नागिरी)',
      en: 'Shri Kshetra Ganpatipule Mandir & Beach, Konkan',
    },
    district: { mr: 'रत्नागिरी', hi: 'रत्नागिरी', en: 'Ratnagiri' },
    region: 'konkan',
    categories: ['temples-heritage', 'konkan-beaches', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: true,
    coordinates: {
      lat: '17.1447° N',
      lng: '73.2667° E',
      mapQuery: 'Ganpatipule+Temple,Ratnagiri,Maharashtra',
    },
    coverImage: IMAGES.konkanCoastalMandir,
    galleryImages: [
      {
        src: IMAGES.konkanCoastalMandir,
        caption: {
          mr: 'अरबी समुद्राच्या किनाऱ्यावर वसलेले ४०० वर्षे प्राचीन स्वयंभू गणपतीपुळे मंदिर',
          hi: 'अरब सागर के तट पर स्थित ४०० वर्ष प्राचीन स्वयंभू गणपतीपुले मंदिर',
          en: 'The revered 400-year-old coastal Ganpatipule Mandir facing the Arabian Sea',
        },
      },
      {
        src: IMAGES.konkanGoldenBeach,
        caption: {
          mr: 'मंदिरासमोरचा विस्तीर्ण स्वच्छ गणपतीपुळे व आरे-वारे समुद्रकिनारा',
          hi: 'मंदिर के सामने फैला स्वच्छ गणपतीपुले और आरे-वारे समुद्र तट',
          en: 'Clean sweeping sands of Ganpatipule and nearby Aare Ware twin beaches',
        },
      },
    ],
    tagline: {
      mr: 'अरबी समुद्राकडे तोंड करून वसलेला ४०० वर्षे प्राचीन पश्चिमद्वार स्वयंभू महागणपती आणि स्वच्छ निळा किनारा',
      hi: 'अरब सागर की ओर पश्चिममुखी ४०० वर्ष प्राचीन स्वयंभू गणेश मंदिर और स्वच्छ समुद्र तट',
      en: 'Maharashtra’s beloved 400-year-old west-facing Swayambhu Ganesha shrine right on the golden Konkan shoreline',
    },
    introduction: {
      mr: 'रत्नागिरी जिल्ह्यातील गणपतीपुळे हे कोकणातील सर्वाधिक श्रद्धेचे तीर्थक्षेत्र व पर्यटन स्थळ आहे. येथील स्वयंभू गणेशमूर्ती पश्चिमाभिमुख असून ती थेट अरबी समुद्राकडे पाहणारी ‘पश्चिमद्वार देवता’ म्हणून ओळखली जाते. एका बाजूला हिरव्यागार डोंगराची प्रदक्षिणा वाट आणि समोरच निळाशार समुद्रकिनारा यामुळे येथील वातावरण अत्यंत प्रसन्न व भक्तिमय असते.',
      hi: 'रत्नागिरी जिले का गणपतीपुले कोंकण का सबसे प्रमुख तीर्थ और तटीय पर्यटन स्थल है। यहाँ की ४०० वर्ष प्राचीन स्वयंभू गणेश प्रतिमा पश्चिममुखी होकर सीधे अरब सागर की ओर विराजमान है। मंदिर के ठीक सामने स्वच्छ तट और पीछे हरित पहाड़ी का प्रदक्षिणा मार्ग इसे अद्वितीय बनाता है।',
      en: 'Set directly beside the Arabian Sea in Ratnagiri district, Shri Kshetra Ganpatipule is one of Maharashtra’s most cherished pilgrimage and coastal towns. Uniquely, its 400-year-old Swayambhu (self-manifested) Lord Ganesha idol faces west—revered as the “Paschim Dwar Devata” (Sentinel of the Western Sea).',
    },
    locationNote: {
      mr: 'गणपतीपुळे, जि. रत्नागिरी (रत्नागिरी शहरापासून ~२५ किमी; पुण्यापासून ~३३० किमी; मुंबईपासून ~३४० किमी).',
      hi: 'गणपतीपुले, जिला रत्नागिरी (रत्नागिरी से ~२५ किमी; पुणे से ~३३० किमी; मुंबई से ~३४० किमी)।',
      en: 'Ganpatipule, Ratnagiri district (~25 km north of Ratnagiri town via scenic Aare-Ware coastal road).',
    },
    historyAndSignificance: {
      mr: 'सुमारे ४०० वर्षांपूर्वी स्थानिक केवडा वनात वाळूच्या टेकडीत ही स्वयंभू गणेशमूर्ती प्रगट झाली अशी श्रद्धा आहे. संपूर्ण डोंगरच गणपतीचे रूप मानले जाते, त्यामुळे भाविक सुमारे १ किमी लांबीची डोंगर प्रदक्षिणा घालतात. मंदिरातील भव्य सभामंडप व संस्थानचा स्वच्छ परिसर कोकणातील आदर्श तीर्थव्यवस्थापनाचे उदाहरण आहे.',
      hi: 'मान्यता के अनुसार लगभग ४०० वर्ष पूर्व यह स्वयंभू मूर्ति रेत के टीले से प्रकट हुई थी। भक्त पूरी पहाड़ी को गणेश स्वरूप मानकर लगभग १ किमी का पारंपरिक प्रदक्षिणा पथ पैदल पूरा करते हैं।',
      en: 'Tradition holds that the self-manifested idol emerged from white coastal sand roughly 400 years ago. Devotees regard the entire lush hill behind the sanctum as sacred and walk the shaded 1 km paved pradakshina trail around it.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'स्वयंभू गणपती मंदिर व डोंगर प्रदक्षिणा मार्ग: सकाळी व संध्याकाळच्या आरतीचा भक्तिमय अनुभव आणि प्रसादाची खिचडी.',
        hi: 'स्वयंभू गणेश मंदिर, प्रदक्षिणा मार्ग और पारंपरिक खिचड़ी महाप्रसाद।',
        en: 'Swayambhu Sanctum & 1 km Hill Pradakshina: Shaded coastal-hill circumambulation path behind the temple.',
      },
      {
        mr: 'प्राचीन कोकण संग्रहालय: कोकणची पारंपरिक जीवनशैली, घरे व संस्कृती दर्शवणारे खुल्या मैदानातील संग्रहालय.',
        hi: 'प्राचीन कोंकण संग्रहालय: पारंपरिक कोंकणी ग्रामीण संस्कृति की सजीव झांकी।',
        en: 'Prachin Konkan Museum: Open-air heritage museum depicting centuries of Konkani rural life and architecture.',
      },
      {
        mr: 'आरे-वारे बीच व जयगड किल्ला: गणपतीपुळेहून अवघ्या १०–२० किमी अंतरावरील नयनरम्य किनारे व दीपगृह.',
        hi: 'आरे-वारे जुड़वाँ तट और जयगढ़ किला: गणपतीपुले के पास के रमणीय स्थल।',
        en: 'Aare-Ware Twin Beaches & Jaigad Fort: Dramatic cliffside coastal drive south toward Ratnagiri and north to Jaigad Lighthouse.',
      },
    ],
    howToReach: {
      road: {
        mr: 'पुण्याहून सातारा-उंब्रज-कुंभार्ली घाट-चिपळूण-निवळी मार्गे (~३३० किमी). मुंबईहून मुंबई-गोवा महामार्ग (NH 66) निवळी फाट्यावरून (~३४० किमी). रत्नागिरीहून आरे-वारे किनारी रस्त्याने केवळ २५ किमी.',
        hi: 'पुणे से चिपलून-निवली मार्ग (~३३० किमी), मुंबई से एनएच 66 निवली फाटा (~३४० किमी) और रत्नागिरी से आरे-वारे तटीय मार्ग (~२५ किमी)।',
        en: 'Via NH 66 turning west at Nivali Phata (~340 km from Mumbai, ~330 km from Pune), or the scenic 25 km Aare-Ware coastal road from Ratnagiri.',
      },
      rail: {
        mr: 'कोकण रेल्वेवरील रत्नागिरी रेल्वे स्थानक (~३२ किमी) हे प्रमुख व सोयीचे रेल्वे स्थानक आहे.',
        hi: 'कोंकण रेलवे पर रत्नागिरी रेलवे स्टेशन (~३२ किमी) निकटतम प्रमुख स्टेशन है।',
        en: 'Ratnagiri Railway Station (~32 km) on the Konkan Railway with regular MSRTC buses and cabs.',
      },
      air: {
        mr: 'कोल्हापूर विमानतळ (~१५५ किमी), सिंधुदुर्ग चिपी विमानतळ (~१४५ किमी) किंवा गोवा मोपा (~२०० किमी).',
        hi: 'कोल्हापुर (~१५५ किमी) और सिंधुदुर्ग चिपी (~१४५ किमी) निकटतम हवाई अड्डे हैं।',
        en: 'Sindhudurg Chipi Airport (~145 km) and Kolhapur Airport (~155 km).',
      },
    },
    distances: [
      {
        from: { mr: 'रत्नागिरी रेल्वे स्थानक', hi: 'रत्नागिरी रेलवे स्टेशन', en: 'Ratnagiri Railway Station' },
        distanceKm: '32 km',
        routeSummary: {
          mr: 'आरे-वारे किंवा निवळी-चाफे मार्गे',
          hi: 'आरे-वारे तटीय मार्ग',
          en: 'Via scenic Aare-Ware coastal highway',
        },
      },
      {
        from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
        distanceKm: '330 km',
        routeSummary: {
          mr: 'कराड/उंब्रज-कुंभार्ली घाट-निवळी मार्गे',
          hi: 'चिपलून-निवली फाटा मार्ग',
          en: 'Via Kumbharli Ghat, Chiplun & Nivali',
        },
      },
      {
        from: { mr: 'मुंबई', hi: 'मुंबई', en: 'Mumbai' },
        distanceKm: '340 km',
        routeSummary: {
          mr: 'मुंबई-गोवा महामार्ग (NH 66) निवळीमार्गे',
          hi: 'एनएच 66 निवली मार्ग',
          en: 'NH 66 via Chiplun & Nivali Phata',
        },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मार्च. गणेशोत्सव, माघी गणेश जयंती आणि संकष्टी चतुर्थीला येथे मोठी गर्दी असते.',
      hi: 'अक्टूबर से मार्च सर्वोत्तम समय है। गणेशोत्सव और संकष्टी चतुर्थी पर विशेष उत्सव होता है।',
      en: 'October to March brings comfortable beach breezes; expect festive crowds on Sankashti Chaturthi and Maghi Ganesh Jayanti.',
    },
    timingsAndFeesNote: {
      mr: 'मंदिर दर्शन दररोज पहाटे ५:०० ते रात्री ९:०० वाजेपर्यंत खुले असते. आरती: पहाटे ५:००, दुपारी १२:०० व संध्याकाळी ७:००. दुपारी १२:३० ते २:०० खिचडी महाप्रसाद दिला जातो.',
      hi: 'दर्शन समय: प्रतिदिन सुबह ५:०० से रात ९:०० बजे तक। आरती: सुबह ५:००, दोपहर १२:०० व शाम ७:०० बजे; खिचड़ी प्रसाद दोपहर १२:३० से २:०० बजे तक।',
      en: 'Daily Darshan: 5:00 AM – 9:00 PM. Aarti timings: 5:00 AM, 12:00 PM & 7:00 PM. Khichdi Prasad is served 12:30 PM – 2:00 PM.',
    },
    visitorInfo: {
      mr: 'गणपतीपुळे किनाऱ्यावर काही ठिकाणी खोल खड्डे व करंट असल्याने जास्त खोल पाण्यात उतरू नये; सुरक्षित भागातच समुद्रस्नान करावे.',
      hi: 'गणपतीपुले तट पर गहरे पानी और धारा से सावधान रहें; केवल सुरक्षित चिन्हित क्षेत्र में ही जाएँ।',
      en: 'Caution: parts of Ganpatipule Beach have sudden drop-offs—stay in shallow water and heed local lifeguards.',
    },
    visitorTips: [
      {
        mr: 'पहाटे ६:००–७:३० दरम्यान दर्शन व डोंगर प्रदक्षिणा पूर्ण केल्यास शांतता व सौम्य सूर्यप्रकाश मिळतो.',
        hi: 'सुबह ६:०० से ७:३० के बीच दर्शन व प्रदक्षिणा करने पर शांत वातावरण मिलता है।',
        en: 'Complete darshan and the 1 km hill pradakshina early morning before midday warmth.',
      },
      {
        mr: 'रत्नागिरी ते गणपतीपुळे प्रवास नेहमी ‘आरे-वारे’ किनारी रस्त्याने करावा—कोकणातील सर्वात सुंदर ड्राईव्हपैकी एक!',
        hi: 'रत्नागिरी से गणपतीपुले के बीच आरे-वारे तटीय सड़क यात्रा को अविस्मरणीय बनाती है।',
        en: 'Always take the Aare-Ware coastal road between Ratnagiri and Ganpatipule—one of Maharashtra’s most scenic drives.',
      },
    ],
    nearbySlugs: ['marleshwar-mandir-ratnagiri-konkan', 'dapoli-murud-beach-konkan', 'vijaydurg-fort-konkan'],
    relatedBlogSlugs: ['konkan-sacred-coastal-mandirs-ganpatipule-harihareshwar-kunkeshwar', 'konkan-coastal-road-trip-beaches-guide'],
  },
  {
    slug: 'harihareshwar-mandir-konkan',
    layoutType: 'temple',
    name: {
      mr: 'श्री क्षेत्र हरिहरेश्वर मंदिर (दक्षिण काशी, रायगड)',
      hi: 'श्री क्षेत्र हरिहरेश्वर मंदिर (दक्षिण काशी, रायगढ़)',
      en: 'Harihareshwar Mandir (Dakshin Kashi), Konkan',
    },
    district: { mr: 'रायगड', hi: 'रायगढ़', en: 'Raigad' },
    region: 'konkan',
    categories: ['temples-heritage', 'konkan-beaches', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: false,
    coordinates: {
      lat: '17.9912° N',
      lng: '73.0168° E',
      mapQuery: 'Harihareshwar+Temple,Raigad,Maharashtra',
    },
    coverImage: IMAGES.konkanCoastalMandir,
    galleryImages: [
      {
        src: IMAGES.konkanCoastalMandir,
        caption: {
          mr: 'ब्रह्मा, विष्णू, महेश व पार्वतीचे स्थान असलेले प्राचीन हरिहरेश्वर मंदिर',
          hi: 'दक्षिण काशी के नाम से प्रसिद्ध प्राचीन हरिहरेश्वर मंदिर परिसर',
          en: 'Traditional Konkan temple architecture at Harihareshwar overlooking the sea',
        },
      },
      {
        src: IMAGES.konkanCoast,
        caption: {
          mr: 'हरिहरेश्वरची समुद्रकिनाऱ्यालगतची प्रसिद्ध खडकाळ प्रदक्षिणा वाट',
          hi: 'हरिहरेश्वर का प्रसिद्ध समुद्री चट्टानी प्रदक्षिणा पथ',
          en: 'Dramatic wave-sculpted coastal rock formations along the Harihareshwar pradakshina',
        },
      },
    ],
    tagline: {
      mr: '‘दक्षिण काशी’ व ‘देवघर’ म्हणून प्रसिद्ध—हरिहरेश्वर, काळभैरव मंदिर आणि समुद्राच्या लाटांलगतची खडकाळ प्रदक्षिणा वाट',
      hi: '‘दक्षिण काशी’ व ‘देवघर’—प्राचीन हरिहरेश्वर, कालभैरव मंदिर और समुद्र तट का अनूठा चट्टानी प्रदक्षिणा मार्ग',
      en: 'Revered as “Dakshin Kashi” and ancestral shrine of the Peshwas, famous for its wave-carved coastal rock pradakshina',
    },
    introduction: {
      mr: 'रायगड जिल्ह्याच्या दक्षिणेस सावित्री नदी व अरबी समुद्राच्या संगमावर वसलेले हरिहरेश्वर हे ‘दक्षिण काशी’ आणि ‘देवघर’ म्हणून ओळखले जाते. चार टेकड्यांच्या कुशीत वसलेल्या या परिसरात प्राचीन काळभैरव व हरिहरेश्वर मंदिरे आहेत. मुख्य मंदिरात एकाच शाळुंकेत ब्रह्मा, विष्णू, महेश व पार्वतीचे स्थान मानले जाते.',
      hi: 'रायगढ़ जिले के दक्षिणी छोर पर सावित्री नदी व अरब सागर के संगम पर बसा हरिहरेश्वर ‘दक्षिण काशी’ और ‘देवघर’ कहलाता है। यहाँ प्राचीन कालभैरव व हरिहरेश्वर मंदिर स्थित हैं और समुद्र की लहरों के किनारे बना प्रदक्षिणा पथ यात्रियों को मंत्रमुग्ध कर देता है।',
      en: 'Cradled by four coastal hills where the Savitri River meets the Arabian Sea in southern Raigad, Harihareshwar is celebrated as “Dakshin Kashi” and “Dev-Ghar” (Abode of the Gods). Known for its deep association with the Peshwa dynasty of nearby Shrivardhan, it blends ancient Shaiva-Vaishnava devotion with dramatic coastal geology.',
    },
    locationNote: {
      mr: 'हरिहरेश्वर, ता. श्रीवर्धन, जि. रायगड (श्रीवर्धनपासून ~१९ किमी; पुण्यापासून ~१७५ किमी; मुंबईपासून ~२०० किमी).',
      hi: 'हरिहरेश्वर, श्रीवर्धन, जिला रायगढ़ (श्रीवर्धन से ~१९ किमी; पुणे से ~१७५ किमी; मुंबई से ~२०० किमी)।',
      en: 'Harihareshwar, Shrivardhan taluka, Raigad (~19 km south of Shrivardhan; ~175 km from Pune; ~200 km from Mumbai).',
    },
    historyAndSignificance: {
      mr: 'श्रीवर्धन हे पेशव्यांचे मूळ गाव असून पहिल्या बाजीराव पेशव्यांनी १७२३ च्या सुमारास हरिहरेश्वर मंदिराचा जीर्णोद्धार केला. परंपरेनुसार प्रथम काळभैरव दर्शन करून नंतर हरिहरेश्वर दर्शन व पुढे समुद्राकाठची प्रदक्षिणा पूर्ण करण्याची प्रथा आहे.',
      hi: 'पेशवाओं की पैतृक भूमि श्रीवर्धन से जुड़ा यह मंदिर १७२३ में पेशवा बाजीराव प्रथम द्वारा जीर्णोद्धारित किया गया। परंपरा के अनुसार पहले कालभैरव, फिर हरिहरेश्वर दर्शन और अंत में समुद्री प्रदक्षिणा की जाती है।',
      en: 'Restored around 1723 by Peshwa Bajirao I, Harihareshwar served as the tutelary shrine of the Peshwa family. Pilgrims traditionally offer prayers first at the Kalbhairav temple, then inside Harihareshwar, before walking the coastal pradakshina path.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'हरिहरेश्वर व काळभैरव मंदिर: पारंपरिक कोकणी कौलारू सभामंडप, दगडी दीपमाळ आणि शांत गर्भगृह.',
        hi: 'हरिहरेश्वर व कालभैरव मंदिर: पारंपरिक कोंकणी वास्तुकला और पाषाण दीपस्तंभ।',
        en: 'Harihareshwar & Kalbhairav Shrines: Traditional sloping Konkan roofs, stone deepstambha, and peaceful courtyards.',
      },
      {
        mr: 'समुद्री खडकाळ प्रदक्षिणा मार्ग: ओहोटीच्या वेळी खडकांवरून चालत विष्णूपद व गायत्री तीर्थाचे अद्वितीय दृश्य.',
        hi: 'समुद्री चट्टानी प्रदक्षिणा मार्ग: निम्न ज्वार में लहरों द्वारा तराशी गई चट्टानों का अद्भुत अनुभव।',
        en: 'Coastal Rock Pradakshina Path: Walkable at low tide around wave-carved basalt cliffs and natural sea caves.',
      },
      {
        mr: 'बागमांडला जेट्टी व बाणकोट किल्ला: सावित्री खाडी ओलांडून रत्नागिरी (वेळास-दापोली) कडे जाणारी फेरी.',
        hi: 'बागमांडला जेट्टी और बाणकोट किला: सावित्री खाड़ी पार कर दापोली-वेलास जाने का फेरी मार्ग।',
        en: 'Bagmandala Ferry & Bankot Fort: Scenic Savitri creek ferry connecting south toward Velas and Dapoli.',
      },
    ],
    howToReach: {
      road: {
        mr: 'पुण्याहून ताम्हिणी घाट-माणगाव-गोरेगाव-म्हसळा-श्रीवर्धन मार्गे (~१७५ किमी). मुंबईहून NH 66 ने माणगावमार्गे (~२०० किमी).',
        hi: 'पुणे से ताम्हिणी घाट-माणगांव-श्रीवर्धन मार्ग (~१७५ किमी); मुंबई से एनएच 66 माणगांव होकर (~२०० किमी)।',
        en: 'From Pune via Tamhini Ghat–Mangaon–Shrivardhan (~175 km); from Mumbai via NH 66 turning west at Mangaon (~200 km).',
      },
      rail: {
        mr: 'कोकण रेल्वेवरील माणगाव रेल्वे स्थानक (~६५ किमी) सर्वात जवळचे आहे.',
        hi: 'कोंकण रेलवे पर माणगांव रेलवे स्टेशन (~६५ किमी) निकटतम स्टेशन है।',
        en: 'Mangaon Railway Station (~65 km) on the Konkan Railway.',
      },
      air: {
        mr: 'पुणे विमानतळ (~१८० किमी) आणि मुंबई विमानतळ (~२०५ किमी).',
        hi: 'पुणे (~१८० किमी) और मुंबई (~२०५ किमी) निकटतम हवाई अड्डे हैं।',
        en: 'Pune Airport (~180 km) and Mumbai Airport (~205 km).',
      },
    },
    distances: [
      {
        from: { mr: 'दिवेआगर बीच', hi: 'दिवेआगर बीच', en: 'Diveagar Beach' },
        distanceKm: '35 km',
        routeSummary: {
          mr: 'दिवेआगर-श्रीवर्धन-हरिहरेश्वर किनारी मार्गे',
          hi: 'श्रीवर्धन तटीय मार्ग से',
          en: 'Coastal highway via Shrivardhan',
        },
      },
      {
        from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
        distanceKm: '175 km',
        routeSummary: {
          mr: 'ताम्हिणी घाट-माणगाव-श्रीवर्धन मार्गे',
          hi: 'ताम्हिणी घाट-माणगांव मार्ग',
          en: 'Via Tamhini Ghat, Mangaon & Shrivardhan',
        },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मार्च. समुद्राकाठची प्रदक्षिणा केवळ ओहोटीच्या (Low Tide) वेळी व शांत समुद्र असतानाच करावी.',
      hi: 'अक्टूबर से मार्च। समुद्री प्रदक्षिणा केवल निम्न ज्वार (लो टाइड) में ही सुरक्षित होती है।',
      en: 'October to March. Attempt the rocky coastal pradakshina strictly during low tide in fair weather.',
    },
    timingsAndFeesNote: {
      mr: 'मंदिर दररोज साधारणतः पहाटे ५:०० ते रात्री ९:०० वाजेपर्यंत खुले असते; महाशिवरात्री व काळभैरव जयंतीला विशेष उत्सव असतो.',
      hi: 'मंदिर प्रतिदिन सुबह ५:०० से रात ९:०० बजे तक खुला रहता है।',
      en: 'Temple hours are generally 5:00 AM to 9:00 PM daily (no entry fee).',
    },
    visitorInfo: {
      mr: 'भरतीच्या वेळी समुद्री प्रदक्षिणा मार्गावर लाटा जोरात येतात, त्यामुळे भरती सुरू असल्यास खालील खडकांवर जाऊ नये.',
      hi: 'उच्च ज्वार के समय चट्टानी प्रदक्षिणा पथ बंद रहता है; स्थानीय सुरक्षा चेतावनी का पालन करें।',
      en: 'Never enter the lower rocky pradakshina during high tide or monsoon swells—observe local temple safety signage.',
    },
    visitorTips: [
      {
        mr: 'सकाळी ओहोटीची वेळ पाहून प्रदक्षिणा केल्यास समुद्राच्या लाटांनी कोरलेले सुंदर खडक जवळून पाहता येतात.',
        hi: 'निम्न ज्वार के समय प्रदक्षिणा करने से चट्टानों की अद्भुत प्राकृतिक आकृतियाँ दिखाई देती हैं।',
        en: 'Ask local priests or guesthouses for the day’s low-tide window before heading down to the coastal rock walk.',
      },
    ],
    nearbySlugs: ['diveagar-beach-konkan', 'dapoli-murud-beach-konkan', 'ganpatipule-mandir-beach-konkan'],
    relatedBlogSlugs: ['konkan-sacred-coastal-mandirs-ganpatipule-harihareshwar-kunkeshwar'],
  },
  {
    slug: 'kunkeshwar-mandir-devgad-konkan',
    layoutType: 'temple',
    name: {
      mr: 'श्री क्षेत्र कुणकेश्वर मंदिर, देवगड (सिंधुदुर्ग)',
      hi: 'श्री क्षेत्र कुणकेश्वर मंदिर, देवगढ़ (सिंधुदुर्ग)',
      en: 'Kunkeshwar Mandir, Devgad (Konkan)',
    },
    district: { mr: 'सिंधुदुर्ग', hi: 'सिंधुदुर्ग', en: 'Sindhudurg' },
    region: 'konkan',
    categories: ['temples-heritage', 'konkan-beaches', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: false,
    coordinates: {
      lat: '16.3340° N',
      lng: '73.3910° E',
      mapQuery: 'Kunkeshwar+Temple,Devgad,Sindhudurg,Maharashtra',
    },
    coverImage: IMAGES.konkanCoastalMandir,
    galleryImages: [
      {
        src: IMAGES.konkanCoastalMandir,
        caption: {
          mr: 'अरबी समुद्राच्या कड्यावर वसलेले ‘दक्षिण कोकणची काशी’ श्री कुणकेश्वर शिवमंदिर',
          hi: 'अरब सागर के तट पर स्थित ‘दक्षिण कोंकण की काशी’ श्री कुणकेश्वर मंदिर',
          en: 'Ancient seaside Shiva temple of Kunkeshwar overlooking the turquoise Devgad bay',
        },
      },
      {
        src: IMAGES.konkanGoldenBeach,
        caption: {
          mr: 'कुणकेश्वर मंदिराच्या पायथ्याशी पसरलेला स्वच्छ पांढऱ्या वाळूचा किनारा',
          hi: 'कुणकेश्वर मंदिर के नीचे फैला शांत सफेद रेत का समुद्र तट',
          en: 'Pristine white-sand Kunkeshwar Beach stretching right beneath the temple headland',
        },
      },
    ],
    tagline: {
      mr: '‘दक्षिण कोकणची काशी’—११व्या शतकातील समुद्राकाठचे प्राचीन शिवमंदिर आणि निळाशार कुणकेश्वर किनारा',
      hi: '‘दक्षिण कोंकण की काशी’—११वीं शताब्दी का प्राचीन तटीय शिव मंदिर और निर्मल कुणकेश्वर तट',
      en: 'The “Kashi of South Konkan”—an 11th-century cliffside Shiva shrine overlooking one of Sindhudurg’s cleanest beaches',
    },
    introduction: {
      mr: 'सिंधुदुर्ग जिल्ह्यातील देवगडपासून सुमारे १४ किमी दक्षिणेस अरबी समुद्राच्या उंच कड्यावर श्री कुणकेश्वर हे प्राचीन शिवमंदिर वसले आहे. ‘दक्षिण कोकणची काशी’ म्हणून प्रसिद्ध असलेल्या या मंदिराच्या पायथ्याशी अत्यंत स्वच्छ, शांत आणि लांबलचक कुणकेश्वर समुद्रकिनारा पसरलेला आहे.',
      hi: 'सिंधुदुर्ग जिले के देवगढ़ से लगभग १४ किमी दक्षिण में अरब सागर के तट पर ऊँची चट्टान पर स्थित श्री कुणकेश्वर शिव मंदिर ‘दक्षिण कोंकण की काशी’ के नाम से विख्यात है। मंदिर के ठीक नीचे शांत और अत्यंत स्वच्छ कुणकेश्वर बीच फैला हुआ है।',
      en: 'Perched dramatically on a rocky promontory overlooking the Arabian Sea 14 km south of Devgad, Kunkeshwar Mandir is revered across Maharashtra as the “Kashi of South Konkan”. Directly below its courtyard stretches a 5-km crescent of powdery white sand rarely crowded even on weekends.',
    },
    locationNote: {
      mr: 'कुणकेश्वर, ता. देवगड, जि. सिंधुदुर्ग (देवगडपासून ~१४ किमी; कणकवलीपासून ~४२ किमी; मालवणपासून ~४५ किमी).',
      hi: 'कुणकेश्वर, देवगढ़, जिला सिंधुदुर्ग (देवगढ़ से ~१४ किमी; कणकवली से ~४२ किमी)।',
      en: 'Kunkeshwar village, Devgad taluka, Sindhudurg (~14 km south of Devgad; ~42 km west of Kankavli).',
    },
    historyAndSignificance: {
      mr: 'अकराच्या शतकात यादव काळात या मंदिराची उभारणी झाली असून पुढे छत्रपती शिवाजी महाराजांनी या मंदिराचा जीर्णोद्धार केल्याची नोंद आहे. एका अरब व्यापाऱ्याने वादळातून वाचल्यानंतर मंदिराच्या शिखराच्या उभारणीत मदत केली अशी प्रसिद्ध स्थानिक आख्यायिका आहे. महाशिवरात्रीला येथे कोकणातील मोठी यात्रा भरते.',
      hi: '११वीं शताब्दी में निर्मित इस प्राचीन शिवालय का जीर्णोद्धार छत्रपति शिवाजी महाराज द्वारा किया गया था। महाशिवरात्रि पर यहाँ दक्षिण कोंकण का विशाल धार्मिक मेला आयोजित होता है।',
      en: 'Tracing its origins to the 11th century Yadava era and renovated by Chhatrapati Shivaji Maharaj, Kunkeshwar is steeped in maritime folklore and hosts one of Sindhudurg’s largest Mahashivaratri yatras.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'प्राचीन पाषाण शिवमंदिर व कोरीव सभामंडप: दक्षिणेकडील वास्तुकलेची झलक व भव्य नंदीमंडप.',
        hi: 'प्राचीन पाषाण शिवालय, नंदीमंडप और समुद्र की ओर खुलता शांत प्रांगण।',
        en: 'Seaside Basalt Shrine & Courtyard: Serene pillared hall opening out toward sweeping ocean vistas.',
      },
      {
        mr: 'कुणकेश्वर गुहा (पांडव लेणी): मंदिराजवळील डोंगरात कोरलेल्या प्राचीन दगडी मूर्ती.',
        hi: 'कुणकेश्वर पहाड़ी में स्थित प्राचीन शैलकृत गुफाएँ।',
        en: 'Kunkeshwar Rock-Cut Caves: Ancient carved shrine niches tucked into the hillside behind the temple.',
      },
      {
        mr: 'देवगड किल्ला व पवनचक्की उद्यान: जवळच असलेला देवगडचा ऐतिहासिक किनारा व सूर्यास्त पॉईंट.',
        hi: 'देवगढ़ किला और पवनचक्की उद्यान: १४ किमी उत्तर में स्थित रमणीय सूर्यास्त स्थल।',
        en: 'Devgad Fort & Windmill Point: Dramatic headland views 14 km north, famous for GI-tagged Devgad Alphonso mango orchards.',
      },
    ],
    howToReach: {
      road: {
        mr: 'कणकवलीहून नांदगाव-देवगड मार्गे (~४२ किमी) किंवा मालवणहून आचरा किनारी रस्त्याने (~४५ किमी).',
        hi: 'कणकवली से देवगढ़ मार्ग (~४२ किमी) या मालवण से आचरा तटीय मार्ग (~४५ किमी)।',
        en: 'Accessible from NH 66 via Kankavli–Nandgaon (~42 km) or via the scenic coastal road from Malvan (~45 km) and Vijaydurg (~32 km).',
      },
      rail: {
        mr: 'कोकण रेल्वेवरील कणकवली (~४२ किमी) किंवा नांदगाव रोड (~४२ किमी) ही जवळची रेल्वे स्थानके आहेत.',
        hi: 'कोंकण रेलवे पर कणकवली (~४२ किमी) व नांदगांव रोड (~४२ किमी) निकटतम स्टेशन हैं।',
        en: 'Kankavli (~42 km) and Nandgaon Road (~42 km) on the Konkan Railway.',
      },
      air: {
        mr: 'सिंधुदुर्ग (चिपी) विमानतळ (~५५ किमी) आणि गोवा मोपा विमानतळ (~११० किमी).',
        hi: 'सिंधुदुर्ग चिपी हवाई अड्डा (~५५ किमी) और गोवा मोपा (~११० किमी)।',
        en: 'Sindhudurg Chipi Airport (~55 km) and Manohar International Airport, Mopa (~110 km).',
      },
    },
    distances: [
      {
        from: { mr: 'विजयदुर्ग किल्ला', hi: 'विजयदुर्ग किला', en: 'Vijaydurg Fort' },
        distanceKm: '32 km',
        routeSummary: {
          mr: 'देवगड किनारी महामार्गे',
          hi: 'देवगढ़ तटीय मार्ग से',
          en: 'Coastal highway via Devgad',
        },
      },
      {
        from: { mr: 'मालवण / तारकर्ली', hi: 'मालवण / तारकर्ली', en: 'Malvan / Tarkarli' },
        distanceKm: '45 km',
        routeSummary: {
          mr: 'आचरा-मुणगे किनारी मार्गे',
          hi: 'आचरा तटीय मार्ग से',
          en: 'Scenic Achara coastal road',
        },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मार्च (आणि एप्रिल-मे मध्ये देवगड हापूस आंब्याचा हंगाम). महाशिवरात्रीस येथे मोठा उत्सव असतो.',
      hi: 'अक्टूबर से मार्च सर्वोत्तम समय है; अप्रैल-मई में देवगढ़ हापुस आम का मौसम रहता है।',
      en: 'October to March for pleasant beach weather; visit in February/March for the vibrant Mahashivaratri fair.',
    },
    timingsAndFeesNote: {
      mr: 'मंदिर दर्शन दररोज पहाटे ५:३० ते रात्री ९:०० वाजेपर्यंत खुले असते; प्रवेश शुल्क नाही.',
      hi: 'दर्शन समय: प्रतिदिन सुबह ५:३० से रात ९:०० बजे तक (निशुल्क प्रवेश)।',
      en: 'Daily Darshan: 5:30 AM – 9:00 PM (free entry).',
    },
    visitorInfo: {
      mr: 'कुणकेश्वर किनाऱ्यावर सकाळी कधीकधी शांत समुद्रात डॉल्फिन दिसतात; मंदिराच्या आवारात पारंपरिक शिस्त व स्वच्छता राखावी.',
      hi: 'सुबह शांत समुद्र में कभी-कभी डॉल्फिन दिखाई देते हैं; मंदिर परिसर में स्वच्छता बनाए रखें।',
      en: 'Enjoy sunrise from the temple cliff wall where dolphins are occasionally spotted offshore; maintain temple decorum.',
    },
    visitorTips: [
      {
        mr: 'विजयदुर्ग किल्ला, कुणकेश्वर मंदिर आणि मालवण-तारकर्ली हा दक्षिण कोकणातील परिपूर्ण किनारी मार्ग आहे.',
        hi: 'विजयदुर्ग, कुणकेश्वर और तारकर्ली को जोड़कर एक शानदार दक्षिण कोंकण यात्रा बनती है।',
        en: 'Link Vijaydurg Fort, Kunkeshwar Mandir, and Malvan–Tarkarli into one unforgettable coastal drive.',
      },
    ],
    nearbySlugs: ['vijaydurg-fort-konkan', 'tarkarli-sindhudurg-konkan', 'devbag-bhogwe-beach-konkan'],
    relatedBlogSlugs: ['konkan-sacred-coastal-mandirs-ganpatipule-harihareshwar-kunkeshwar'],
  },
  {
    slug: 'marleshwar-mandir-ratnagiri-konkan',
    layoutType: 'temple',
    name: {
      mr: 'श्री क्षेत्र मार्लेश्वर गुहा मंदिर व धारेश्वर धबधबा (रत्नागिरी)',
      hi: 'श्री क्षेत्र मार्लेश्वर गुफा मंदिर व धारेश्वर झरना (रत्नागिरी)',
      en: 'Marleshwar Cave Mandir & Dhareshwar Waterfall, Konkan',
    },
    district: { mr: 'रत्नागिरी', hi: 'रत्नागिरी', en: 'Ratnagiri' },
    region: 'konkan',
    categories: ['temples-heritage', 'waterfalls', 'sahyadri-nature'],
    nearNashik: false,
    weekendPick: true,
    featured: false,
    coordinates: {
      lat: '17.0772° N',
      lng: '73.7336° E',
      mapQuery: 'Marleshwar+Temple,Maral,Sangameshwar,Ratnagiri,Maharashtra',
    },
    coverImage: IMAGES.sahyadriWaterfall,
    galleryImages: [
      {
        src: IMAGES.sahyadriWaterfall,
        caption: {
          mr: 'मार्लेश्वर मंदिराजवळील सह्याद्री कड्यावरून कोसळणारा भव्य धारेश्वर धबधबा',
          hi: 'मार्लेश्वर मंदिर के पास सह्याद्रि चट्टानों से गिरता धारेश्वर झरना',
          en: 'Dhareshwar Waterfall tumbling down the sheer Sahyadri cliffs beside Marleshwar',
        },
      },
      {
        src: IMAGES.konkanCoastalMandir,
        caption: {
          mr: 'रत्नागिरी जिल्ह्यातील समृद्ध कोकणी मंदिर परंपरा',
          hi: 'रत्नागिरी की प्राचीन मंदिर परंपरा',
          en: 'Konkan’s enduring devotional heritage stretching from coast to Sahyadri caves',
        },
      },
    ],
    tagline: {
      mr: '‘कोकणचे त्र्यंबकेश्वर’—सह्याद्रीच्या उंच कड्यांतील नैसर्गिक गुहा शिवमंदिर आणि भव्य धारेश्वर धबधबा',
      hi: '‘कोंकण का त्र्यंबकेश्वर’—सह्याद्रि की पहाड़ियों में स्थित प्राकृतिक गुफा शिवालय और धारेश्वर जलप्रपात',
      en: 'The “Trimbakeshwar of Konkan”—an ancient natural rock-cave Shiva shrine beside the roaring Dhareshwar waterfall',
    },
    introduction: {
      mr: 'रत्नागिरी जिल्ह्यातील संगमेश्वर तालुक्यात मारळ गावाजवळ सह्याद्रीच्या अभेद्य डोंगररांगांमध्ये श्री क्षेत्र मार्लेश्वर हे जागृत गुहा शिवमंदिर वसलेले आहे. सुमारे ४००–५०० पायऱ्या चढून गेल्यावर नैसर्गिक काळ्या खडकातील गुहेत स्वयंभू शिवलिंगाचे दर्शन होते. मंदिराशेजारीच कोसळणारा धारेश्वर धबधबा व हिरवीगार दरी यामुळे या स्थळाला ‘कोकणचे त्र्यंबकेश्वर’ म्हटले जाते.',
      hi: 'रत्नागिरी जिले के संगमेश्वर तालुका में मारल गाँव के पास सह्याद्रि पर्वत की गोद में बसा मार्लेश्वर एक प्राचीन गुफा शिव मंदिर है। लगभग ४००–५०० सीढ़ियाँ चढ़कर प्राकृतिक गुफा में शिवलिंग के दर्शन होते हैं और पास ही भव्य धारेश्वर झरना बहता है।',
      en: 'Cradled deep inside a verdant Sahyadri amphitheatre near Maral village in Sangameshwar taluka, Marleshwar is a sacred natural cave temple dedicated to Lord Shiva. Reached by a scenic climb of roughly 400–500 stone steps alongside cascading Dhareshwar Waterfall, it is lovingly known as the “Trimbakeshwar of Konkan”.',
    },
    locationNote: {
      mr: 'मारळ, ता. संगमेश्वर (देवरूखजवळ), जि. रत्नागिरी (संगमेश्वरपासून ~१८ किमी; रत्नागिरीपासून ~५५ किमी).',
      hi: 'मारल, संगमेश्वर (देवरुख के पास), जिला रत्नागिरी (संगमेश्वर से ~१८ किमी; रत्नागिरी से ~५५ किमी)।',
      en: 'Maral village near Devrukh, Sangameshwar taluka, Ratnagiri (~18 km from Sangameshwar; ~55 km from Ratnagiri).',
    },
    historyAndSignificance: {
      mr: 'परंपरेनुसार या प्राचीन गुहा मंदिराची स्थापना भगवान परशुरामांच्या काळाशी जोडली जाते. मकर संक्रांतीला येथे मार्लेश्वर व गिरीजादेवी यांचा पारंपरिक विवाह सोहळा आणि मोठी यात्रा भरते. मंदिराच्या परिसरात निसर्गनिर्मित शांत वातावरण असून येथील स्थानिक परिसंस्थेचा आदर केला जातो.',
      hi: 'पारंपरिक मान्यताओं के अनुसार यह प्राचीन गुफा मंदिर भगवान परशुराम काल से जुड़ा है। प्रतिवर्ष मकर संक्रांति पर यहाँ प्रसिद्ध मार्लेश्वर यात्रा और विवाह उत्सव आयोजित होता है।',
      en: 'Associated in Konkan folklore with sage Parashurama, Marleshwar hosts a celebrated annual Makar Sankranti Yatra and is uniquely known for the peaceful coexistence of non-aggressive cobras around the natural rock cave.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'नैसर्गिक गुहा गर्भगृह: सह्याद्रीच्या उंच कड्याच्या पोटात कोरलेले स्वयंभू शिवलिंग व मल्लिकार्जुन स्थान.',
        hi: 'प्राकृतिक पाषाण गुफा गर्भगृह और शांत पर्वतीय वातावरण।',
        en: 'Natural Rock-Cave Sanctum: Ancient Shiva shrine sheltered beneath an overhanging basalt cliff.',
      },
      {
        mr: 'धारेश्वर धबधबा व सह्याद्री दरी: पावसाळ्यात व हिवाळ्याच्या सुरुवातीस कोसळणारा भव्य जलप्रपात.',
        hi: 'धारेश्वर जलप्रपात: मानसून और शीत ऋतु के प्रारंभ में मनोहारी दृश्य।',
        en: 'Dhareshwar Waterfall & Valley View: Towering cliff cascade visible from the temple viewpoint terrace.',
      },
    ],
    howToReach: {
      road: {
        mr: 'मुंबई-गोवा महामार्गावरील (NH 66) संगमेश्वरहून देवरूख-मारळ मार्गे (~१८ किमी). कोल्हापूरहून आंबा घाट-साखरपा-देवरूख मार्गे (~९० किमी).',
        hi: 'एनएच 66 संगमेश्वर से देवरुख-मारल मार्ग (~१८ किमी) या कोल्हापुर से अंबा घाट-देवरुख मार्ग (~९० किमी)।',
        en: 'Turn east from NH 66 at Sangameshwar via Devrukh to Maral (~18 km), or descend Amba Ghat from Kolhapur (~90 km).',
      },
      rail: {
        mr: 'कोकण रेल्वेवरील संगमेश्वर रोड रेल्वे स्थानक (~१८ किमी) सर्वात जवळचे आहे.',
        hi: 'कोंकण रेलवे पर संगमेश्वर रोड रेलवे स्टेशन (~१८ किमी) सबसे निकटतम है।',
        en: 'Sangameshwar Road Railway Station (~18 km) on the Konkan Railway.',
      },
      air: {
        mr: 'कोल्हापूर विमानतळ (~९५ किमी) किंवा सिंधुदुर्ग चिपी विमानतळ (~१३५ किमी).',
        hi: 'कोल्हापुर हवाई अड्डा (~९५ किमी) निकटतम है।',
        en: 'Kolhapur Airport (~95 km).',
      },
    },
    distances: [
      {
        from: { mr: 'संगमेश्वर रोड स्टेशन', hi: 'संगमेश्वर रोड स्टेशन', en: 'Sangameshwar Road Station' },
        distanceKm: '18 km',
        routeSummary: {
          mr: 'संगमेश्वर-देवरूख-मारळ मार्गे',
          hi: 'संगमेश्वर-देवरुख-मारल मार्ग',
          en: 'Via Devrukh town to Maral base',
        },
      },
      {
        from: { mr: 'गणपतीपुळे', hi: 'गणपतीपुले', en: 'Ganpatipule' },
        distanceKm: '65 km',
        routeSummary: {
          mr: 'निवळी-संगमेश्वर-देवरूख मार्गे',
          hi: 'निवली-संगमेश्वर-देवरुख मार्ग',
          en: 'Via Nivali, Sangameshwar & Devrukh',
        },
      },
    ],
    bestTime: {
      mr: 'जुलै ते फेब्रुवारी. पावसाळ्यात धबधबा पूर्ण प्रवाहात असतो (पायऱ्या निसरड्या असल्याने काळजी घ्यावी); ऑक्टोबर ते फेब्रुवारी दर्शन व ट्रेकसाठी सर्वोत्तम.',
      hi: 'जुलाई से फरवरी। मानसून में झरना पूरे वेग पर रहता है, जबकि अक्टूबर–फरवरी सुगम दर्शन हेतु उत्तम है।',
      en: 'July to February. Monsoon brings dramatic waterfalls (exercise care on wet steps), while October–February offers comfortable climbing.',
    },
    timingsAndFeesNote: {
      mr: 'मंदिर साधारणतः सकाळी ७:०० ते संध्याकाळी ७:०० वाजेपर्यंत खुले असते. पायथ्यापर्यंत वाहन पार्किंग सुविधा आहे.',
      hi: 'दर्शन समय सामान्यतः सुबह ७:०० से शाम ७:०० बजे तक रहता है।',
      en: 'Typically open 7:00 AM – 7:00 PM daily (free temple entry; vehicle parking at base).',
    },
    visitorInfo: {
      mr: 'गुहेतील शांतता व वन्यजीवांचा आदर राखावा; धबधब्याच्या खोल प्रवाहात किंवा निसरड्या खडकांवर जाऊ नये.',
      hi: 'गुफा परिसर में शांति बनाए रखें और झरने की फिसलन भरी चट्टानों पर न जाएँ।',
      en: 'Respect the quiet forest ecology around the cave and view Dhareshwar Waterfall strictly from the safe terrace railing.',
    },
    visitorTips: [
      {
        mr: 'पायऱ्या चढताना चांगली पकड असलेले बूट व पिण्याचे पाणी सोबत ठेवावे.',
        hi: '४००+ सीढ़ियाँ चढ़ने हेतु आरामदायक जूते और पानी साथ रखें।',
        en: 'Wear gripping walking shoes for the 400+ stepped ascent and visit early morning for misty valley views.',
      },
    ],
    nearbySlugs: ['ganpatipule-mandir-beach-konkan', 'vijaydurg-fort-konkan'],
    relatedBlogSlugs: ['konkan-sacred-coastal-mandirs-ganpatipule-harihareshwar-kunkeshwar'],
  },

  // =========================================================================
  // FAMOUS GOA DESTINATIONS (GOOGLE VERIFIED)
  // =========================================================================
  {
    slug: 'north-goa-beaches-forts',
    layoutType: 'coastal',
    name: {
      mr: 'उत्तर गोवा: फोर्ट अगुआडा, कळंगुट, बागा आणि चापोरा किल्ला',
      hi: 'उत्तर गोवा: फोर्ट अगुआडा, कलंगुट, बागा और चापोरा किला',
      en: 'North Goa: Fort Aguada, Calangute, Baga & Chapora Fort',
    },
    district: { mr: 'उत्तर गोवा, गोवा', hi: 'उत्तर गोवा, गोवा', en: 'North Goa, Goa' },
    region: 'konkan',
    categories: ['konkan-beaches', 'forts-history', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: true,
    coordinates: {
      lat: '15.4880° N',
      lng: '73.7630° E',
      mapQuery: 'Fort+Aguada,Candolim,North+Goa,Goa',
    },
    coverImage: IMAGES.goaNorthFortBeach,
    galleryImages: [
      {
        src: IMAGES.goaNorthFortBeach,
        caption: {
          mr: 'उत्तर गोव्यातील ऐतिहासिक जांभ्या दगडांचा किल्ला आणि सोनेरी सूर्यास्ताचा समुद्रकिनारा',
          hi: 'उत्तर गोवा के ऐतिहासिक किले से दिखता सुनहरा समुद्र तट और सूर्यास्त',
          en: 'Laterite fort ramparts overlooking North Goa’s palm-lined golden shoreline at sunset',
        },
      },
      {
        src: IMAGES.konkanWaterSports,
        caption: {
          mr: 'कळंगुट, बागा व कँडोलिम किनाऱ्यावरील लोकप्रिय जलक्रीडा',
          hi: 'कलंगुट और बागा तट पर रोमांचक जलक्रीड़ा अनुभव',
          en: 'Water sports and coastal recreation across the Baga–Calangute–Candolim belt',
        },
      },
      {
        src: IMAGES.goaOldHeritageChurch,
        caption: {
          mr: 'जवळच असलेला ओल्ड गोवा व पणजीचा समृद्ध वारसा परिसर',
          hi: 'निकटवर्ती ओल्ड गोवा और पणजी की ऐतिहासिक वास्तुकला',
          en: 'Easy day-trip connection to Panaji and UNESCO Old Goa heritage churches',
        },
      },
    ],
    tagline: {
      mr: '१७व्या शतकातील फोर्ट अगुआडा दीपगृह, चापोरा किल्ल्यावरून वागातोर सूर्यास्त आणि कळंगुट-बागा-अंजुनाचे उत्साही किनारे',
      hi: '१७वीं शताब्दी का फोर्ट अगुआडा, चापोरा किले से सूर्यास्त और कलंगुट-बागा-अंजुना के जीवंत समुद्र तट',
      en: 'Goa’s vibrant northern coastline—17th-century Fort Aguada, sunset cliffs of Chapora Fort, and the iconic Calangute–Baga–Anjuna beach belt',
    },
    introduction: {
      mr: 'भारतातील सर्वाधिक लोकप्रिय पर्यटन स्थळांपैकी एक असलेले उत्तर गोवा हे निळे समुद्रकिनारे, ऐतिहासिक जांभ्या दगडातील किल्ले, जलक्रीडा आणि उत्साही किनारी संस्कृतीसाठी जगप्रसिद्ध आहे. कँडोलिमजवळील फोर्ट अगुआडापासून सुरू होऊन कळंगुट, बागा, अंजुना, वागातोर आणि चापोरा किल्ल्यापर्यंतचा किनारी प्रवास प्रत्येक प्रवाशाच्या यादीत अग्रस्थानी असतो.',
      hi: 'भारत के सर्वाधिक लोकप्रिय पर्यटन स्थलों में से एक उत्तर गोवा अपने जीवंत समुद्र तटों, ऐतिहासिक पुर्तगाली किलों, जलक्रीड़ा और कैफे संस्कृति के लिए प्रसिद्ध है। फोर्ट अगुआडा से लेकर कलंगुट, बागा, अंजुना, वागातोर और चापोरा किले तक हर पड़ाव विशेष आकर्षण रखता है।',
      en: 'North Goa is India’s quintessential beach-and-heritage playground, pairing sweeping Arabian Sea bays with centuries-old laterite forts and lively coastal villages. From the 1612 lighthouse ramparts of Fort Aguada in Candolim up through Calangute, Baga, Anjuna, Vagator, and hilltop Chapora Fort, North Goa delivers energy, history, and coastal scenery within short drives.',
    },
    locationNote: {
      mr: 'बार्देझ तालुका, उत्तर गोवा, गोवा (मोपा विमानतळापासून ~२७–४२ किमी; दाबोळीम विमानतळापासून ~३६–४४ किमी; पुण्यापासून ~४४० किमी).',
      hi: 'बार्देज, उत्तर गोवा (मोपा एयरपोर्ट से ~२७–४२ किमी; दाबोलिम एयरपोर्ट से ~३६–४४ किमी; पुणे से ~४४० किमी)।',
      en: 'Bardez coastal belt, North Goa (~27–42 km from Mopa Airport GOX; ~36–44 km from Dabolim Airport GOI; ~440 km from Pune).',
    },
    historyAndSignificance: {
      mr: 'फोर्ट अगुआडाची उभारणी १६१२ मध्ये पोर्तुगीजांनी मांडवी नदीच्या मुखाचे रक्षण करण्यासाठी व जहाजांना गोड्या पाण्याचा पुरवठा करण्यासाठी केली (पोर्तुगीज भाषेत ‘अगुआडा’ म्हणजे पाण्याचे स्थान). तसेच १७१७ मध्ये पुनर्बांधणी केलेला चापोरा किल्ला चापोरा नदी व वागातोर किनाऱ्यावर पहारा ठेवत असे.',
      hi: 'फोर्ट अगुआडा का निर्माण १६१२ में पुर्तगालियों ने मांडवी नदी के मुहाने की सुरक्षा और जहाजों को स्वच्छ जल उपलब्ध कराने हेतु किया था। वहीं चापोरा किला वागातोर तट व चापोरा नदी का अद्भुत दृश्य प्रस्तुत करता है।',
      en: 'Built in 1612 to guard the Mandovi estuary and supply ships with fresh spring water (“aguada”), Fort Aguada houses one of Asia’s oldest 19th-century coastal lighthouses. Further north, 17th-century Chapora Fort overlooks Vagator Beach and the Chapora river mouth.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'फोर्ट अगुआडा व दीपगृह (१५.४८८०° N, ७३.७६३०° E): ऐतिहासिक जांभ्या दगडातील तटबंदी, तुरुंग संग्रहालय व अथांग समुद्राचे दृश्य.',
        hi: 'फोर्ट अगुआडा व लाइटहाउस: ऐतिहासिक पुर्तगाली किला और मांडवी संगम का विहंगम दृश्य।',
        en: 'Fort Aguada & Lighthouse (15.4880° N, 73.7630° E): Expansive laterite citadel with ocean panoramas.',
      },
      {
        mr: 'चापोरा किल्ला व वागातोर बीच (१५.६०५०° N, ७३.७३३३° E): संध्याकाळच्या सूर्यास्तासाठी उत्तर गोव्यातील सर्वाधिक प्रसिद्ध किल्ला.',
        hi: 'चापोरा किला और वागातोर बीच: सूर्यास्त और समुद्री दृश्य के लिए प्रसिद्ध पहाड़ी किला।',
        en: 'Chapora Fort & Vagator Cliffs (15.6050° N, 73.7333° E): Iconic hilltop ruins framing Vagator’s red-cliff shoreline.',
      },
      {
        mr: 'कळंगुट, बागा, अंजुना व मोर्जिम बीच: पॅरासेलिंग, जेट स्की, स्थानिक बाजार आणि शांत उत्तर गोव्यातील मोर्जिम-आरंबोळ किनारे.',
        hi: 'कलंगुट, बागा, अंजुना और मोर्जिम तट: जलक्रीड़ा, स्थानीय बाजार और शांत उत्तरी किनारे।',
        en: 'Calangute, Baga, Anjuna & Morjim Beaches: Water sports, flea markets, and calmer northern sands at Morjim and Arambol.',
      },
    ],
    howToReach: {
      road: {
        mr: 'पुण्याहून कोल्हापूर-आंबोली किंवा तिलारी घाट मार्गे (~४४० किमी). मुंबईहून मुंबई-गोवा महामार्ग (NH 66) किंवा पुणे-कोल्हापूर मार्गे (~५८० किमी). दक्षिण कोकणातील मालवणपासून अवघ्या ११० किमी अंतरावर.',
        hi: 'पुणे से कोल्हापुर-अंबोली घाट मार्ग (~४४० किमी), मुंबई से ~५८० किमी और मालवण (दक्षिण कोंकण) से मात्र ~११० किमी।',
        en: 'From Pune via Kolhapur & Amboli/Anmod Ghat (~440 km); from Mumbai (~580 km); just ~110 km south of Malvan/Tarkarli via NH 66.',
      },
      rail: {
        mr: 'कोकण रेल्वेवरील थिवीम (Thivim – THVM) हे उत्तर गोव्यासाठी सर्वात जवळचे रेल्वे स्थानक आहे (~१८–२२ किमी). करमाळी (KRMI) ~२६ किमी.',
        hi: 'कोंकण रेलवे पर थिवीम (Thivim) उत्तर गोवा का सबसे निकटतम स्टेशन (~१८–२२ किमी) है।',
        en: 'Thivim Railway Station (THVM, ~18–22 km) on the Konkan Railway is the nearest railhead for North Goa.',
      },
      air: {
        mr: 'मनोहर आंतरराष्ट्रीय विमानतळ, मोपा (GOX – ~२७–४२ किमी) आणि दाबोळीम विमानतळ (GOI – ~३६–४४ किमी).',
        hi: 'मनोहर अंतरराष्ट्रीय हवाई अड्डा, मोपा (GOX ~२७–४२ किमी) और दाबोलिम हवाई अड्डा (GOI ~३६–४४ किमी)।',
        en: 'Manohar International Airport, Mopa (GOX, ~27–42 km) and Goa International Airport, Dabolim (GOI, ~36–44 km).',
      },
    },
    distances: [
      {
        from: { mr: 'मोपा विमानतळ (GOX)', hi: 'मोपा एयरपोर्ट (GOX)', en: 'Mopa Airport (GOX)' },
        distanceKm: '27–42 km',
        routeSummary: {
          mr: 'NH 66 पोरवोरिम/मापुसा मार्गे (४०–७० मिनिटे)',
          hi: 'एनएच 66 मापुसा मार्ग (४०–७० मिनट)',
          en: 'Via NH 66 & Mapusa (40–70 mins)',
        },
      },
      {
        from: { mr: 'थिवीम रेल्वे स्थानक', hi: 'थिवीम रेलवे स्टेशन', en: 'Thivim Railway Station' },
        distanceKm: '18–22 km',
        routeSummary: {
          mr: 'मापुसा मार्गे कळंगुट-बागा-अंजुना',
          hi: 'मापुसा मार्ग से कलंगुट-वागातोर',
          en: 'Direct road via Mapusa',
        },
      },
      {
        from: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' },
        distanceKm: '440 km',
        routeSummary: {
          mr: 'NH 48 कोल्हापूर-आंबोली घाट-सावंतवाडी मार्गे',
          hi: 'कोल्हापुर-अंबोली घाट मार्ग',
          en: 'NH 48 via Kolhapur, Nipani & Amboli Ghat',
        },
      },
    ],
    bestTime: {
      mr: 'नोव्हेंबर ते फेब्रुवारी हा सर्वोत्तम पर्यटन हंगाम. पावसाळ्यात (जून–सप्टेंबर) गोवा हिरवागार दिसतो, मात्र समुद्रस्नान व जलक्रीडा बंद असतात.',
      hi: 'नवंबर से फरवरी सर्वोत्तम समय है। मानसून में हरियाली अद्भुत रहती है, किंतु समुद्री जलक्रीड़ा बंद रहती हैं।',
      en: 'November to February brings ideal sunshine, beach shacks, and water sports. Monsoon (June–September) turns forts lush green though sea swimming is closed.',
    },
    timingsAndFeesNote: {
      mr: 'फोर्ट अगुआडा व चापोरा किल्ला साधारणतः सकाळी ९:३० ते संध्याकाळी ५:३०–६:०० दरम्यान खुले असतात. किनाऱ्यावर प्रवेश विनामूल्य आहे.',
      hi: 'फोर्ट अगुआडा व चापोरा किला सुबह ९:३० से शाम ५:३०–६:०० बजे तक खुले रहते हैं; तटों पर प्रवेश निशुल्क है।',
      en: 'Fort Aguada and Chapora Fort are open roughly 9:30 AM–5:30 PM (free public beach access; nominal ticket at Aguada Jail Museum).',
    },
    visitorInfo: {
      mr: 'गोव्यात दोनचाकी/कार भाड्याने घेताना वैध ड्रायव्हिंग लायसन्स व हेल्मेट अनिवार्य आहे; किनाऱ्यावरील लाईफगार्ड्सच्या लाल झेंड्यांचे पालन करावे.',
      hi: 'गोवा में स्कूटर/कार किराये पर लेते समय लाइसेंस व हेलमेट अनिवार्य है; तट पर सुरक्षा ध्वजों का पालन करें।',
      en: 'Carry a valid licence and wear helmets when riding rented two-wheelers; follow Drishti Marine lifeguard flags on every beach.',
    },
    visitorTips: [
      {
        mr: 'सकाळी फोर्ट अगुआडा व सिंकेरीम पाहून संध्याकाळच्या सूर्यास्तासाठी चापोरा किल्ला व वागातोर निवडावे.',
        hi: 'सुबह फोर्ट अगुआडा और शाम सूर्यास्त के समय चापोरा किला देखना सबसे बेहतरीन क्रम है।',
        en: 'Visit Fort Aguada in crisp morning light and save Chapora Fort for golden-hour sunset over Vagator.',
      },
      {
        mr: 'शांत किनाऱ्यासाठी बागा-कळंगुटपेक्षा उत्तरेकडील मोर्जिम, अश्वेम आणि मांद्रेम किनारे निवडावेत.',
        hi: 'कम भीड़ वाले शांत तटों के लिए मोर्जिम, अश्वेम और मांद्रेम बीच चुनें।',
        en: 'Head slightly north to Morjim, Ashwem, and Mandrem if you prefer quieter beaches away from Baga crowds.',
      },
    ],
    nearbySlugs: ['old-goa-heritage-temples', 'south-goa-palolem-cabo-de-rama', 'devbag-bhogwe-beach-konkan'],
    relatedBlogSlugs: ['goa-complete-travel-guide-north-south-old-goa', 'konkan-to-goa-4-day-itinerary-from-mumbai-pune'],
  },
  {
    slug: 'south-goa-palolem-cabo-de-rama',
    layoutType: 'coastal',
    name: {
      mr: 'दक्षिण गोवा: पालोलेम, कोलवा, अगोंडा आणि काबो दे रामा किल्ला',
      hi: 'दक्षिण गोवा: पालोलेम, कोलवा, अगोंडा और काबो दे रामा किला',
      en: 'South Goa: Palolem, Agonda, Colva & Cabo de Rama Fort',
    },
    district: { mr: 'दक्षिण गोवा, गोवा', hi: 'दक्षिण गोवा, गोवा', en: 'South Goa, Goa' },
    region: 'konkan',
    categories: ['konkan-beaches', 'forts-history', 'sahyadri-nature', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: true,
    coordinates: {
      lat: '15.0100° N',
      lng: '74.0220° E',
      mapQuery: 'Palolem+Beach,Canacona,South+Goa,Goa',
    },
    coverImage: IMAGES.goaSouthPalolemBay,
    galleryImages: [
      {
        src: IMAGES.goaSouthPalolemBay,
        caption: {
          mr: 'दक्षिण गोव्यातील अर्धचंद्राकृती निळाशार पालोलेम समुद्रकिनारा आणि नारळीच्या टेकड्या',
          hi: 'दक्षिण गोवा का अर्धचंद्राकार पालोलेम तट और शांत नीला समुद्र',
          en: 'Tranquil crescent bay of Palolem framed by coconut headlands and colorful canoes',
        },
      },
      {
        src: IMAGES.goaNorthFortBeach,
        caption: {
          mr: 'काबो दे रामा किल्ल्याच्या उंच कड्यावरून दिसणारे अरबी समुद्राचे विस्तीर्ण दृश्य',
          hi: 'काबो दे रामा किले की ऊँची चट्टान से दिखता अरब सागर का अद्भुत दृश्य',
          en: 'Dramatic cliffside Arabian Sea vistas from historic Cabo de Rama Fort',
        },
      },
    ],
    tagline: {
      mr: 'शांत अर्धचंद्राकृती पालोलेम व अगोंडा किनारे, काबो दे रामाचा उंच किनारी किल्ला आणि निवांत दक्षिण गोवा अनुभव',
      hi: 'शांत अर्धचंद्राकार पालोलेम व अगोंडा तट, पहाड़ी काबो दे रामा किला और सुकूनभरा दक्षिण गोवा',
      en: 'Goa’s tranquil southern coast—crescent Palolem bay, serene Agonda sands, Colva, and cliffside Cabo de Rama Fort',
    },
    introduction: {
      mr: 'गर्दीपासून दूर शांतता, स्वच्छ पांढरी वाळू, हिरवेगार डोंगर आणि कुटुंबासोबत निवांत सुट्टी हवी असल्यास दक्षिण गोवा सर्वोत्तम पर्याय आहे. काणकोण तालुक्यातील अर्धचंद्राकृती पालोलेम बीच, शांत अगोंडा व कोला बीच, ऐतिहासिक काबो दे रामा किल्ला आणि मडगावजवळील कोलवा-बेनौलिम किनारे दक्षिण गोव्याची खरी ओळख आहेत.',
      hi: 'भीड़भाड़ से दूर शांति, स्वच्छ सफेद रेत और परिवार के साथ सुकूनभरे अवकाश के लिए दक्षिण गोवा सर्वश्रेष्ठ है। अर्धचंद्राकार पालोलेम बीच, अगोंडा तट, ऐतिहासिक काबो दे रामा किला और कोलवा-बेनौलिम यहाँ के प्रमुख आकर्षण हैं।',
      en: 'Loved by families, couples, and slow travelers, South Goa trades busy nightlife for serene palm-backed bays, heritage Portuguese-Goan villages, and dramatic ocean cliffs. From Colva and Benaulim down to Cabo de Rama Fort, Agonda, and crescent-shaped Palolem Beach in Canacona, South Goa preserves the coast’s calmest rhythm.',
    },
    locationNote: {
      mr: 'काणकोण व सासष्टी, दक्षिण गोवा (दाबोळीम विमानतळापासून ~२५–६५ किमी; मडगाव जंक्शनपासून ~२६–३५ किमी; मोपा विमानतळापासून ~९०–१०५ किमी).',
      hi: 'काणकोण व दक्षिण गोवा (दाबोलिम एयरपोर्ट से ~२५–६५ किमी; मडगांव जंक्शन से ~२६–३५ किमी)।',
      en: 'Salcete & Canacona coast, South Goa (~25–65 km from Dabolim Airport GOI; ~26–35 km from Madgaon Junction MAO).',
    },
    historyAndSignificance: {
      mr: 'काबो दे रामा किल्ला (१५.०८३३° N, ७३.९१६७° E) हा गोव्यातील सर्वात प्राचीन किल्ल्यांपैकी एक मानला जातो; स्थानिक परंपरेनुसार प्रभू श्रीरामांच्या वनवासाशी याचे नाव जोडलेले आहे. १७६३ मध्ये पोर्तुगीजांनी सोंडा राजांकडून हा किल्ला ताब्यात घेण्यापूर्वी तो हिंदू व मराठा सामर्थ्याचा साक्षीदार होता.',
      hi: 'काबो दे रामा किला गोवा के प्राचीनतम किलों में से एक है, जिसका नाम स्थानीय परंपरा में प्रभु श्रीराम के वनवास से जोड़ा जाता है। १७६३ में पुर्तगाली नियंत्रण से पहले यह सोंडा शासकों के अधीन था।',
      en: 'One of Goa’s oldest fortresses, Cabo de Rama Fort (15.0833° N, 73.9167° E) takes its name from Ramayana tradition and stood under Hindu and Sonda rulers long before Portuguese acquisition in 1763.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'पालोलेम बीच (१५.०१००° N, ७४.०२२०° E): शांत पाण्यात कायाकिंग, बटरफ्लाय बीच बोट राइड आणि अर्धचंद्राकृती खाडी.',
        hi: 'पालोलेम बीच: शांत जल में कयाकिंग, बटरफ्लाई बीच नाव यात्रा और सुनहरी अर्धचंद्राकार खाड़ी।',
        en: 'Palolem Beach (15.0100° N, 74.0220° E): Gentle bay ideal for kayaking and boat rides to Butterfly & Honeymoon Beaches.',
      },
      {
        mr: 'काबो दे रामा किल्ला व पेबल बीच: उंच जांभ्या खडकावरील किल्ला, सेंट अँथनी चॅपेल आणि समुद्राचे भव्य दृश्य.',
        hi: 'काबो दे रामा किला और पेबल बीच: विशाल समुद्री चट्टान से अद्भुत तटीय दृश्य।',
        en: 'Cabo de Rama Fort & Pebble Beach: Weathered cliffside ramparts with sweeping south-coast panoramas.',
      },
      {
        mr: 'अगोंडा, कोलवा व बेनौलिम बीच: कासव संवर्धन किनारा (अगोंडा) आणि कुटुंबांसाठी निवांत रिसॉर्ट पट्टा.',
        hi: 'अगोंडा, कोलवा और बेनौलिम बीच: शांत, स्वच्छ और परिवार-अनुकूल दक्षिण गोवा तट।',
        en: 'Agonda, Colva & Benaulim Beaches: Protected Olive Ridley turtle nesting sands at Agonda and wide family beaches at Colva.',
      },
    ],
    howToReach: {
      road: {
        mr: 'पणजीहून NH 66 मडगाव-काणकोण मार्गे पालोलेम (~७० किमी). दाबोळीम विमानतळापासून ~६५ किमी (~१.५ तास).',
        hi: 'पणजी से एनएच 66 मडगांव-काणकोण मार्ग से पालोलेम (~७० किमी); दाबोलिम एयरपोर्ट से ~६५ किमी।',
        en: 'Well connected via NH 66 south from Panaji (~70 km) and Madgaon (~35 km) to Canacona and Palolem.',
      },
      rail: {
        mr: 'मडगाव जंक्शन (MAO – ~३५ किमी) हे दक्षिण गोव्याचे प्रमुख रेल्वे केंद्र असून काणकोण (CNO) पालोलेमपासून केवळ ३ किमी अंतरावर आहे.',
        hi: 'मडगांव जंक्शन (MAO ~३५ किमी) प्रमुख रेलवे केंद्र है और काणकोण स्टेशन (CNO) पालोलेम से मात्र ३ किमी दूर है।',
        en: 'Madgaon Junction (MAO, ~35 km) is Goa’s main rail hub; Canacona Station (CNO) lies just 3 km from Palolem.',
      },
      air: {
        mr: 'दाबोळीम विमानतळ (GOI – कोलव्यापासून ~२५ किमी; पालोलेमपासून ~६५ किमी) दक्षिण गोव्यासाठी सर्वात जवळचे आहे. मोपा विमानतळ (~९५–१०५ किमी).',
        hi: 'दक्षिण गोवा के लिए दाबोलिम हवाई अड्डा (GOI ~२५–६५ किमी) सबसे निकट व सुविधाजनक है।',
        en: 'Dabolim Airport (GOI, ~25 km to Colva / ~65 km to Palolem) is closest; Mopa Airport (GOX) is ~95–105 km north.',
      },
    },
    distances: [
      {
        from: { mr: 'मडगाव जंक्शन (MAO)', hi: 'मडगांव जंक्शन (MAO)', en: 'Madgaon Junction (MAO)' },
        distanceKm: '35 km',
        routeSummary: {
          mr: 'NH 66 कुणकोळ्ळी-काणकोण मार्गे पालोलेम',
          hi: 'एनएच 66 काणकोण मार्ग',
          en: 'NH 66 south via Cuncolim & Canacona',
        },
      },
      {
        from: { mr: 'दाबोळीम विमानतळ (GOI)', hi: 'दाबोलिम एयरपोर्ट (GOI)', en: 'Dabolim Airport (GOI)' },
        distanceKm: '65 km',
        routeSummary: {
          mr: 'वेर्णा-मडगाव-काणकोण मार्गे (~१.५ तास)',
          hi: 'मडगांव-काणकोण मार्ग (~१.५ घंटे)',
          en: 'Via Verna, Madgaon & Canacona (~1.5 hrs)',
        },
      },
    ],
    bestTime: {
      mr: 'नोव्हेंबर ते मार्च हा काळ शांत समुद्र, कायाकिंग आणि निवांत मुक्कामासाठी सर्वोत्तम आहे.',
      hi: 'नवंबर से मार्च शांत समुद्र, कयाकिंग और पारिवारिक अवकाश के लिए सर्वश्रेष्ठ है।',
      en: 'November to March offers calm turquoise water, open seaside huts, and sunny skies.',
    },
    timingsAndFeesNote: {
      mr: 'काबो दे रामा किल्ला साधारणतः सकाळी ९:०० ते संध्याकाळी ५:३० वाजेपर्यंत विनामूल्य खुला असतो; किनाऱ्यांवर प्रवेश शुल्क नाही.',
      hi: 'काबो दे रामा किला सुबह ९:०० से शाम ५:३० तक निशुल्क खुला रहता है।',
      en: 'Cabo de Rama Fort is open roughly 9:00 AM–5:30 PM with free entry; all public beaches are free.',
    },
    visitorInfo: {
      mr: 'दक्षिण गोव्यातील काही किनारी रस्ते रात्री शांत व अंधारे असतात; प्रवास शक्यतो दिवसाच करावा आणि अगोंडा-गालजीबागा येथे कासव संवर्धन क्षेत्राचा आदर राखावा.',
      hi: 'दक्षिण गोवा के तटीय मार्ग रात में शांत रहते हैं; दिन में यात्रा करें और अगोंडा के कछुआ संरक्षण क्षेत्र का सम्मान करें।',
      en: 'Respect Olive Ridley turtle nesting zones on Agonda and Galgibaga beaches by avoiding loud noise or bright lights after dark.',
    },
    visitorTips: [
      {
        mr: 'पालोलेमवरून पहाटे बटरफ्लाय बीच व हनिमून बीचची बोट राइड घेतल्यास डॉल्फिन दिसण्याची चांगली संधी असते.',
        hi: 'सुबह पालोलेम से बटरफ्लाई बीच की बोट राइड में डॉल्फिन देखने का सुंदर अवसर मिलता है।',
        en: 'Book a morning boat from Palolem to Butterfly Beach for calm emerald water and frequent dolphin sightings.',
      },
      {
        mr: 'संध्याकाळी काबो दे रामा किल्ल्यावरून दिसणारा सूर्यास्त संपूर्ण गोव्यातील सर्वोत्तम दृश्यांपैकी एक आहे.',
        hi: 'काबो दे रामा किले से सूर्यास्त का दृश्य पूरे गोवा में अद्वितीय है।',
        en: 'Arrive at Cabo de Rama Fort by 4:30 PM to explore the ruins and watch sunset from the western cliff.',
      },
    ],
    nearbySlugs: ['old-goa-heritage-temples', 'north-goa-beaches-forts'],
    relatedBlogSlugs: ['goa-complete-travel-guide-north-south-old-goa', 'konkan-to-goa-4-day-itinerary-from-mumbai-pune'],
  },
  {
    slug: 'old-goa-heritage-temples',
    layoutType: 'temple',
    name: {
      mr: 'ओल्ड गोवा UNESCO वारसा व श्री मंगेशी–शांतादुर्गा मंदिर परिसर',
      hi: 'ओल्ड गोवा UNESCO धरोहर व श्री मंगेशी–शांतादुर्गा मंदिर मार्ग',
      en: 'Old Goa UNESCO Heritage & Mangueshi–Shantadurga Temples',
    },
    district: { mr: 'उत्तर गोवा, गोवा', hi: 'उत्तर गोवा, गोवा', en: 'North Goa, Goa' },
    region: 'konkan',
    categories: ['temples-heritage', 'caves-architecture', 'weekend-getaways'],
    nearNashik: false,
    weekendPick: true,
    featured: true,
    coordinates: {
      lat: '15.5037° N',
      lng: '73.9105° E',
      mapQuery: 'Basilica+of+Bom+Jesus,Old+Goa,Goa',
    },
    coverImage: IMAGES.goaOldHeritageChurch,
    galleryImages: [
      {
        src: IMAGES.goaOldHeritageChurch,
        caption: {
          mr: 'ओल्ड गोव्यातील UNESCO जागतिक वारसास्थळ—बॅसिलिका ऑफ बॉम जीझस',
          hi: 'ओल्ड गोवा की UNESCO विश्व धरोहर—बेसिलिका ऑफ बॉम जीसस',
          en: 'Laterite Baroque facade of the UNESCO-listed Basilica of Bom Jesus in Old Goa',
        },
      },
      {
        src: IMAGES.konkanCoastalMandir,
        caption: {
          mr: 'फोंडा परिसरातील पारंपरिक कोकणी-गोवन मंदिर स्थापत्य आणि उंच दीपस्तंभ',
          hi: 'पोंडा क्षेत्र के पारंपरिक गोवन मंदिर और भव्य दीपस्तंभ',
          en: 'Traditional Goan–Konkani temple architecture and towering deepstambhas in the Ponda temple belt',
        },
      },
    ],
    tagline: {
      mr: 'UNESCO जागतिक वारसास्थळ बॅसिलिका ऑफ बॉम जीझस, से कॅथेड्रल आणि फोंड्यातील प्राचीन श्री मंगेशी व श्री शांतादुर्गा मंदिरे',
      hi: 'UNESCO विश्व धरोहर बेसिलिका ऑफ बॉम जीसस, से कैथेड्रल और पोंडा के प्रसिद्ध श्री मंगेशी व श्री शांतादुर्गा मंदिर',
      en: 'Goa’s soulful cultural heart—UNESCO churches of Old Goa, Panaji’s Fontainhas quarter, and Ponda’s iconic Mangueshi & Shantadurga temples',
    },
    introduction: {
      mr: 'गोवा म्हणजे केवळ समुद्रकिनारे नव्हेत, तर शतकानुशतकांचा समृद्ध आध्यात्मिक व स्थापत्य वारसा आहे. मांडवी नदीकाठच्या ओल्ड गोव्यातील UNESCO जागतिक वारसास्थळ बॅसिलिका ऑफ बॉम जीझस व से कॅथेड्रल, आणि तेथून अवघ्या १०–१५ किमी अंतरावरील फोंडा (प्रियोळ–कवळे) मधील श्री मंगेशी व श्री शांतादुर्गा मंदिरे गोव्याच्या सांस्कृतिक समृद्धीचे दर्शन घडवतात.',
      hi: 'गोवा केवल समुद्र तटों तक सीमित नहीं है; यहाँ की सांस्कृतिक और आध्यात्मिक विरासत अत्यंत समृद्ध है। ओल्ड गोवा की UNESCO विश्व धरोहर बेसिलिका ऑफ बॉम जीसस और से कैथेड्रल के साथ ही पोंडा के प्रसिद्ध श्री मंगेशी व श्री शांतादुर्गा मंदिर एक ही दिन की विरासत यात्रा में देखे जा सकते हैं।',
      en: 'Beyond its beaches lies Goa’s extraordinary architectural and spiritual heritage. Just 10 km east of Panaji sit the UNESCO World Heritage churches of Old Goa—anchored by the 1605 Basilica of Bom Jesus and Se Cathedral—while a short drive inland to Ponda reveals Goa’s revered Hindu shrines, Shri Mangueshi and Shri Shantadurga, famed for their tiered white deepstambha lamp towers.',
    },
    locationNote: {
      mr: 'ओल्ड गोवा व प्रियोळ-कवळे (फोंडा), गोवा (पणजीपासून ~१०–२२ किमी; करमाळी रेल्वे स्थानकापासून ~२ किमी).',
      hi: 'ओल्ड गोवा व प्रियोळ-पोंडा, गोवा (पणजी से ~१०–२२ किमी; करमाली रेलवे स्टेशन से मात्र ~२ किमी)।',
      en: 'Old Goa & Ponda temple belt (~10–22 km east of Panaji; Basilica of Bom Jesus is just ~2 km from Karmali Railway Station).',
    },
    historyAndSignificance: {
      mr: '१६०५ मध्ये पूर्ण झालेले बॅसिलिका ऑफ बॉम जीझस हे बरोक स्थापत्याचे जागतिक दर्जाचे उदाहरण असून येथे सेंट फ्रान्सिस झेवियर यांचे अवशेष जतन केले आहेत. दुसरीकडे, प्रियोळमधील श्री मंगेशी (१५.४०१४° N, ७३.९३१२° E) आणि कवळ्यातील श्री शांतादुर्गा ही मंदिरे गोव्यातील सारस्वत व कोकणी भक्तिपरंपरेची साडेचारशे वर्षे जुनी प्रमुख केंद्रे आहेत.',
      hi: '१६०५ में पूर्ण बेसिलिका ऑफ बॉम जीसस बारोक वास्तुकला का अनुपम उदाहरण है, वहीं पोंडा के श्री मंगेशी और श्री शांतादुर्गा मंदिर गोवा की साढ़े चार सौ वर्ष प्राचीन हिंदू विरासत के प्रमुख केंद्र हैं।',
      en: 'Consecrated in 1605, the Basilica of Bom Jesus is a masterpiece of Baroque laterite craftsmanship housing the relics of St. Francis Xavier. Nearby in Priol (15.4014° N, 73.9312° E) and Kavlem, the 450-year-old shrines of Shri Mangueshi and Shri Shantadurga showcase unique Goan–Maratha temple architecture with octagonal lamp towers and tranquil water tanks.',
    },
    attractionsAndArchitecture: [
      {
        mr: 'बॅसिलिका ऑफ बॉम जीझस व से कॅथेड्रल (ओल्ड गोवा): जांभ्या दगडातील कोरीव वास्तू, आशियातील सर्वात मोठ्या चर्चपैकी एक व पुरातत्त्व संग्रहालय.',
        hi: 'बेसिलिका ऑफ बॉम जीसस, से कैथेड्रल और पुरातत्व संग्रहालय (ओल्ड गोवा)।',
        en: 'Basilica of Bom Jesus & Se Cathedral: UNESCO World Heritage Baroque churches and the ASI Archaeological Museum.',
      },
      {
        mr: 'श्री मंगेशी मंदिर (प्रियोळ) आणि श्री शांतादुर्गा मंदिर (कवळे): सात मजली पांढरा दीपस्तंभ, नगारखाना व शांत पाण्याचे कुंड.',
        hi: 'श्री मंगेशी मंदिर (प्रियोळ) और श्री शांतादुर्गा मंदिर (कवले): सात मंजिला दीपस्तंभ और पारंपरिक गोवन स्थापत्य।',
        en: 'Shri Mangueshi & Shri Shantadurga Temples (Ponda): Iconic seven-storey white deepstambha towers, lotus domes, and serene courtyards.',
      },
      {
        mr: 'फॉन्टेनहास (पणजी लॅटिन क्वार्टर): रंगीबेरंगी पोर्तुगीज-गोवन घरांच्या शांत गल्ल्या व हेरिटेज वॉक.',
        hi: 'फॉन्टेनहास (पणजी): रंगीन ऐतिहासिक गलियों में शांत विरासत भ्रमण।',
        en: 'Fontainhas Latin Quarter, Panaji: Colorful heritage lanes lined with tiled balconies and century-old bakeries.',
      },
    ],
    howToReach: {
      road: {
        mr: 'पणजीहून ओल्ड गोवा केवळ १० किमी (~२० मिनिटे) व पुढे प्रियोळ-श्री मंगेशी मंदिर १२ किमी अंतरावर NH 748 वर आहे.',
        hi: 'पणजी से ओल्ड गोवा मात्र १० किमी (~२० मिनट) और आगे श्री मंगेशी मंदिर १२ किमी है।',
        en: '10 km east of Panaji to Old Goa, continuing 12 km further along NH 748 to Priol (Shri Mangueshi) and Kavlem (Shri Shantadurga).',
      },
      rail: {
        mr: 'करमाळी रेल्वे स्थानक (KRMI) ओल्ड गोव्यापासून केवळ २ किमी आणि मंगेशी मंदिरापासून ~१५ किमी अंतरावर आहे.',
        hi: 'करमाली रेलवे स्टेशन (KRMI) ओल्ड गोवा से मात्र २ किमी दूर स्थित है।',
        en: 'Karmali Railway Station (KRMI) is only 2 km from Old Goa and ~15 km from Shri Mangueshi Temple.',
      },
      air: {
        mr: 'दाबोळीम विमानतळ (GOI – ~२८–३५ किमी) आणि मोपा विमानतळ (GOX – ~४२–५२ किमी).',
        hi: 'दाबोलिम हवाई अड्डा (GOI ~२८–३५ किमी) और मोपा हवाई अड्डा (GOX ~४२–५२ किमी)।',
        en: 'Dabolim Airport (GOI, ~28–35 km) and Manohar International Airport, Mopa (GOX, ~42–52 km).',
      },
    },
    distances: [
      {
        from: { mr: 'पणजी (Panaji)', hi: 'पणजी (Panaji)', en: 'Panaji' },
        distanceKm: '10–22 km',
        routeSummary: {
          mr: 'रिबंदर मार्गे ओल्ड गोवा (१० किमी) व फोंडा मंगेशी (२२ किमी)',
          hi: 'ओल्ड गोवा (१० किमी) व श्री मंगेशी (२२ किमी)',
          en: 'Via Ribandar to Old Goa (10 km) and Priol (22 km)',
        },
      },
      {
        from: { mr: 'करमाळी रेल्वे स्थानक', hi: 'करमाली रेलवे स्टेशन', en: 'Karmali Railway Station' },
        distanceKm: '2 km',
        routeSummary: {
          mr: 'ओल्ड गोवा हेरिटेज कॉम्प्लेक्सकडे थेट ५–१० मिनिटांचा रस्ता',
          hi: 'ओल्ड गोवा के लिए सीधा ५–१० मिनट का मार्ग',
          en: '5–10 minute drive directly to Basilica of Bom Jesus',
        },
      },
    ],
    bestTime: {
      mr: 'ऑक्टोबर ते मार्च; मात्र ही सर्व वारसास्थळे व मंदिरे वर्षभर (पावसाळ्यातही) सहज पाहता येतात.',
      hi: 'अक्टूबर से मार्च सर्वोत्तम है; हालाँकि यह विरासत यात्रा वर्षभर आराम से की जा सकती है।',
      en: 'October to March is ideal, though this cultural circuit is rewarding year-round—even on rainy monsoon mornings.',
    },
    timingsAndFeesNote: {
      mr: 'ओल्ड गोवा चर्च सामान्यतः सकाळी ९:०० ते संध्याकाळी ६:३० (रविवारी सकाळी १०:३० नंतर पर्यटकांसाठी) खुले असतात. श्री मंगेशी व शांतादुर्गा मंदिरांत सभ्य पारंपरिक वेशभूषा (Dress Code) पाळणे आवश्यक आहे.',
      hi: 'ओल्ड गोवा चर्च सामान्यतः सुबह ९:०० से शाम ६:३० बजे तक खुले रहते हैं। श्री मंगेशी व शांतादुर्गा मंदिर में मर्यादित पारंपरिक वेशभूषा का पालन करें।',
      en: 'Old Goa churches generally welcome visitors 9:00 AM–6:30 PM (Sunday mornings reserved for mass). Modest traditional dress code is observed inside Shri Mangueshi and Shri Shantadurga temples.',
    },
    visitorInfo: {
      mr: 'ओल्ड गोवा व फोंडा मंदिरांच्या दर्शनासाठी शॉर्ट्स किंवा स्लीव्हलेस कपड्यांऐवजी सभ्य पोशाख परिधान करावा.',
      hi: 'मंदिरों और चर्च में प्रवेश हेतु मर्यादित वेशभूषा पहनें और प्रार्थना के समय शांति बनाए रखें।',
      en: 'Wear modest shoulder- and knee-covering attire for both Old Goa churches and Ponda temples; keep quiet inside prayer spaces.',
    },
    visitorTips: [
      {
        mr: 'सकाळी ९:०० वाजता ओल्ड गोवा, दुपारी श्री मंगेशी–शांतादुर्गा मंदिर व मसाला बाग (Spice Plantation), आणि संध्याकाळी पणजी फॉन्टेनहास असा परिपूर्ण एक दिवसीय आराखडा तयार होतो.',
        hi: 'सुबह ओल्ड गोवा, दोपहर श्री मंगेशी–शांतादुर्गा मंदिर व स्पाइस प्लांटेशन और शाम पणजी फॉन्टेनहास एक संपूर्ण सांस्कृतिक दिन बनाता है।',
        en: 'Pair Old Goa in the morning with Shri Mangueshi, Shri Shantadurga, and a Ponda spice farm lunch, ending with sunset in Fontainhas.',
      },
    ],
    nearbySlugs: ['north-goa-beaches-forts', 'south-goa-palolem-cabo-de-rama'],
    relatedBlogSlugs: ['goa-complete-travel-guide-north-south-old-goa'],
  },
];
