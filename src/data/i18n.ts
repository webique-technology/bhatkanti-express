import type { Language } from '../types/content';

export const LANGUAGE_META: Record<Language, { label: string; nativeLabel: string; htmlLang: string; locale: string }> = {
  mr: { label: 'Marathi', nativeLabel: 'मराठी', htmlLang: 'mr', locale: 'mr_IN' },
  hi: { label: 'Hindi', nativeLabel: 'हिन्दी', htmlLang: 'hi', locale: 'hi_IN' },
  en: { label: 'English', nativeLabel: 'English', htmlLang: 'en', locale: 'en_IN' },
};

export interface UIStrings {
  brandName: string;
  nav: {
    explore: string;
    destinations: string;
    blog: string;
    directory: string;
    about: string;
    home: string;
    listBusiness: string;
    contact: string;
    hotelsResorts: string;
    tourPackages: string;
    travelServices: string;
  };
  hero: {
    readGuide: string;
    prevSlide: string;
    nextSlide: string;
    goToSlide: string;
  };
  welcome: {
    kicker: string;
    title: string;
    body1: string;
    body2: string;
    disclaimerTitle: string;
    disclaimerText: string;
    exploreCta: string;
    aboutCta: string;
  };
  sections: {
    categoriesKicker: string;
    categoriesTitle: string;
    featuredDestinationsKicker: string;
    featuredDestinationsTitle: string;
    featuredDestinationsSubtitle: string;
    viewAllDestinations: string;
    regionsKicker: string;
    regionsTitle: string;
    regionsSubtitle: string;
    nashikKicker: string;
    nashikTitle: string;
    nashikSubtitle: string;
    blogsKicker: string;
    blogsTitle: string;
    viewAllBlogs: string;
    weekendKicker: string;
    weekendTitle: string;
    weekendSubtitle: string;
    businessPreviewKicker: string;
    businessPreviewTitle: string;
    businessPreviewSubtitle: string;
    listYourBusinessCta: string;
    viewDirectoryCta: string;
    instagramKicker: string;
    instagramTitle: string;
    instagramSubtitle: string;
    followInstagram: string;
    readLinkedArticle: string;
  };
  common: {
    fromNashik: string;
    km: string;
    minRead: string;
    exploreRegion: string;
    readArticle: string;
    viewDetails: string;
    all: string;
    searchPlaceholder: string;
    resetFilters: string;
    noResults: string;
    demoLabel: string;
    demoNotice: string;
    independentProviderNote: string;
    backToHome: string;
    share: string;
    copyLink: string;
    copied: string;
    whatsappShare: string;
    facebookShare: string;
    menu: string;
    close: string;
    languageLabel: string;
  };
  destinationDetail: {
    introduction: string;
    location: string;
    history: string;
    attractions: string;
    howToReach: string;
    byRoad: string;
    byRail: string;
    byAir: string;
    distancesAndRoutes: string;
    origin: string;
    approxDistance: string;
    route: string;
    bestTime: string;
    visitorInfo: string;
    nearbyPlaces: string;
    relatedArticles: string;
    quickFacts: string;
    districtLabel: string;
    regionLabel: string;
    categoryLabel: string;
    accuracyNote: string;
  };
  blogDetail: {
    linkedDestination: string;
    visitDestinationGuide: string;
    practicalChecklist: string;
    relatedStories: string;
    marginNote: string;
  };
  directory: {
    demoBannerTitle: string;
    demoBannerBody: string;
    allBusinesses: string;
    hotelsResorts: string;
    homestays: string;
    tourPackages: string;
    taxiServices: string;
    restaurants: string;
    enquiryTitle: string;
    enquiryDisclaimer: string;
    submitEnquiry: string;
    enquirySuccessTitle: string;
    enquirySuccessBody: string;
    leadRecordTitle: string;
    sendAnother: string;
    whatsappPreview: string;
    callPreview: string;
    servicesOffered: string;
    tariffGuidance: string;
    nameLabel: string;
    phoneLabel: string;
    emailLabel: string;
    monthLabel: string;
    messageLabel: string;
  };
  listBusiness: {
    kicker: string;
    title: string;
    subtitle: string;
    modelTitle: string;
    modelPoints: string[];
    monthly: string;
    yearly: string;
    perMonth: string;
    perYear: string;
    recommended: string;
    enquirePlan: string;
    leadFlowTitle: string;
    leadFlowSteps: string[];
    onboardingTitle: string;
    onboardingSubmit: string;
    onboardingSuccess: string;
    businessNameLabel: string;
    categoryLabel: string;
    cityLabel: string;
    contactNameLabel: string;
    contactPhoneLabel: string;
    notesLabel: string;
  };
  about: {
    kicker: string;
    title: string;
    intro: string;
    whatWeAreTitle: string;
    whatWeAre: string[];
    whatWeAreNotTitle: string;
    whatWeAreNot: string[];
    roadmapTitle: string;
    phase1Title: string;
    phase1Desc: string;
    phase2Title: string;
    phase2Desc: string;
    editorialStandardsTitle: string;
    editorialStandards: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    editorialNote: string;
    formTitle: string;
    topicLabel: string;
    topics: string[];
    submit: string;
    successMessage: string;
  };
  legal: {
    privacyTitle: string;
    termsTitle: string;
    lastUpdated: string;
  };
  footer: {
    platformSummary: string;
    notAgencyNotice: string;
    exploreHeading: string;
    directoryHeading: string;
    platformHeading: string;
    privacy: string;
    terms: string;
    copyright: string;
  };
}

export const UI: Record<Language, UIStrings> = {
  mr: {
    brandName: 'भटकंती एक्सप्रेस',
    nav: {
      explore: 'महाराष्ट्र दर्शन',
      destinations: 'पर्यटन स्थळे',
      blog: 'प्रवास ब्लॉग',
      directory: 'व्यवसाय माहिती',
      about: 'आमच्याबद्दल',
      home: 'मुख्यपृष्ठ',
      listBusiness: 'व्यवसाय नोंदणी',
      contact: 'संपर्क',
      hotelsResorts: 'हॉटेल्स आणि रिसॉर्ट्स',
      tourPackages: 'टूर पॅकेजेस (नमुना)',
      travelServices: 'प्रवास सेवा',
    },
    hero: {
      readGuide: 'संपूर्ण माहिती वाचा',
      prevSlide: 'मागील छायाचित्र',
      nextSlide: 'पुढील छायाचित्र',
      goToSlide: 'छायाचित्रावर जा',
    },
    welcome: {
      kicker: 'महाराष्ट्र प्रवास माहिती आणि वारसा व्यासपीठ',
      title: 'भटकंती एक्सप्रेसमध्ये आपले स्वागत आहे!',
      body1:
        'भटकंती एक्सप्रेस हे महाराष्ट्रातील पर्यटनस्थळे, ऐतिहासिक वारसा आणि निसर्गरम्य ठिकाणे एक्सप्लोर करण्यासाठीचे तुमचे प्रवास व्यासपीठ आहे. येथे तुम्हाला पर्यटनस्थळांची माहिती, Tours & Travels, Hotels, Restaurants, Camping आणि Adventure Services एकाच ठिकाणी शोधता येतील. तुमचा पुढील प्रवास अधिक सोपा आणि आनंददायी करण्यासाठी भटकंती एक्सप्रेससोबत महाराष्ट्राची भटकंती करा!',
      body2:
        'आम्ही प्रवासी आणि स्वतंत्र स्थानिक व्यवसाय यांच्यात माहितीचा पूल तयार करत आहोत—जेणेकरून वाचकांना अचूक मार्गदर्शक माहिती मिळेल आणि स्थानिक हॉटेल्स, होमस्टे किंवा टॅक्सी सेवांना थेट ओळख मिळेल.',
      disclaimerTitle: 'स्पष्ट सूचना',
      disclaimerText:
        'भटकंती एक्सप्रेस ही ट्रॅव्हल एजन्सी, टूर ऑपरेटर किंवा बुकिंग सेवा नाही. आम्ही स्वतः सहली आयोजित करत नाही, गाईड पुरवत नाही किंवा कमिशनवर बुकिंग घेत नाही.',
      exploreCta: 'महाराष्ट्र एक्सप्लोर करा',
      aboutCta: 'व्यासपीठाबद्दल अधिक वाचा',
    },
    sections: {
      categoriesKicker: 'प्रकारानुसार शोध',
      categoriesTitle: 'महाराष्ट्राची विविध रूपे',
      featuredDestinationsKicker: 'निवडक स्थळे',
      featuredDestinationsTitle: 'नाशिक जिल्हा एक्सप्लोर करा',
      featuredDestinationsSubtitle:
        'नाशिक जिल्ह्यातील प्रसिद्ध पर्यटन स्थळे, निसर्गरम्य ठिकाणे आणि ऐतिहासिक वारसा अनुभवा.',
      viewAllDestinations: 'सर्व स्थळे पहा',
      regionsKicker: 'विभागानुसार महाराष्ट्र',
      regionsTitle: 'सात प्रदेश, सात अनुभव',
      regionsSubtitle: 'नकाशावर किंवा यादीतून विभाग निवडा आणि त्या भागातील निवडक ठिकाणांची माहिती पहा.',
      nashikKicker: 'नाशिक आणि परिसर',
      nashikTitle: 'नाशिकमधील लोकप्रिय ठिकाणे',
      nashikSubtitle: 'रामकुंड, पंचवटी, काळाराम मंदिर, पांडवलेणी आणि गोदावरी परिसरातील नाशिकची प्रसिद्ध धार्मिक, ऐतिहासिक व निसर्गरम्य पर्यटन स्थळे.',
      blogsKicker: 'प्रवास लेखमाला',
      blogsTitle: 'निवडक प्रवास ब्लॉग आणि अनुभव',
      viewAllBlogs: 'सर्व लेख वाचा',
      weekendKicker: 'शनिवार-रविवार भटकंती',
      weekendTitle: 'वीकेंडसाठी उपयुक्त महाराष्ट्रातील स्थळे',
      weekendSubtitle: 'एक ते दोन दिवसांच्या प्रवासासाठी नियोजन करता येतील अशी शांत आणि ऐतिहासिक ठिकाणे.',
      businessPreviewKicker: 'भविष्यातील व्यवसाय निर्देशिका (नमुना दृश्य)',
      businessPreviewTitle: 'स्वतंत्र स्थानिक प्रवास व्यवसाय',
      businessPreviewSubtitle:
        'पुढील टप्प्यात महाराष्ट्रातील हॉटेल्स, होमस्टे, टॅक्सी सेवा आणि टूर ऑपरेटर्स यांची स्वतंत्र माहिती पृष्ठे येथे उपलब्ध असतील. खालील नोंदी केवळ रचना समजण्यासाठीचे नमुने आहेत.',
      listYourBusinessCta: 'तुमचा व्यवसाय नोंदवा',
      viewDirectoryCta: 'नमुना निर्देशिका पहा',
      instagramKicker: 'इंस्टाग्रामवरून वाचनाकडे',
      instagramTitle: 'भटकंती एक्सप्रेस रील्स आणि प्रवास नोंदी',
      instagramSubtitle: 'आमच्या रील्समध्ये पाहिलेली ठिकाणे—त्यांचा सविस्तर इतिहास, मार्ग आणि प्रवास माहिती थेट संबंधित लेखात वाचा.',
      followInstagram: '@bhatkanti.express ला भेट द्या',
      readLinkedArticle: 'संबंधित माहिती वाचा',
    },
    common: {
      fromNashik: 'नाशिकपासून अंतर',
      km: 'किमी',
      minRead: 'मिनिटे वाचन',
      exploreRegion: 'हा विभाग पहा',
      readArticle: 'लेख वाचा',
      viewDetails: 'सविस्तर पहा',
      all: 'सर्व',
      searchPlaceholder: 'ठिकाण, जिल्हा किंवा विषय शोधा...',
      resetFilters: 'फिल्टर काढा',
      noResults: 'या निवडीसाठी कोणतीही नोंद आढळली नाही.',
      demoLabel: 'नमुना नोंद (Demo Preview)',
      demoNotice: 'ही केवळ व्यासपीठाची रचना दाखवण्यासाठी तयार केलेली नमुना नोंद आहे; प्रत्यक्ष व्यवसाय नाही.',
      independentProviderNote:
        'चौकशी पाठवणे म्हणजे निश्चित बुकिंग नाही. प्रवासी थेट संबंधित स्वतंत्र सेवा पुरवठादाराशी व्यवहार करतात.',
      backToHome: 'मुख्यपृष्ठावर जा',
      share: 'शेअर करा',
      copyLink: 'लिंक कॉपी करा',
      copied: 'लिंक कॉपी झाली',
      whatsappShare: 'व्हॉट्सॲप',
      facebookShare: 'फेसबुक',
      menu: 'मेनू',
      close: 'बंद करा',
      languageLabel: 'भाषा निवडा',
    },
    destinationDetail: {
      introduction: 'ओळख आणि महत्त्व',
      location: 'स्थान',
      history: 'इतिहास आणि पार्श्वभूमी',
      attractions: 'प्रमुख आकर्षणे आणि स्थापत्य',
      howToReach: 'येथे कसे पोहोचाल',
      byRoad: 'रस्त्याने',
      byRail: 'रेल्वेने',
      byAir: 'विमानाने',
      distancesAndRoutes: 'अंदाजे अंतर आणि मार्ग',
      origin: 'सुरुवातीचे शहर',
      approxDistance: 'अंदाजे अंतर',
      route: 'प्रमुख मार्ग',
      bestTime: 'भेटीसाठी योग्य कालावधी',
      visitorInfo: 'प्रवाशांसाठी उपयुक्त माहिती',
      nearbyPlaces: 'जवळपासची ठिकाणे',
      relatedArticles: 'संबंधित प्रवास लेख',
      quickFacts: 'संक्षिप्त माहिती',
      districtLabel: 'जिल्हा',
      regionLabel: 'विभाग',
      categoryLabel: 'प्रकार',
      accuracyNote:
        'सूचना: दर्शन वेळा, वनविभाग किंवा पुरातत्व खात्याचे प्रवेश शुल्क आणि रस्त्यांची स्थिती ऋतूनुसार बदलू शकते. प्रवासापूर्वी स्थानिक फलक किंवा अधिकृत माहितीची खात्री करा.',
    },
    blogDetail: {
      linkedDestination: 'संबंधित पर्यटन स्थळ',
      visitDestinationGuide: 'स्थळाची संपूर्ण माहिती पहा',
      practicalChecklist: 'प्रवासापूर्वी लक्षात ठेवण्याजोग्या गोष्टी',
      relatedStories: 'इतर प्रवास लेख',
      marginNote: 'नोंद',
    },
    directory: {
      demoBannerTitle: 'नमुना व्यवसाय निर्देशिका (Demo Preview)',
      demoBannerBody:
        'भटकंती एक्सप्रेस सध्या माहिती आणि ब्लॉग निर्मितीच्या पहिल्या टप्प्यात आहे. खालील सर्व व्यवसाय, हॉटेल्स, पॅकेजेस आणि सेवा या केवळ भविष्यातील सदस्यत्व निर्देशिकेचे नमुने आहेत. कोणताही काल्पनिक व्यवसाय खरा म्हणून सादर केलेला नाही.',
      allBusinesses: 'सर्व नमुना नोंदी',
      hotelsResorts: 'हॉटेल्स आणि रिसॉर्ट्स',
      homestays: 'होमस्टे',
      tourPackages: 'टूर पॅकेजेस',
      taxiServices: 'टॅक्सी आणि प्रवास सेवा',
      restaurants: 'स्थानिक भोजनगृहे',
      enquiryTitle: 'व्यवसायाकडे चौकशी पाठवा (नमुना प्रक्रिया)',
      enquiryDisclaimer:
        'महत्त्वाचे: ही चौकशी म्हणजे बुकिंगची पुष्टी नाही. भटकंती एक्सप्रेस बुकिंग घेत नाही; तुम्ही थेट स्वतंत्र सेवा पुरवठादाराशी संवाद साधता.',
      submitEnquiry: 'चौकशी पाठवा',
      enquirySuccessTitle: 'नमुना चौकशी नोंदवली गेली',
      enquirySuccessBody:
        'भविष्यातील प्रणालीमध्ये ही माहिती थेट संबंधित व्यवसायाला आणि व्यासपीठाच्या लीड नोंदीत सुरक्षित ठेवली जाईल.',
      leadRecordTitle: 'लीड नोंद तपशील (प्रणाली नमुना)',
      sendAnother: 'दुसरी चौकशी पहा',
      whatsappPreview: 'व्हॉट्सॲप संवाद (नमुना)',
      callPreview: 'थेट कॉल (नमुना)',
      servicesOffered: 'उपलब्ध सेवा (नमुना)',
      tariffGuidance: 'दर माहिती',
      nameLabel: 'तुमचे नाव',
      phoneLabel: 'मोबाईल क्रमांक',
      emailLabel: 'ईमेल (पर्यायी)',
      monthLabel: 'अंदाजे प्रवास महिना',
      messageLabel: 'तुमची आवश्यकता किंवा प्रश्न',
    },
    listBusiness: {
      kicker: 'स्वतंत्र प्रवास व्यवसायांसाठी',
      title: 'भटकंती एक्सप्रेसवर तुमचा व्यवसाय नोंदवा',
      subtitle:
        'महाराष्ट्रातील हॉटेल्स, रिसॉर्ट्स, होमस्टे, टॅक्सी सेवा, भोजनगृहे आणि स्वतंत्र टूर ऑपरेटर्ससाठी निश्चित मासिक किंवा वार्षिक सदस्यत्व आधारित निर्देशिका.',
      modelTitle: 'आमची पारदर्शक व्यवसाय रचना',
      modelPoints: [
        'बुकिंगवर कोणतेही कमिशन नाही—केवळ निश्चित मासिक किंवा वार्षिक लिस्टिंग शुल्क.',
        'प्रत्येक व्यवसायासाठी स्वतंत्र ओळख पृष्ठ, छायाचित्र गॅलरी आणि थेट चौकशी फॉर्म.',
        'तुमच्या व्यवसायाच्या चौकशी (लीड्स) केवळ तुम्हालाच पाहता येतील.',
        'प्रवासी थेट तुमच्याशी संपर्क साधतात; भटकंती एक्सप्रेस मध्यस्थ किंवा एजंट नाही.',
      ],
      monthly: 'मासिक',
      yearly: 'वार्षिक',
      perMonth: '/ महिना',
      perYear: '/ वर्ष',
      recommended: 'लोकप्रिय योजना',
      enquirePlan: 'नोंदणीसाठी स्वारस्य नोंदवा',
      leadFlowTitle: 'चौकशी आणि लीड प्रवाह कसा काम करेल',
      leadFlowSteps: [
        'वाचक पर्यटन लेख किंवा निर्देशिकेतून व्यवसायाच्या पानावर येतो.',
        'वाचक थेट चौकशी फॉर्म भरतो किंवा व्हॉट्सॲप / कॉल पर्याय वापरतो.',
        'चौकशीची नोंद Lead ID, Source Page आणि UTM माहितीसह तयार होते.',
        'संबंधित व्यवसायाला थेट सूचना मिळते आणि ग्राहक त्यांच्याशी थेट व्यवहार करतो.',
      ],
      onboardingTitle: 'व्यवसाय नोंदणीसाठी प्राथमिक संपर्क',
      onboardingSubmit: 'माहिती पाठवा',
      onboardingSuccess: 'तुमची नोंदणी विनंती जतन केली आहे. पुढील टप्पा सुरू होताच आम्ही संपर्क साधू.',
      businessNameLabel: 'व्यवसायाचे नाव',
      categoryLabel: 'व्यवसाय प्रकार',
      cityLabel: 'शहर / जिल्हा',
      contactNameLabel: 'संपर्क व्यक्तीचे नाव',
      contactPhoneLabel: 'मोबाईल / व्हॉट्सॲप क्रमांक',
      notesLabel: 'व्यवसायाबद्दल थोडक्यात माहिती',
    },
    about: {
      kicker: 'भटकंती एक्सप्रेसची ओळख',
      title: 'महाराष्ट्राच्या प्रवास संस्कृतीसाठी विश्वासार्ह माहिती व्यासपीठ',
      intro:
        'भटकंती एक्सप्रेस हे महाराष्ट्रातील ऐतिहासिक किल्ले, मंदिरे, निसर्ग आणि स्थानिक वारशाबद्दल सोप्या, अचूक भाषेत माहिती देणारे स्वतंत्र डिजिटल व्यासपीठ आहे.',
      whatWeAreTitle: 'आम्ही काय करतो',
      whatWeAre: [
        'नाशिकपासून संपूर्ण महाराष्ट्रातील पर्यटन स्थळांची पडताळलेली, वाचनीय माहिती प्रकाशित करतो.',
        'मराठी, हिन्दी आणि इंग्रजी या तिन्ही भाषांमध्ये प्रवास मार्गदर्शक आणि ब्लॉग उपलब्ध करतो.',
        'भविष्यात स्वतंत्र स्थानिक हॉटेल्स, होमस्टे आणि प्रवास सेवांची पारदर्शक निर्देशिका तयार करत आहोत.',
      ],
      whatWeAreNotTitle: 'आम्ही काय करत नाही',
      whatWeAreNot: [
        'आम्ही ट्रॅव्हल एजन्सी किंवा टूर ऑपरेटर नाही.',
        'आम्ही वैयक्तिक प्रवास गाईड पुरवत नाही किंवा स्वतः सहली आयोजित करत नाही.',
        'आम्ही हॉटेल किंवा टूर बुकिंगवर कमिशन घेत नाही आणि बुकिंगची हमी देत नाही.',
      ],
      roadmapTitle: 'व्यासपीठाचे दोन टप्पे',
      phase1Title: 'टप्पा ०१ — माहिती आणि वाचक विश्वास',
      phase1Desc:
        'नाशिक आणि महाराष्ट्रातील निवडक ठिकाणांचे सखोल लेख, अस्सल छायाचित्रे, गुगल शोध (SEO) आणि इंस्टाग्रामद्वारे वाचकांपर्यंत अचूक माहिती पोहोचवणे.',
      phase2Title: 'टप्पा ०२ — स्वतंत्र व्यवसाय निर्देशिका',
      phase2Desc:
        'स्वतंत्र हॉटेल्स, रिसॉर्ट्स, होमस्टे, टॅक्सी सेवा आणि टूर ऑपरेटर्सना निश्चित सदस्यत्व शुल्कावर स्वतंत्र प्रोफाइल आणि थेट ग्राहक चौकशी सुविधा देणे.',
      editorialStandardsTitle: 'संपादकीय तत्त्वे',
      editorialStandards:
        'आम्ही कधीही काल्पनिक ऐतिहासिक दावे, बनावट प्रवेश शुल्क, खोट्या वेळा किंवा बनावट ग्राहक पुनरावलोकने (reviews) प्रकाशित करत नाही. जेथे स्थानिक वेळा बदलू शकतात, तेथे वाचकाला स्पष्ट सूचना दिली जाते.',
    },
    contact: {
      kicker: 'संपर्क',
      title: 'संपादकीय सूचना किंवा व्यवसाय चौकशीसाठी संपर्क साधा',
      subtitle:
        'एखाद्या ठिकाणाबद्दल दुरुस्ती सुचवायची असेल, लेखाबद्दल प्रतिक्रिया द्यायची असेल किंवा भविष्यातील व्यवसाय निर्देशिकेबद्दल माहिती हवी असेल, तर खालील फॉर्म भरा.',
      editorialNote:
        'कृपया लक्षात ठेवा: आम्ही टूर बुकिंग, हॉटेल आरक्षण किंवा वैयक्तिक प्रवास नियोजन सेवा देत नाही.',
      formTitle: 'संदेश पाठवा',
      topicLabel: 'विषय',
      topics: ['माहिती दुरुस्ती / सूचना', 'व्यवसाय निर्देशिका चौकशी', 'छायाचित्र / सहकार्य', 'सामान्य प्रश्न'],
      submit: 'संदेश पाठवा',
      successMessage: 'तुमचा संदेश प्राप्त झाला आहे. संपादकीय टीम लवकरच प्रतिसाद देईल.',
    },
    legal: {
      privacyTitle: 'गोपनीयता धोरण (Privacy Policy)',
      termsTitle: 'अटी, शर्ती आणि अस्वीकरण (Terms & Disclaimer)',
      lastUpdated: 'शेवटचे अद्यतन: डिसेंबर २०२६',
    },
    footer: {
      platformSummary:
        'महाराष्ट्रातील किल्ले, मंदिरे, सह्याद्री निसर्ग आणि स्थानिक प्रवास माहिती देणारे स्वतंत्र मराठी-हिन्दी-इंग्रजी व्यासपीठ.',
      notAgencyNotice:
        'भटकंती एक्सप्रेस ही ट्रॅव्हल एजन्सी, टूर ऑपरेटर किंवा बुकिंग सेवा नाही. सर्व व्यवसाय नोंदी स्वतंत्र सेवा पुरवठादारांच्या असतील.',
      exploreHeading: 'महाराष्ट्र एक्सप्लोर',
      directoryHeading: 'निर्देशिका (नमुना)',
      platformHeading: 'व्यासपीठ',
      privacy: 'गोपनीयता धोरण',
      terms: 'अटी व अस्वीकरण',
      copyright: '© २०२६ भटकंती एक्सप्रेस. सर्व हक्क राखीव.',
    },
  },
  hi: {
    brandName: 'भटकंती एक्सप्रेस',
    nav: {
      explore: 'महाराष्ट्र खोजें',
      destinations: 'पर्यटन स्थल',
      blog: 'यात्रा ब्लॉग',
      directory: 'व्यवसाय सूची',
      about: 'हमारे बारे में',
      home: 'मुख्य पृष्ठ',
      listBusiness: 'व्यवसाय जोड़ें',
      contact: 'संपर्क',
      hotelsResorts: 'होटल और रिसॉर्ट्स',
      tourPackages: 'टूर पैकेज (नमूना)',
      travelServices: 'यात्रा सेवाएं',
    },
    hero: {
      readGuide: 'पूरी जानकारी पढ़ें',
      prevSlide: 'पिछली तस्वीर',
      nextSlide: 'अगली तस्वीर',
      goToSlide: 'तस्वीर पर जाएं',
    },
    welcome: {
      kicker: 'महाराष्ट्र यात्रा सूचना और विरासत मंच',
      title: 'भटकंती एक्सप्रेस में आपका स्वागत है!',
      body1:
        'भटकंती एक्सप्रेस महाराष्ट्र के पर्यटन स्थलों, ऐतिहासिक विरासत और प्राकृतिक सौंदर्य को एक्सप्लोर करने का आपका यात्रा मंच है। यहाँ आपको पर्यटन स्थलों की जानकारी, Tours & Travels, Hotels, Restaurants, Camping और Adventure Services एक ही स्थान पर मिलेंगी। अपनी अगली यात्रा को आसान और यादगार बनाने के लिए भटकंती एक्सप्रेस के साथ महाराष्ट्र की सैर करें!',
      body2:
        'हम यात्रियों के लिए विश्वसनीय मार्गदर्शिका और भविष्य में स्वतंत्र स्थानीय व्यवसायों के लिए पारदर्शी खोज मंच तैयार कर रहे हैं।',
      disclaimerTitle: 'स्पष्ट सूचना',
      disclaimerText:
        'भटकंती एक्सप्रेस कोई ट्रैवल एजेंसी, टूर ऑपरेटर या बुकिंग सेवा नहीं है। हम स्वयं टूर आयोजित नहीं करते, गाइड उपलब्ध नहीं कराते और न ही बुकिंग कमीशन लेते हैं।',
      exploreCta: 'महाराष्ट्र एक्सप्लोर करें',
      aboutCta: 'मंच के बारे में जानें',
    },
    sections: {
      categoriesKicker: 'श्रेणी के अनुसार खोजें',
      categoriesTitle: 'महाराष्ट्र के विविध आयाम',
      featuredDestinationsKicker: 'प्रमुख स्थल',
      featuredDestinationsTitle: 'नाशिक जिला एक्सप्लोर करें',
      featuredDestinationsSubtitle:
        'नाशिक जिले के प्रसिद्ध पर्यटन स्थलों, प्राकृतिक दृश्यों और ऐतिहासिक विरासत को जानें।',
      viewAllDestinations: 'सभी स्थल देखें',
      regionsKicker: 'क्षेत्र के अनुसार महाराष्ट्र',
      regionsTitle: 'सात प्रदेश, सात पहचान',
      regionsSubtitle: 'मानचित्र या सूची से कोई भी क्षेत्र चुनें और वहाँ के प्रमुख स्थलों की जानकारी पढ़ें।',
      nashikKicker: 'नाशिक और आसपास',
      nashikTitle: 'नाशिक के लोकप्रिय पर्यटन स्थल',
      nashikSubtitle: 'रामकुंड, पंचवटी, कालाराम मंदिर, पांडवलेणी और गोदावरी क्षेत्र के नाशिक के प्रसिद्ध धार्मिक, ऐतिहासिक व प्राकृतिक पर्यटन स्थल।',
      blogsKicker: 'यात्रा लेखमाला',
      blogsTitle: 'प्रमुख यात्रा ब्लॉग और अनुभव',
      viewAllBlogs: 'सभी लेख पढ़ें',
      weekendKicker: 'वीकेंड भ्रमण',
      weekendTitle: 'सप्ताहांत के लिए उपयुक्त महाराष्ट्र के स्थल',
      weekendSubtitle: 'एक से दो दिन की शांत और सार्थक यात्रा के लिए चुनिंदा स्थान।',
      businessPreviewKicker: 'भविष्य की व्यवसाय निर्देशिका (नमूना दृश्य)',
      businessPreviewTitle: 'स्वतंत्र स्थानीय यात्रा व्यवसाय',
      businessPreviewSubtitle:
        'अगले चरण में महाराष्ट्र के होटल, होमस्टे, टैक्सी सेवाएं और टूर ऑपरेटर यहाँ अपनी स्वतंत्र प्रोफाइल सूचीबद्ध कर सकेंगे। नीचे दी गई प्रविष्टियाँ केवल नमूने हैं।',
      listYourBusinessCta: 'अपना व्यवसाय जोड़ें',
      viewDirectoryCta: 'नमूना निर्देशिका देखें',
      instagramKicker: 'इंस्टाग्राम से विस्तृत गाइड तक',
      instagramTitle: 'भटकंती एक्सप्रेस रील्स और यात्रा झलकियाँ',
      instagramSubtitle: 'इंस्टाग्राम रील्स में देखे गए स्थानों का पूरा इतिहास, मार्ग और व्यावहारिक जानकारी सीधे संबंधित लेख में पढ़ें।',
      followInstagram: '@bhatkanti.express देखें',
      readLinkedArticle: 'संबंधित गाइड पढ़ें',
    },
    common: {
      fromNashik: 'नाशिक से दूरी',
      km: 'किमी',
      minRead: 'मिनट पठन',
      exploreRegion: 'इस क्षेत्र को देखें',
      readArticle: 'लेख पढ़ें',
      viewDetails: 'विवरण देखें',
      all: 'सभी',
      searchPlaceholder: 'स्थान, जिला या श्रेणी खोजें...',
      resetFilters: 'फ़िल्टर हटाएं',
      noResults: 'इस चयन के लिए कोई परिणाम नहीं मिला।',
      demoLabel: 'नमूना प्रविष्टि (Demo Preview)',
      demoNotice: 'यह केवल मंच की संरचना दिखाने के लिए एक नमूना प्रविष्टि है; वास्तविक व्यवसाय नहीं।',
      independentProviderNote:
        'पूछताछ भेजना पक्की बुकिंग नहीं है। यात्री सीधे संबंधित स्वतंत्र सेवा प्रदाता के साथ संपर्क और लेन-देन करते हैं।',
      backToHome: 'मुख्य पृष्ठ पर लौटें',
      share: 'साझा करें',
      copyLink: 'लिंक कॉपी करें',
      copied: 'लिंक कॉपी हो गया',
      whatsappShare: 'व्हाट्सऐप',
      facebookShare: 'फेसबुक',
      menu: 'मेनू',
      close: 'बंद करें',
      languageLabel: 'भाषा चुनें',
    },
    destinationDetail: {
      introduction: 'परिचय और महत्व',
      location: 'स्थिति',
      history: 'इतिहास और सांस्कृतिक महत्व',
      attractions: 'प्रमुख आकर्षण और वास्तुकला',
      howToReach: 'यहाँ कैसे पहुँचें',
      byRoad: 'सड़क मार्ग',
      byRail: 'रेल मार्ग',
      byAir: 'हवाई मार्ग',
      distancesAndRoutes: 'अनुमानित दूरी और मार्ग',
      origin: 'प्रस्थान शहर',
      approxDistance: 'अनुमानित दूरी',
      route: 'मुख्य मार्ग',
      bestTime: 'घूमने का उपयुक्त समय',
      visitorInfo: 'यात्रियों के लिए व्यावहारिक जानकारी',
      nearbyPlaces: 'आसपास के स्थल',
      relatedArticles: 'संबंधित यात्रा लेख',
      quickFacts: 'संक्षिप्त विवरण',
      districtLabel: 'जिला',
      regionLabel: 'क्षेत्र',
      categoryLabel: 'श्रेणी',
      accuracyNote:
        'नोट: दर्शन समय, वन विभाग या पुरातत्व विभाग का प्रवेश शुल्क और सड़क की स्थिति समय व मौसम के अनुसार बदल सकती है। यात्रा से पहले स्थानीय सूचना की पुष्टि करें।',
    },
    blogDetail: {
      linkedDestination: 'संबंधित पर्यटन स्थल',
      visitDestinationGuide: 'स्थल की पूरी गाइड पढ़ें',
      practicalChecklist: 'यात्रा से पहले ध्यान रखने योग्य बातें',
      relatedStories: 'अन्य यात्रा लेख',
      marginNote: 'टिप्पणी',
    },
    directory: {
      demoBannerTitle: 'नमूना व्यवसाय निर्देशिका (Demo Preview)',
      demoBannerBody:
        'भटकंती एक्सप्रेस अभी यात्रा जानकारी और ब्लॉग प्रकाशन के प्रारंभिक चरण में है। नीचे दिखाए गए सभी होटल, पैकेज और सेवाएं केवल भविष्य की सदस्यता निर्देशिका के नमूने हैं।',
      allBusinesses: 'सभी नमूना सूचियाँ',
      hotelsResorts: 'होटल और रिसॉर्ट्स',
      homestays: 'होमस्टे',
      tourPackages: 'टूर पैकेज',
      taxiServices: 'टैक्सी और यात्रा सेवाएं',
      restaurants: 'स्थानीय भोजनालय',
      enquiryTitle: 'व्यवसाय को पूछताछ भेजें (नमूना प्रक्रिया)',
      enquiryDisclaimer:
        'ध्यान दें: यह पूछताछ बुकिंग की पुष्टि नहीं है। भटकंती एक्सप्रेस बुकिंग नहीं करता; आप सीधे स्वतंत्र सेवा प्रदाता से संवाद करते हैं।',
      submitEnquiry: 'पूछताछ भेजें',
      enquirySuccessTitle: 'नमूना पूछताछ दर्ज की गई',
      enquirySuccessBody:
        'भविष्य की प्रणाली में यह विवरण सीधे संबंधित व्यवसाय को भेजा जाएगा और मंच के लीड रिकॉर्ड में सुरक्षित रहेगा।',
      leadRecordTitle: 'लीड रिकॉर्ड विवरण (प्रणाली नमूना)',
      sendAnother: 'नई पूछताछ आजमाएं',
      whatsappPreview: 'व्हाट्सऐप संपर्क (नमूना)',
      callPreview: 'सीधा कॉल (नमूना)',
      servicesOffered: 'उपलब्ध सेवाएं (नमूना)',
      tariffGuidance: 'शुल्क मार्गदर्शन',
      nameLabel: 'आपका नाम',
      phoneLabel: 'मोबाइल नंबर',
      emailLabel: 'ईमेल (वैकल्पिक)',
      monthLabel: 'अनुमानित यात्रा माह',
      messageLabel: 'आपकी आवश्यकता या प्रश्न',
    },
    listBusiness: {
      kicker: 'स्वतंत्र यात्रा व्यवसायों के लिए',
      title: 'भटकंती एक्सप्रेस पर अपना व्यवसाय सूचीबद्ध करें',
      subtitle:
        'महाराष्ट्र के होटल, रिसॉर्ट्स, होमस्टे, टैक्सी सेवाओं, रेस्तरां और स्वतंत्र टूर ऑपरेटरों के लिए निश्चित मासिक/वार्षिक सदस्यता आधारित खोज मंच।',
      modelTitle: 'हमारा पारदर्शी व्यवसाय मॉडल',
      modelPoints: [
        'बुकिंग पर कोई कमीशन नहीं—केवल निश्चित मासिक या वार्षिक लिस्टिंग शुल्क।',
        'प्रत्येक व्यवसाय के लिए अलग प्रोफाइल पेज, फोटो गैलरी और सीधा पूछताछ फॉर्म।',
        'प्रत्येक व्यवसाय को केवल अपनी स्वयं की ग्राहक लीड्स दिखाई देंगी।',
        'ग्राहक सीधे आपसे संपर्क करते हैं; भटकंती एक्सप्रेस कोई बुकिंग एजेंट नहीं है।',
      ],
      monthly: 'मासिक',
      yearly: 'वार्षिक',
      perMonth: '/ माह',
      perYear: '/ वर्ष',
      recommended: 'अनुशंसित योजना',
      enquirePlan: 'सूचीबद्ध होने में रुचि दिखाएं',
      leadFlowTitle: 'लीड और पूछताछ प्रवाह कैसे काम करेगा',
      leadFlowSteps: [
        'यात्री किसी गंतव्य लेख या निर्देशिका से व्यवसाय के पृष्ठ पर पहुँचता है।',
        'यात्री पूछताछ फॉर्म भरता है या व्हाट्सऐप / कॉल विकल्प चुनता है।',
        'Lead ID, Source Page और UTM विवरण के साथ सुरक्षित रिकॉर्ड तैयार होता है।',
        'संबंधित व्यवसाय को सूचना मिलती है और ग्राहक सीधे सेवा प्रदाता से बात करता है।',
      ],
      onboardingTitle: 'व्यवसाय पंजीकरण हेतु प्रारंभिक संपर्क',
      onboardingSubmit: 'विवरण भेजें',
      onboardingSuccess: 'आपका अनुरोध दर्ज कर लिया गया है। निर्देशिका शुरू होने पर हमारी टीम आपसे संपर्क करेगी।',
      businessNameLabel: 'व्यवसाय का नाम',
      categoryLabel: 'व्यवसाय श्रेणी',
      cityLabel: 'शहर / जिला',
      contactNameLabel: 'संपर्क व्यक्ति का नाम',
      contactPhoneLabel: 'मोबाइल / व्हाट्सऐप नंबर',
      notesLabel: 'व्यवसाय का संक्षिप्त विवरण',
    },
    about: {
      kicker: 'भटकंती एक्सप्रेस के बारे में',
      title: 'महाराष्ट्र की यात्रा और विरासत के लिए समर्पित सूचना मंच',
      intro:
        'भटकंती एक्सप्रेस महाराष्ट्र के किलों, मंदिरों, सह्याद्रि प्रकृति और क्षेत्रीय स्थलों की विश्वसनीय जानकारी सरल भाषा में उपलब्ध कराने वाला स्वतंत्र मंच है।',
      whatWeAreTitle: 'हम क्या करते हैं',
      whatWeAre: [
        'नाशिक और संपूर्ण महाराष्ट्र के पर्यटन स्थलों की तथ्यात्मक मार्गदर्शिकाएँ प्रकाशित करते हैं।',
        'मराठी, हिन्दी और अंग्रेजी तीनों भाषाओं में संपूर्ण यात्रा लेख और गाइड प्रदान करते हैं।',
        'भविष्य में स्वतंत्र स्थानीय यात्रा व्यवसायों के लिए सदस्यता-आधारित निर्देशिका विकसित कर रहे हैं।',
      ],
      whatWeAreNotTitle: 'हम क्या नहीं हैं',
      whatWeAreNot: [
        'हम ट्रैवल एजेंसी या टूर ऑपरेटर नहीं हैं।',
        'हम व्यक्तिगत गाइड सेवा या स्वयं की यात्राएँ संचालित नहीं करते।',
        'हम बुकिंग कमीशन नहीं लेते और न ही किसी बुकिंग की गारंटी देते हैं।',
      ],
      roadmapTitle: 'मंच के दो चरण',
      phase1Title: 'चरण ०१ — प्रमाणिक सामग्री और पाठक विश्वास',
      phase1Desc:
        'नाशिक और महाराष्ट्र के प्रमुख स्थलों पर विस्तृत लेख, मौलिक फोटोग्राफी, गूगल SEO और इंस्टाग्राम के माध्यम से उपयोगी जानकारी पहुँचाना।',
      phase2Title: 'चरण ०२ — स्वतंत्र व्यवसाय निर्देशिका',
      phase2Desc:
        'स्वतंत्र होटल, रिसॉर्ट, होमस्टे, टैक्सी सेवाओं और टूर ऑपरेटरों को निश्चित सदस्यता शुल्क पर समर्पित पेज और ग्राहक पूछताछ सुविधा देना।',
      editorialStandardsTitle: 'संपादकीय मानक',
      editorialStandards:
        'हम कभी भी काल्पनिक ऐतिहासिक तथ्य, अनुमानित टिकट शुल्क, नकली समय या झूठी समीक्षाएँ नहीं लिखते। जहाँ स्थानीय नियम या समय बदलते हैं, वहाँ पाठक को स्पष्ट मार्गदर्शन दिया जाता है।',
    },
    contact: {
      kicker: 'संपर्क करें',
      title: 'संपादकीय सुझाव या व्यवसाय सूचीकरण के लिए संपर्क करें',
      subtitle:
        'किसी स्थान की जानकारी में सुधार सुझाने, लेख पर प्रतिक्रिया देने या भविष्य की व्यवसाय निर्देशिका के बारे में जानने के लिए संदेश भेजें।',
      editorialNote:
        'कृपया ध्यान दें: हम टूर बुकिंग, होटल आरक्षण या व्यक्तिगत यात्रा गाइड सेवा प्रदान नहीं करते।',
      formTitle: 'संदेश भेजें',
      topicLabel: 'विषय',
      topics: ['जानकारी सुधार / सुझाव', 'व्यवसाय सूचीकरण पूछताछ', 'फोटोग्राफी / सहयोग', 'सामान्य प्रश्न'],
      submit: 'संदेश भेजें',
      successMessage: 'आपका संदेश प्राप्त हो गया है। हमारी संपादकीय टीम शीघ्र उत्तर देगी।',
    },
    legal: {
      privacyTitle: 'गोपनीयता नीति (Privacy Policy)',
      termsTitle: 'नियम, शर्तें और अस्वीकरण (Terms & Disclaimer)',
      lastUpdated: 'अंतिम अद्यतन: दिसंबर 2026',
    },
    footer: {
      platformSummary:
        'महाराष्ट्र के दुर्ग, मंदिर, सह्याद्रि प्रकृति और स्थानीय यात्रा जानकारी के लिए स्वतंत्र मराठी, हिन्दी और अंग्रेजी मंच।',
      notAgencyNotice:
        'भटकंती एक्सप्रेस कोई ट्रैवल एजेंसी, टूर ऑपरेटर या बुकिंग सेवा नहीं है। सभी व्यवसाय प्रविष्टियाँ स्वतंत्र सेवा प्रदाताओं की होंगी।',
      exploreHeading: 'महाराष्ट्र खोजें',
      directoryHeading: 'निर्देशिका (नमूना)',
      platformHeading: 'मंच',
      privacy: 'गोपनीयता नीति',
      terms: 'नियम व अस्वीकरण',
      copyright: '© 2026 भटकंती एक्सप्रेस। सर्वाधिकार सुरक्षित।',
    },
  },
  en: {
    brandName: 'Bhatkanti Express',
    nav: {
      explore: 'Explore',
      destinations: 'Destinations',
      blog: 'Blog',
      directory: 'Directory',
      about: 'About',
      home: 'Home',
      listBusiness: 'List Business',
      contact: 'Contact',
      hotelsResorts: 'Hotels & Resorts',
      tourPackages: 'Tour Packages (Demo)',
      travelServices: 'Travel Services',
    },
    hero: {
      readGuide: 'Read full guide',
      prevSlide: 'Previous photograph',
      nextSlide: 'Next photograph',
      goToSlide: 'Go to slide',
    },
    welcome: {
      kicker: 'Maharashtra Travel Information & Heritage Platform',
      title: 'Welcome to Bhatkanti Express!',
      body1:
        'Bhatkanti Express is your travel discovery platform to explore Maharashtra’s tourist destinations, historical heritage, and scenic nature. Find destination guides alongside Tours & Travels, Hotels, Restaurants, Camping, and Adventure Services all in one place. Make your next journey simpler and more enjoyable by exploring Maharashtra with Bhatkanti Express!',
      body2:
        'As our readership grows, we are building a transparent directory where travelers can discover independent hotels, homestays, taxi operators, and tour services directly.',
      disclaimerTitle: 'Platform Role',
      disclaimerText:
        'Bhatkanti Express is not a travel agency, tour operator, or personal guide service. We do not organize tours, accept bookings, or charge booking commissions.',
      exploreCta: 'Explore Maharashtra',
      aboutCta: 'Read our vision',
    },
    sections: {
      categoriesKicker: 'Browse by Theme',
      categoriesTitle: 'Explore Maharashtra Categories',
      featuredDestinationsKicker: 'Editorial Selection',
      featuredDestinationsTitle: 'Explore Nashik District',
      featuredDestinationsSubtitle:
        'Explore famous tourist places, scenic destinations and historical heritage across Nashik district.',
      viewAllDestinations: 'All destinations',
      regionsKicker: 'Region-Wise Discovery',
      regionsTitle: 'Seven Regions of Maharashtra',
      regionsSubtitle: 'Select a region on the map or list to inspect its key heritage hubs and published guides.',
      nashikKicker: 'Initial Focus · Nashik District',
      nashikTitle: 'Popular Places in Nashik',
      nashikSubtitle: 'Explore Famous Places in Nashik — sacred Godavari ghats, historic temples, Pandavleni Caves, Muktidham, waterfalls, and scenic reservoirs.',
      blogsKicker: 'Travel Journal',
      blogsTitle: 'Featured Travel Blogs',
      viewAllBlogs: 'Read all stories',
      weekendKicker: 'Short Escapes',
      weekendTitle: 'Weekend Destinations in Maharashtra',
      weekendSubtitle: 'Well-paced 1 to 2 day journeys across Sahyadri hills, historic forts, and the Konkan coast.',
      businessPreviewKicker: 'Future Directory Architecture · Sample Preview',
      businessPreviewTitle: 'Independent Travel Businesses',
      businessPreviewSubtitle:
        'In our next phase, independent hotels, homestays, taxi operators, and tour providers will maintain subscription-based profiles here. Listings shown below are clearly marked demo samples.',
      listYourBusinessCta: 'List your business',
      viewDirectoryCta: 'Explore sample directory',
      instagramKicker: 'From Reels to Full Guides',
      instagramTitle: 'On Instagram with Bhatkanti Express',
      instagramSubtitle: 'Every Reel connects directly to its corresponding destination article with routes, history, and visitor notes.',
      followInstagram: 'Follow @bhatkanti.express',
      readLinkedArticle: 'Read destination guide',
    },
    common: {
      fromNashik: 'From Nashik',
      km: 'km',
      minRead: 'min read',
      exploreRegion: 'Explore region',
      readArticle: 'Read story',
      viewDetails: 'View guide',
      all: 'All',
      searchPlaceholder: 'Search destination, district, or theme...',
      resetFilters: 'Reset filters',
      noResults: 'No matching entries found for this filter.',
      demoLabel: 'Sample / Demo Listing',
      demoNotice: 'This is a demonstration profile illustrating the upcoming directory structure—not a real business.',
      independentProviderNote:
        'Submitting an enquiry is not a confirmed booking. Visitors communicate and transact directly with the independent service provider.',
      backToHome: 'Back to Home',
      share: 'Share',
      copyLink: 'Copy link',
      copied: 'Link copied',
      whatsappShare: 'WhatsApp',
      facebookShare: 'Facebook',
      menu: 'Menu',
      close: 'Close',
      languageLabel: 'Select language',
    },
    destinationDetail: {
      introduction: 'Introduction & Significance',
      location: 'Location',
      history: 'History & Heritage',
      attractions: 'Key Attractions & Architecture',
      howToReach: 'How to Reach',
      byRoad: 'By Road',
      byRail: 'By Rail',
      byAir: 'By Air',
      distancesAndRoutes: 'Verified Distances & Routes',
      origin: 'Starting Point',
      approxDistance: 'Approx. Distance',
      route: 'Primary Route',
      bestTime: 'Best Time to Visit',
      visitorInfo: 'Visitor Information',
      nearbyPlaces: 'Nearby Places',
      relatedArticles: 'Related Articles',
      quickFacts: 'Quick Reference',
      districtLabel: 'District',
      regionLabel: 'Region',
      categoryLabel: 'Category',
      accuracyNote:
        'Note: Darshan hours, forest sanctuary / ASI entry fees, and road conditions vary by season and festival dates. Verify locally before travelling.',
    },
    blogDetail: {
      linkedDestination: 'Featured Destination',
      visitDestinationGuide: 'Open full destination guide',
      practicalChecklist: 'Practical Notes Before You Go',
      relatedStories: 'More from the Journal',
      marginNote: 'Field Note',
    },
    directory: {
      demoBannerTitle: 'Sample Business Directory Preview',
      demoBannerBody:
        'Bhatkanti Express is currently in its content and audience-building stage. All hotels, tour packages, and travel service profiles shown below are clearly marked sample previews illustrating our upcoming subscription directory—never presented as genuine businesses.',
      allBusinesses: 'All Sample Listings',
      hotelsResorts: 'Hotels & Resorts',
      homestays: 'Homestays',
      tourPackages: 'Tour Packages',
      taxiServices: 'Taxi & Travel Services',
      restaurants: 'Local Restaurants',
      enquiryTitle: 'Send an Enquiry (Lead Flow Preview)',
      enquiryDisclaimer:
        'Important: An enquiry is not a confirmed booking. Bhatkanti Express does not sell tours or bookings—you deal directly with the independent provider.',
      submitEnquiry: 'Submit Enquiry',
      enquirySuccessTitle: 'Demo Enquiry Recorded',
      enquirySuccessBody:
        'In production, this enquiry notifies the listed business directly while logging a traceable lead record for platform attribution.',
      leadRecordTitle: 'Generated Lead Record (Architecture Preview)',
      sendAnother: 'Try another enquiry',
      whatsappPreview: 'WhatsApp Contact (Demo)',
      callPreview: 'Direct Call (Demo)',
      servicesOffered: 'Services Listed (Sample)',
      tariffGuidance: 'Tariff Note',
      nameLabel: 'Your Name',
      phoneLabel: 'Phone Number',
      emailLabel: 'Email (optional)',
      monthLabel: 'Preferred Travel Month',
      messageLabel: 'Your Enquiry Details',
    },
    listBusiness: {
      kicker: 'For Independent Travel Businesses',
      title: 'List Your Business on Bhatkanti Express',
      subtitle:
        'A transparent, fixed-subscription directory for Maharashtra hotels, resorts, homestays, taxi operators, restaurants, and independent tour providers.',
      modelTitle: 'How Our Listing Model Works',
      modelPoints: [
        'Fixed monthly or yearly listing subscriptions—zero booking commissions.',
        'Dedicated business profile page with cover photo, gallery, services, and direct enquiry form.',
        'Strict lead isolation: businesses only see enquiries generated for their own listing.',
        'Travelers deal directly with your business; Bhatkanti Express acts solely as a discovery platform.',
      ],
      monthly: 'Monthly',
      yearly: 'Yearly',
      perMonth: '/ month',
      perYear: '/ year',
      recommended: 'Recommended',
      enquirePlan: 'Register listing interest',
      leadFlowTitle: 'How Customer Enquiries Flow',
      leadFlowSteps: [
        'A visitor discovers your listing from a Maharashtra destination guide or directory search.',
        'They submit an enquiry or click your direct WhatsApp / Call contact.',
        'A structured lead record captures Lead ID, Business ID, Source Page, and UTM Source.',
        'Your business receives the enquiry directly and follows up independently with the traveler.',
      ],
      onboardingTitle: 'Register Early Business Interest',
      onboardingSubmit: 'Submit Interest',
      onboardingSuccess: 'Your business listing interest has been recorded. We will reach out when directory onboarding opens.',
      businessNameLabel: 'Business Name',
      categoryLabel: 'Business Category',
      cityLabel: 'City / District',
      contactNameLabel: 'Contact Person',
      contactPhoneLabel: 'Phone / WhatsApp Number',
      notesLabel: 'Brief description of your services',
    },
    about: {
      kicker: 'About Bhatkanti Express',
      title: 'An Independent Guide to Maharashtra Travel & Heritage',
      intro:
        'Bhatkanti Express was created to give travelers clear, respectful, and well-structured information about Maharashtra—starting from Nashik and growing across every region of the state.',
      whatWeAreTitle: 'What We Are',
      whatWeAre: [
        'A travel information and heritage blogging platform focused exclusively on Maharashtra.',
        'A trilingual resource offering complete articles and guides in Marathi, Hindi, and English.',
        'An upcoming independent business discovery directory powered by fixed subscription listings.',
      ],
      whatWeAreNotTitle: 'What We Are Not',
      whatWeAreNot: [
        'We are not a travel agency, tour operator, or personal travel guide service.',
        'We do not organize tours, hire vehicles, or manage hotel reservations on behalf of visitors.',
        'We do not collect booking commissions or invent reviews, timings, or fees.',
      ],
      roadmapTitle: 'Two-Stage Growth Roadmap',
      phase1Title: 'Stage 01 — Editorial Depth & Organic Trust',
      phase1Desc:
        'Publish authentic Maharashtra destination guides, original field photography, and helpful travel blogs driven by Google search and Instagram Reels.',
      phase2Title: 'Stage 02 — Independent Business Discovery',
      phase2Desc:
        'Onboard independent hotels, homestays, taxi services, restaurants, and tour providers onto fixed monthly or yearly listing plans with traceable enquiries.',
      editorialStandardsTitle: 'Editorial Integrity',
      editorialStandards:
        'We never fabricate historical claims, entry tickets, darshan timings, road distances, or customer reviews. Whenever local schedules vary by season, we note it transparently.',
    },
    contact: {
      kicker: 'Contact',
      title: 'Reach the Editorial & Platform Team',
      subtitle:
        'Share a factual correction for a destination guide, suggest a heritage site in Maharashtra, or enquire about future business listings.',
      editorialNote:
        'Please note: Bhatkanti Express does not process tour bookings, hotel reservations, or personal guide requests.',
      formTitle: 'Send a Message',
      topicLabel: 'Topic',
      topics: ['Destination Correction / Tip', 'Future Business Listing', 'Photography / Editorial', 'General Question'],
      submit: 'Send Message',
      successMessage: 'Thank you. Your message has been received by the Bhatkanti Express editorial desk.',
    },
    legal: {
      privacyTitle: 'Privacy Policy',
      termsTitle: 'Terms & Disclaimer',
      lastUpdated: 'Last updated: December 2026',
    },
    footer: {
      platformSummary:
        'Independent Maharashtra travel information, heritage blogging, and regional discovery platform in Marathi, Hindi, and English.',
      notAgencyNotice:
        'Bhatkanti Express is not a travel agency, tour operator, or booking platform. Listed businesses operate independently.',
      exploreHeading: 'Explore Maharashtra',
      directoryHeading: 'Directory (Preview)',
      platformHeading: 'Platform',
      privacy: 'Privacy Policy',
      terms: 'Terms & Disclaimer',
      copyright: '© 2026 Bhatkanti Express. All rights reserved.',
    },
  },
};
