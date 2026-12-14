import { IMAGES } from './images';
import type { BlogArticle } from '../types/content';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'panchavati-dawn-walk-nashik',
    title: {
      mr: 'गोदावरीच्या काठावरील पहाट: पंचवटीत पायी फिरण्याचा अनुभव',
      hi: 'गोदावरी तट पर एक शांत सुबह: पंचवटी की पैदल विरासत यात्रा',
      en: 'A Dawn Walk Through Panchavati: Stone Ghats and Living Heritage on the Godavari',
    },
    deck: {
      mr: 'गर्दी वाढण्याआधी पहाटेच्या सौम्य प्रकाशात रामकुंड, काळाराम मंदिर आणि जुन्या नाशिकच्या दगडी गल्ल्यांमधून केलेली शांत फेरफटका.',
      hi: 'भीड़ बढ़ने से पहले प्रातःकाल के शांत प्रकाश में रामकुंड, कालाराम मंदिर और पुराने नाशिक की गलियों का अनुभव।',
      en: 'Before daytime traffic fills old Nashik, an early-morning walk links Ramkund, Kalaram Mandir, and centuries of living riverfront architecture.',
    },
    category: 'temples-heritage',
    region: 'north-maharashtra',
    coverImage: IMAGES.panchavatiGhats,
    publishedDate: '2026-11-18',
    readTimeMinutes: 5,
    featured: true,
    relatedDestinationSlug: 'panchavati-nashik',
    sections: [
      {
        heading: {
          mr: 'सूर्योदयापूर्वीचा रामकुंड आणि गोदावरी घाट',
          hi: 'सूर्योदय से पूर्व रामकुंड और गोदावरी घाट',
          en: 'First Light Along Ramkund and the Basalt Steps',
        },
        body: {
          mr: 'पंचवटीचा खरा चेहरा समजून घ्यायचा असेल, तर सकाळी सहा ते आठ या वेळेत गोदावरीच्या काठावर चालणे सर्वात योग्य ठरते. काळ्या पाषाणातील दगडी पायऱ्या, पाण्यावर पडलेली मंदिरांच्या शिखरांची सावली आणि घंटानाद यामुळे शहराच्या मध्यभागी असूनही एक वेगळीच शांतता जाणवते. गाडी निमाणी किंवा होळकर पुलाजवळ पार्क करून येथून पुढे पायीच निघावे.',
          hi: 'पंचवटी का वास्तविक सौंदर्य महसूस करने के लिए सुबह छह से आठ बजे के बीच गोदावरी के घाटों पर टहलना सबसे अच्छा अनुभव देता है। काले पत्थर की सीढ़ियाँ, पानी में झिलमिलाते मंदिर शिखर और सुबह की आरती का शांत वातावरण मन को सुकून देता है।',
          en: 'To experience Panchavati without rush, arrive between 6:00 and 8:00 AM. Basalt temple spires reflect steadily across the still river surface while flower sellers arrange marigolds along the steps. Leave vehicles near Nimani or designated parking lots—these centuries-old lanes are best explored on foot.',
        },
        marginNote: {
          mr: 'सकाळी लवकर आल्यास अरुंद गल्ल्यांमध्ये वाहनांची कोंडी टळते आणि घाटावरील स्वच्छ प्रकाश छायाचित्रणासाठी उत्तम असतो.',
          hi: 'सुबह जल्दी पहुँचने से संकरी गलियों में भीड़ नहीं मिलती और फोटोग्राफी के लिए प्राकृतिक रोशनी उत्तम रहती है।',
          en: 'Early arrival avoids narrow-lane congestion and gives soft golden reflections along the Godavari.',
        },
      },
      {
        heading: {
          mr: 'काळाराम मंदिर आणि १८व्या शतकातील पाषाण शिल्पकला',
          hi: 'कालाराम मंदिर और १८वीं शताब्दी का पाषाण स्थापत्य',
          en: 'Kalaram Mandir: Black Basalt Geometry & Social History',
        },
        body: {
          mr: 'घाटावरून काही मिनिटे आत गेल्यावर काळ्या दगडात उभारलेले भव्य काळाराम मंदिर लागते. मंदिराचे प्रशस्त प्रांगण, कमानीदार ओवऱ्या आणि उंच शिखर पाहताना तत्कालीन कारागिरांच्या कौशल्याची जाणीव होते. धार्मिक श्रद्धेसोबतच १९३० च्या सामाजिक समता सत्याग्रहाचा ऐतिहासिक संदर्भ या स्थळाला महाराष्ट्राच्या आधुनिक इतिहासात विशेष स्थान देतो.',
          hi: 'घाट से कुछ मिनट पैदल चलकर १८वीं शताब्दी का प्रसिद्ध कालाराम मंदिर आता है। इसका विशाल काला पाषाण प्रांगण और नक्काशीदार स्तंभ मराठा कालीन स्थापत्य को दर्शाते हैं। १९३० के ऐतिहासिक मंदिर प्रवेश सत्याग्रह से जुड़ा होने के कारण इसका सामाजिक महत्व भी अत्यंत गहरा है।',
          en: 'A short stroll inland leads into the walled courtyard of Kalaram Mandir. Built of finely dressed black basalt in the 18th century, the temple balances devotional serenity with monumental historical memory—standing as the site of the 1930 Temple Entry Satyagraha led by Dr. B. R. Ambedkar.',
        },
      },
      {
        heading: {
          mr: 'सीता गुंफा आणि कपालेश्वर महादेव',
          hi: 'सीता गुफा और कपालेश्वर महादेव मंदिर',
          en: 'Closing the Loop at Sita Gufa and Kapaleshwar',
        },
        body: {
          mr: 'काळाराम मंदिराजवळच पाच जुन्या वडांच्या सावलीत सीता गुंफा आहे, ज्यात अरुंद दगडी पायऱ्यांनी खाली उतरावे लागते. त्यानंतर पुन्हा गोदावरीच्या दिशेने येताना कपालेश्वर महादेव मंदिरात नंदी का नाही याची स्थानिक परंपरा ऐकायला मिळते. दोन ते तीन तासांत संपूर्ण पंचवटी शांतपणे पाहून होते.',
          hi: 'कालाराम मंदिर के पास ही पांच प्राचीन वटवृक्षों की छाया में सीता गुफा स्थित है। इसके बाद कपालेश्वर महादेव मंदिर के दर्शन कर आप दो से तीन घंटे में पंचवटी का मुख्य विरासत भ्रमण आराम से पूरा कर सकते हैं।',
          en: 'Steps away beneath five spreading banyan trees lies Sita Gufa, reached via narrow stone steps. Walking back toward the river brings you to Kapaleshwar Mahadev—notable across Maharashtra for having no Nandi bull seated before the sanctum. Together, the circuit takes a relaxed two to three hours.',
        },
      },
    ],
    practicalChecklist: [
      { mr: 'सकाळी लवकर (६:३० ते ९:००) पायी फेरफटका सुरू करावा.', hi: 'सुबह ६:३० से ९:०० के बीच पैदल भ्रमण प्रारंभ करें।', en: 'Start walking early (6:30–9:00 AM) before midday warmth and lane traffic.' },
      { mr: 'सोयीस्कर चप्पल किंवा सँडल वापरावी, कारण अनेक मंदिरांत बाहेर पादत्राणे काढावी लागतात.', hi: 'आरामदायक फुटवियर पहनें क्योंकि कई मंदिरों में इन्हें उतारना पड़ता है।', en: 'Wear easy-to-remove footwear for visiting multiple shrines.' },
      { mr: 'गोदावरीच्या पाण्यात प्लास्टिक किंवा कचरा टाकू नये.', hi: 'गोदावरी नदी और घाटों की स्वच्छता बनाए रखें।', en: 'Keep the river ghats plastic-free and follow seasonal water-level advisories.' },
    ],
  },
  {
    slug: 'gondeshwar-temple-hemadpanthi-sinnar',
    title: {
      mr: 'सिन्नरचे गोंदेश्वर मंदिर: ११व्या शतकातील हेमाडपंथी स्थापत्याची ओळख',
      hi: 'सिन्नर का गोंदेश्वर मंदिर: ११वीं शताब्दी की यादवकालीन पाषाण कला',
      en: 'Reading Stone at Gondeshwar Temple: Sinnar’s 11th-Century Panchayatan Masterpiece',
    },
    deck: {
      mr: 'नाशिक-पुणे महामार्गापासून काही मिनिटांच्या अंतरावर असलेले हे यादवकालीन शिवमंदिर शांतपणे कसे पहावे आणि त्याच्या स्थापत्यातील बारकावे कोणते?',
      hi: 'नाशिक-पुणे राजमार्ग से कुछ ही दूरी पर स्थित इस प्राचीन पंचायतन मंदिर की वास्तुकला को करीब से समझें।',
      en: 'Just off the Nashik–Pune highway stands one of Maharashtra’s best-preserved medieval stone complexes—here is what to look for in its carvings and layout.',
    },
    category: 'caves-architecture',
    region: 'north-maharashtra',
    coverImage: IMAGES.gondeshwarTemple,
    publishedDate: '2026-11-09',
    readTimeMinutes: 6,
    featured: true,
    relatedDestinationSlug: 'gondeshwar-temple-sinnar',
    sections: [
      {
        heading: {
          mr: 'पंचायतन रचना म्हणजे काय?',
          hi: 'पंचायतन मंदिर शैली की विशेषता',
          en: 'Understanding the Five-Shrine Panchayatan Plan',
        },
        body: {
          mr: 'गोंदेश्वर मंदिराच्या भव्य दगडी प्रांगणात पाऊल ठेवताच त्याची प्रमाणबद्ध रचना लगेच लक्ष वेधून घेते. एका उंच दगडी जगतीवर मध्यभागी मुख्य शिवमंदिर उभे असून त्याच्या चारही कोपऱ्यांवर सूर्य, विष्णू, पार्वती आणि गणेश यांची चार लहान मंदिरे आहेत. ही संपूर्ण पंचायतन रचना आजही इतक्या सुस्थितीत पाहता येणे महाराष्ट्रात दुर्मीळ आहे.',
          hi: 'गोंदेश्वर मंदिर के विशाल पत्थर के प्रांगण में प्रवेश करते ही इसका अनुपात और संतुलन प्रभावित करता है। ऊँचे चबूतरे के केंद्र में मुख्य शिवालय और चारों कोनों पर चार उपमंदिर इसे पूर्ण पंचायतन रूप देते हैं।',
          en: 'Stepping through the stone gateway at Gondeshwar reveals an unusually intact medieval ensemble. Set atop a broad stone platform, the tall central Shiva temple is balanced symmetrically by four corner shrines dedicated to Surya, Vishnu, Parvati, and Ganesha.',
        },
        marginNote: {
          mr: 'सिन्नरला आल्यास गोंदेश्वरसोबतच गावातील प्राचीन ऐश्वर्येश्वर मंदिर पाहण्यासाठी अतिरिक्त ३० मिनिटे ठेवावीत.',
          hi: 'सिन्नर आने पर निकटवर्ती ऐश्वर्येश्वर मंदिर देखने के लिए ३० मिनट अतिरिक्त रखें।',
          en: 'Set aside an extra 30 minutes in Sinnar to also visit the nearby Aeshwareshwar shrine.',
        },
      },
      {
        heading: {
          mr: 'भूमिज शिखर आणि दगडी शिल्पपट्टिका',
          hi: 'भूमिज शिखर और महाकाव्यों की नक्काशी',
          en: 'Bhumija Spire & Narrative Basalt Friezes',
        },
        body: {
          mr: 'मुख्य मंदिराच्या बाहेरील भिंतींवर बारकाईने पाहिल्यास रामायण आणि महाभारतातील प्रसंग, संगीतकार, नर्तिका व भौमितिक आकृत्या कोरलेल्या दिसतात. दगड एकमेकांत अचूक बसवून सांधलेले असल्याने शतकांनंतरही या वास्तूचा डौल टिकून आहे. दुपारी ३:३० नंतर तिरप्या सूर्यप्रकाशात या शिल्पांमधील खोली अधिक स्पष्ट दिसते.',
          hi: 'मुख्य मंदिर की बाहरी दीवारों पर रामायण और महाभारत के प्रसंग सूक्ष्मता से उकेरे गए हैं। अपराह्न के तिरछे सूर्यप्रकाश में इन पाषाण शिल्पों की गहराई और सौंदर्य स्पष्ट उभरता है।',
          en: 'Walk slowly around the outer plinth to trace sculpted panels from the Ramayana and Mahabharata alongside floral moldings and musicians. Visit after 3:30 PM when angled afternoon sunlight casts crisp shadows across the weathered basalt reliefs.',
        },
      },
    ],
    practicalChecklist: [
      { mr: 'नाशिकहून सिन्नर अंतर सुमारे ३० किमी (४५ मिनिटे प्रवास).', hi: 'नाशिक से सिन्नर लगभग ३० किमी (४५ मिनट की दूरी)।', en: '30 km (~45 min) southeast of Nashik on NH 60.' },
      { mr: 'संरक्षित स्मारक असल्याने कोरीव शिल्पांना स्पर्श करू नये.', hi: 'संरक्षित ASI स्मारक की गरिमा और स्वच्छता बनाए रखें।', en: 'Respect ASI monument rules—avoid touching delicate carvings.' },
      { mr: 'सिन्नर व नांदूर मधमेश्वर ही दोन्ही ठिकाणे एकाच दिवसाच्या सहलीत पाहता येतात.', hi: 'सिन्नर और नांदूर मधमेश्वर को एक दिन की यात्रा में जोड़ा जा सकता है।', en: 'Easily combined with Nandur Madhmeshwar (~32 km away) in a single day trip.' },
    ],
  },
  {
    slug: 'nandur-madhmeshwar-birdwatching-guide',
    title: {
      mr: 'नांदूर मधमेश्वर: महाराष्ट्राच्या पहिल्या रामसर पाणथळावरील हिवाळी सकाळ',
      hi: 'नांदूर मधमेश्वर: महाराष्ट्र की पहली रामसर आर्द्रभूमि पर पक्षी अवलोकन गाइड',
      en: 'Winter Mornings at Nandur Madhmeshwar: A Practical Guide to Maharashtra’s First Ramsar Wetland',
    },
    deck: {
      mr: 'नोव्हेंबर ते फेब्रुवारीदरम्यान गोदावरी-कादवा संगमावर येणारे स्थलांतरित पक्षी, योग्य वेळ आणि निसर्ग संवर्धनाची जबाबदारी.',
      hi: 'नवंबर से फरवरी के बीच गोदावरी-कादवा संगम पर आने वाले प्रवासी पक्षियों को देखने का सही समय और व्यावहारिक तैयारी।',
      en: 'When to arrive, what to carry, and how to observe migratory waterbirds responsibly at the Godavari–Kadwa wetland.',
    },
    category: 'wildlife',
    region: 'north-maharashtra',
    coverImage: IMAGES.nandurMadhmeshwar,
    publishedDate: '2026-10-28',
    readTimeMinutes: 5,
    featured: true,
    relatedDestinationSlug: 'nandur-madhmeshwar-bird-sanctuary',
    sections: [
      {
        heading: {
          mr: 'पहाटेची वेळ का महत्त्वाची आहे?',
          hi: 'प्रातःकाल का समय क्यों सबसे उपयुक्त है?',
          en: 'Why Dawn Changes Everything on the Wetland',
        },
        body: {
          mr: 'नाशिकपासून सुमारे ४५ किमी अंतरावरील निफाड तालुक्यात पोहोचण्यासाठी सकाळी लवकर निघणे गरजेचे असते. सूर्योदयानंतर पाण्यावर धुक्याची हलकी चादर असते आणि याच वेळेत करकोचे, बगळे, स्पूनबिल व बदके खाद्याच्या शोधात उथळ पाण्यात सक्रिय दिसतात. दुपार जसजशी वाढते, तसतसे पक्षी सावलीच्या झाडांमध्ये विसावतात.',
          hi: 'नाशिक से लगभग ४५ किमी दूर स्थित इस अभयारण्य में सूर्योदय के ठीक बाद पहुँचने पर शांत पानी में बगुले, सारस, स्पूनबिल और विभिन्न जलपक्षी सक्रिय दिखाई देते हैं। धूप बढ़ने पर पक्षी घनी झाड़ियों में चले जाते हैं।',
          en: 'Depart Nashik early so you reach the watchtowers near sunrise. As mist lifts off the shallow weir basin, storks, herons, ibises, and winter ducks feed actively along the reeds. By late morning, bird activity slows noticeably under warmer light.',
        },
      },
      {
        heading: {
          mr: 'जबाबदार पक्षी निरीक्षणाचे साधे नियम',
          hi: 'जिम्मेदार पक्षी अवलोकन के सरल नियम',
          en: 'Quiet Habits for Responsible Birdwatching',
        },
        body: {
          mr: 'हे कोणतेही मनोरंजन उद्यान नसून संवेदनशील रामसर पाणथळ परिसंस्था आहे. फिकट हिरवे, राखाडी किंवा मातकट रंगाचे कपडे परिधान करावेत, मोबाईल सायलेंट ठेवावा आणि पक्ष्यांच्या जवळ जाण्याचा प्रयत्न न करता वॉचटावरवरून दुर्बिणीने निरीक्षण करावे.',
          hi: 'यह एक संवेदनशील रामसर आर्द्रभूमि है। हल्के प्राकृतिक रंगों के कपड़े पहनें, आवाज़ न करें और निर्धारित वॉचटावर से दूरबीन द्वारा पक्षियों का अवलोकन करें।',
          en: 'Remember that Nandur Madhmeshwar is a sensitive Ramsar wetland, not a picnic lawn. Wear muted natural colors, silence phones, stay on designated forest paths and watchtowers, and let binoculars bridge the distance.',
        },
      },
    ],
    practicalChecklist: [
      { mr: 'नोव्हेंबर ते फेब्रुवारी हा सर्वोत्तम कालावधी.', hi: 'नवंबर से फरवरी सर्वोत्तम मौसम।', en: 'Best visited between November and February.' },
      { mr: 'दुर्बीण, टोपी, पाण्याची बाटली आणि शांत वर्तन.', hi: 'दूरबीन, पानी की बोतल और हल्के रंग के कपड़े साथ रखें।', en: 'Carry binoculars, drinking water, and muted clothing.' },
      { mr: 'प्रवेश व कॅमेरा शुल्क वनविभागाच्या गेटवर तपासावे.', hi: 'प्रवेश शुल्क और समय वन विभाग गेट पर जाँचें।', en: 'Confirm current Forest Department entry and camera fees at the gate.' },
    ],
  },
  {
    slug: 'igatpuri-myanmar-gate-monsoon-guide',
    title: {
      mr: 'इगतपुरी आणि म्यानमार गेट: सह्याद्रीतील पावसाळी प्रवासाची योग्य माहिती',
      hi: 'इगतपुरी और म्यांमार गेट: मानसून यात्रा की शांत और व्यावहारिक गाइड',
      en: 'Monsoon Mist in Igatpuri: Visiting Myanmar Gate & the Sahyadri Passes Thoughtfully',
    },
    deck: {
      mr: 'धुक्याने वेढलेला कसारा घाट, धम्मगिरी केंद्राचे शांत नियम आणि इगतपुरी परिसरात एक दिवसाचा प्रवास कसा नियोजित करावा.',
      hi: 'कसारा घाट की हरियाली, धम्मगिरि ध्यान केंद्र की मर्यादाएँ और इगतपुरी भ्रमण की सटीक योजना।',
      en: 'Navigating Kasara Ghat clouds, respecting Dhammagiri’s silent meditation etiquette, and planning a relaxed day trip from Nashik or Mumbai.',
    },
    category: 'sahyadri-nature',
    region: 'north-maharashtra',
    coverImage: IMAGES.myanmarGate,
    publishedDate: '2026-10-14',
    readTimeMinutes: 4,
    featured: false,
    relatedDestinationSlug: 'myanmar-gate-igatpuri',
    sections: [
      {
        heading: {
          mr: 'धम्मगिरी आणि म्यानमार गेटचा आदर राखा',
          hi: 'धम्मगिरि ध्यान केंद्र के शांत नियमों का सम्मान करें',
          en: 'Understanding Dhammagiri Before You Arrive',
        },
        body: {
          mr: 'अनेक प्रवासी समाजमाध्यमांवर म्यानमार गेटचे सुंदर छायाचित्र पाहून इगतपुरीला येतात, परंतु हे केवळ पर्यटन स्थळ नसून आंतरराष्ट्रीय विपश्यना ध्यान केंद्राचे प्रवेशद्वार आहे हे लक्षात ठेवणे आवश्यक आहे. गेटजवळ शांतता पाळणे आणि प्रवेशाच्या मर्यादांचा आदर करणे प्रत्येक प्रवाशाची जबाबदारी आहे.',
          hi: 'सोशल मीडिया पर म्यांमार गेट की तस्वीरें देखकर अनेक यात्री यहाँ आते हैं, लेकिन यह ध्यान रखना आवश्यक है कि धम्मगिरि एक सक्रिय विपश्यना ध्यान केंद्र है। शांत व्यवहार और नियमों का पालन अनिवार्य है।',
          en: 'Many travelers discover Myanmar Gate through monsoon photographs, yet it is essential to arrive with the right context: Dhammagiri is an active Vipassana meditation center. Keep voices low near the gateway and honor restricted inner zones set aside for meditating students.',
        },
      },
      {
        heading: {
          mr: 'पावसाळ्यातील सुरक्षित प्रवास',
          hi: 'मानसून में सुरक्षित सड़क व रेल यात्रा',
          en: 'Safe Monsoon Driving & Rail Convenience',
        },
        body: {
          mr: 'जुलै ते सप्टेंबरदरम्यान इगतपुरीत दाट धुके व मुसळधार पाऊस असतो. कसारा घाटात गाडी सावकाश चालवावी किंवा मध्य रेल्वेने थेट इगतपुरी स्थानकावर उतरून स्थानिक रिक्षाने प्रवास करणे अधिक आरामदायी ठरते.',
          hi: 'जुलाई से सितंबर के बीच यहाँ घना कोहरा और भारी वर्षा होती है। कसारा घाट में सावधानी से वाहन चलाएँ अथवा मध्य रेलवे की ट्रेन से सीधे इगतपुरी स्टेशन पहुँचें।',
          en: 'Heavy rain and dense fog drape Kasara Ghat between July and September. Drive cautiously with headlights on, or take the Central Railway directly into Igatpuri station—just 2 km from Myanmar Gate.',
        },
      },
    ],
    practicalChecklist: [
      { mr: 'धम्मगिरी परिसरात मोठ्या आवाजात बोलणे किंवा संगीत लावणे टाळावे.', hi: 'धम्मगिरि के आसपास पूर्ण शांति बनाए रखें।', en: 'Observe complete quiet near Dhammagiri Academy.' },
      { mr: 'पावसाळ्यात रेनकोट व घसरण न होणारे बूट सोबत ठेवावेत.', hi: 'मानसून में रेनकोट और मजबूत ग्रिप वाले जूते रखें।', en: 'Pack rainwear and gripping footwear during monsoon.' },
    ],
  },
  {
    slug: 'anjaneri-trimbakeshwar-weekend-guide',
    title: {
      mr: 'अंजनेरी आणि त्र्यंबकेश्वर: नाशिकजवळील परिपूर्ण एक दिवसीय आराखडा',
      hi: 'अंजनेरी और त्र्यंबकेश्वर: नाशिक के पास एक दिन की संतुलित यात्रा योजना',
      en: 'Anjaneri to Trimbakeshwar: Structuring a Balanced Heritage & Hill Day from Nashik',
    },
    deck: {
      mr: 'सकाळची अंजनेरी चढाई आणि दुपारचे त्र्यंबकेश्वर ज्योतिर्लिंग व कुशावर्त तीर्थ दर्शन—वेळ, अंतर आणि व्यावहारिक नियोजन.',
      hi: 'सुबह अंजनेरी पर्वत की चढ़ाई और दोपहर में त्र्यंबकेश्वर ज्योतिर्लिंग दर्शन की व्यावहारिक समय-सारणी।',
      en: 'Pairing a crisp morning ascent of Anjaneri Hills with an unhurried afternoon visit to Trimbakeshwar Jyotirlinga and Kushavarta Kund.',
    },
    category: 'weekend-getaways',
    region: 'north-maharashtra',
    coverImage: IMAGES.anjaneriPlateau,
    publishedDate: '2026-09-29',
    readTimeMinutes: 5,
    featured: false,
    relatedDestinationSlug: 'anjaneri-hills-nashik',
    sections: [
      {
        heading: {
          mr: 'सकाळी अंजनेरी का निवडावे?',
          hi: 'सुबह अंजनेरी चढ़ाई क्यों बेहतर है?',
          en: 'Start Early on the Anjaneri Steps',
        },
        body: {
          mr: 'अंजनेरी आणि त्र्यंबकेश्वर ही दोन्ही ठिकाणे नाशिक-त्र्यंबक रस्त्यावर केवळ ८ किमीच्या अंतरावर आहेत. सकाळी ६:३०–७:०० च्या सुमारास अंजनेरी पायथ्याशी पोहोचल्यास ऊन वाढण्याआधीच जैन लेणी, पठार आणि अंजनी माता मंदिराची चढाई आरामात पूर्ण होते.',
          hi: 'अंजनेरी और त्र्यंबकेश्वर एक ही सड़क पर केवल ८ किमी के अंतर पर स्थित हैं। सुबह जल्दी अंजनेरी की चढ़ाई शुरू करने से धूप तेज होने से पहले पठार और मंदिर भ्रमण सहजता से पूरा हो जाता है।',
          en: 'Because Anjaneri and Trimbakeshwar sit just 8 km apart on the same highway, they pair effortlessly. Starting up Anjaneri around 6:30–7:00 AM keeps the climb cool and gives clear morning views across the Trimbak range.',
        },
      },
      {
        heading: {
          mr: 'दुपारी त्र्यंबकेश्वर दर्शन आणि कुशावर्त तीर्थ',
          hi: 'दोपहर में त्र्यंबकेश्वर और कुशावर्त तीर्थ',
          en: 'Afternoon Heritage at Trimbakeshwar Town',
        },
        body: {
          mr: 'अंजनेरीहून खाली उतरून स्थानिक जेवण घेतल्यानंतर केवळ १५ मिनिटांत त्र्यंबक गावात पोहोचता येते. सोमवार किंवा श्रावणात दर्शन रांगेला अधिक वेळ लागू शकतो, त्यामुळे आठवड्यातील इतर दिवशी भेट देणे अधिक निवांत ठरते.',
          hi: 'अंजनेरी से उतरकर भोजन के बाद १५ मिनट में त्र्यंबकेश्वर पहुँचा जा सकता है। सोमवार या पर्वों पर भीड़ अधिक रहती है, अतः सामान्य दिनों में यात्रा अधिक सुगम रहती है।',
          en: 'After descending Anjaneri for lunch, Trimbak is a quick 15-minute drive west. Visit Kushavarta Kund and allow flexible time for temple darshan queues, especially on Mondays and festival days.',
        },
      },
    ],
    practicalChecklist: [
      { mr: 'नाशिक ते अंजनेरी २० किमी, पुढे त्र्यंबकेश्वर ८ किमी.', hi: 'नाशिक से अंजनेरी २० किमी और आगे त्र्यंबकेश्वर ८ किमी।', en: '20 km from Nashik to Anjaneri, plus 8 km onward to Trimbakeshwar.' },
      { mr: 'अंजनेरी वनक्षेत्रात प्लास्टिक कचरा करू नये व माकडांपासून सावध राहावे.', hi: 'अंजनेरी में प्लास्टिक न फैलाएँ और बंदरों से सावधान रहें।', en: 'Pack out all waste on Anjaneri and keep snacks tucked inside backpacks.' },
    ],
  },
  {
    slug: 'phalke-smarak-pandavleni-nashik-trail',
    title: {
      mr: 'दादासाहेब फाळके स्मारक आणि पांडवलेणी: नाशिकमधील दोन हजार वर्षांचा प्रवास',
      hi: 'दादासाहेब फाल्के स्मारक और पांडवलेणी: प्राचीन गुफाओं से भारतीय सिनेमा तक',
      en: 'From Ancient Buddhist Caves to Early Cinema: Pandavleni & Dadasaheb Phalke Smarak',
    },
    deck: {
      mr: 'एकाच डोंगराच्या कुशीत वसलेला प्राचीन त्रिरश्मी लेण्यांचा वारसा आणि आधुनिक भारतीय चित्रपटसृष्टीच्या जनकाचे स्मारक.',
      hi: 'एक ही पहाड़ी पर दो हजार वर्ष प्राचीन बौद्ध गुफाएँ और भारतीय सिनेमा के जनक को समर्पित स्मारक।',
      en: 'How a single hill on the edge of Nashik connects 2,000-year-old rock-cut Buddhist monasteries with the founder of Indian cinema.',
    },
    category: 'caves-architecture',
    region: 'north-maharashtra',
    coverImage: IMAGES.pandavleniCaves,
    publishedDate: '2026-09-12',
    readTimeMinutes: 4,
    featured: false,
    relatedDestinationSlug: 'dadasaheb-phalke-smarak',
    sections: [
      {
        heading: {
          mr: 'सकाळची पांडवलेणी आणि दुपारचे स्मारक',
          hi: 'सुबह पांडवलेणी गुफाएँ और बाद में फाळके स्मारक',
          en: 'Two Eras on One Basalt Hill',
        },
        body: {
          mr: 'नाशिकच्या दक्षिण-पश्चिमेस महामार्गावरूनच दिसणारा त्रिरश्मी डोंगर इतिहासप्रेमींसाठी अनोखा संगम आहे. सकाळच्या थंड हवेत दगडी पायऱ्या चढून प्राचीन बौद्ध लेणी व ब्राह्मी शिलालेख पाहता येतात, तर खाली उतरताच दादासाहेब फाळके स्मारकातील प्रदर्शन दालनात भारतीय चित्रपटसृष्टीच्या आरंभाची कथा उलगडते.',
          hi: 'नाशिक के दक्षिण-पश्चिम में स्थित त्रिरश्मि पहाड़ी इतिहास प्रेमियों के लिए अनूठा संगम है। सुबह प्राचीन बौद्ध गुफाएँ देखने के बाद नीचे दादासाहेब फाल्के स्मारक में भारतीय सिनेमा के प्रारंभिक इतिहास को जाना जा सकता है।',
          en: 'Few stops in Maharashtra span two millennia within a single morning. Climb the stone staircase early to explore the rock-cut Buddhist viharas of Trirashmi (Pandavleni), then descend directly into the gardens and cinema history galleries of Dadasaheb Phalke Smarak.',
        },
      },
    ],
    practicalChecklist: [
      { mr: 'नाशिक सीबीएसपासून अवघ्या ८ किमी अंतरावर.', hi: 'नाशिक सीबीएस से मात्र ८ किमी दूर।', en: 'Only 8 km from central Nashik along NH 160.' },
      { mr: 'पांडवलेणी चढाईसाठी सकाळची वेळ निवडावी आणि पाणी सोबत ठेवावे.', hi: 'गुफाओं की चढ़ाई सुबह करें और पीने का पानी साथ रखें।', en: 'Climb to the caves in the morning and carry drinking water.' },
    ],
  },
  {
    slug: 'konkan-coastal-road-trip-beaches-guide',
    title: {
      mr: 'अलिबाग ते देवबाग: कोकणातील प्रसिद्ध समुद्रकिनाऱ्यांची परिपूर्ण प्रवास गाईड',
      hi: 'अलीबाग से देवबाग: कोंकण के प्रसिद्ध समुद्र तटों की संपूर्ण रोड ट्रिप गाइड',
      en: 'Alibaug to Devbag: A Complete Road-Trip Guide to Konkan’s Most Celebrated Beaches',
    },
    deck: {
      mr: 'काशीदची पांढरी वाळू, दिवेआगरचे सुरूबन, दापोलीतील डॉल्फिन सफारी आणि मालवण-देवबागचा स्वच्छ संगम—कोकण किनारी प्रवासाचे अचूक नियोजन.',
      hi: 'काशीद की सफेद रेत, दिवेआगर का शांत तट, दापोली की डॉल्फिन सफारी और तारकर्ली-देवबाग संगम तक कोंकण यात्रा की पूरी योजना।',
      en: 'How to pace a coastal drive along Maharashtra’s 720-km Konkan shoreline—from Kashid and Diveagar down to Dapoli, Ganpatipule, Tarkarli, and Devbag.',
    },
    category: 'konkan-beaches',
    region: 'konkan',
    coverImage: IMAGES.konkanGoldenBeach,
    publishedDate: '2026-12-08',
    readTimeMinutes: 6,
    featured: true,
    relatedDestinationSlug: 'alibaug-kashid-beach-konkan',
    sections: [
      {
        heading: {
          mr: 'उत्तर कोकण (रायगड): अलिबाग, काशीद आणि दिवेआगर',
          hi: 'उत्तर कोंकण (रायगढ़): अलीबाग, काशीद और दिवेआगर',
          en: 'North Konkan (Raigad): Alibaug, Kashid & Diveagar',
        },
        body: {
          mr: 'मुंबई व पुण्याहून वीकेंडसाठी सर्वात सोयीचा पट्टा म्हणजे रायगडचा किनारा. मुंबईहून भाऊचा धक्का ते मांडवा रो-रो फेरीने केवळ एका तासात अलिबागला पोहोचता येते. तेथून ३० किमी दक्षिणेस काशीदची मऊ पांढरी वाळू आणि पुढे म्हसळा-श्रीवर्धनमार्गे दिवेआगरचा ४ किमी लांब स्वच्छ किनारा शांत पारिवारिक सुट्टीसाठी सर्वोत्तम ठरतो.',
          hi: 'मुंबई और पुणे से सप्ताहांत भ्रमण के लिए रायगढ़ तट सबसे सुगम है। मुंबई से मांडवा रो-रो फेरी द्वारा लगभग एक घंटे में अलीबाग पहुँचा जा सकता है। आगे काशीद की सफेद रेत और दिवेआगर का ४ किमी लंबा शांत तट परिवार के साथ सुकूनभरा अनुभव देता है।',
          en: 'For Mumbai and Pune travelers, Raigad offers the fastest salt-air escape. Take the 1-hour Mandwa Ro-Pax ferry from Mumbai to reach Alibaug, continue 30 km south along casuarina curves to white-sand Kashid Beach, and wind down through Shrivardhan taluka to Diveagar’s flat, peaceful 4-km shore.',
        },
        marginNote: {
          mr: 'काशीद व गणपतीपुळे येथे भरतीच्या वेळी करंट जोरदार असतो; नेहमी सुरक्षित क्षेत्रातच समुद्रस्नान करावे.',
          hi: 'काशीद और गणपतीपुले में उच्च ज्वार के समय तेज़ धारा रहती है; सुरक्षित क्षेत्र में ही जाएँ।',
          en: 'Respect lifeguard flags at Kashid and Ganpatipule where coastal undercurrents strengthen at high tide.',
        },
      },
      {
        heading: {
          mr: 'मध्य कोकण (रत्नागिरी): दापोलीचे डॉल्फिन किनारे आणि आरे-वारे रोड',
          hi: 'मध्य कोंकण (रत्नागिरी): दापोली के डॉल्फिन तट और आरे-वारे मार्ग',
          en: 'Central Konkan (Ratnagiri): Dapoli Dolphins & the Aare-Ware Drive',
        },
        body: {
          mr: 'रत्नागिरी जिल्ह्यात प्रवेश केल्यावर दापोलीतील मुरुड व कर्दे किनारे पहाटेच्या डॉल्फिन दर्शनासाठी प्रसिद्ध आहेत. पुढे दक्षिणेस निघाल्यावर गणपतीपुळे ते रत्नागिरी दरम्यानचा ‘आरे-वारे’ किनारी रस्ता महाराष्ट्रातील सर्वात सुंदर ड्राईव्ह मानला जातो—एका बाजूला डोंगर आणि दुसऱ्या बाजूला निळाशार अरबी समुद्र.',
          hi: 'रत्नागिरी जिले में दापोली के मुरुड और कर्दे तट सुबह ७:३० बजे डॉल्फिन बोट सफारी के लिए प्रसिद्ध हैं। आगे दक्षिण में गणपतीपुले से रत्नागिरी के बीच का आरे-वारे तटीय मार्ग महाराष्ट्र की सबसे सुंदर सड़कों में गिना जाता है।',
          en: 'South of the Savitri River, Ratnagiri rewards early risers with dolphin-watching boat rides off Murud and Karde near Dapoli. Continue down to Ganpatipule and drive the unforgettable Aare-Ware cliffside coastal road toward Ratnagiri town.',
        },
      },
      {
        heading: {
          mr: 'दक्षिण कोकण (सिंधुदुर्ग): कुणकेश्वर, तारकर्ली आणि देवबाग संगम',
          hi: 'दक्षिण कोंकण (सिंधुदुर्ग): कुणकेश्वर, तारकर्ली और देवबाग संगम',
          en: 'South Konkan (Sindhudurg): Kunkeshwar, Tarkarli & Devbag Sangam',
        },
        body: {
          mr: 'सिंधुदुर्ग जिल्ह्यात समुद्र अधिक स्वच्छ आणि निळाशार होतो. देवगडजवळील कुणकेश्वर किनारा, मालवणमधील तारकर्ली आणि कर्ली नदीच्या मुखावरील देवबाग संगम-भोगवे हे किनारे स्कूबा डायव्हिंग, बॅकवॉटर बोटिंग आणि अस्सल मालवणी घरगुती जेवणासाठी ओळखले जातात. कोकण रेल्वेवरील कुडाळ स्टेशन (~३५ किमी) व चिपी विमानतळ (~२० किमी) यामुळे येथे पोहोचणे अत्यंत सोयीचे झाले आहे.',
          hi: 'सिंधुदुर्ग में अरब सागर का पानी सर्वाधिक स्वच्छ दिखाई देता है। कुणकेश्वर, तारकर्ली, देवबाग संगम और भोगवे तट स्नॉर्कलिंग, बैकवॉटर बोटिंग और मालवणी भोजन के लिए विश्वसनीय विकल्प हैं।',
          en: 'Sindhudurg holds the clearest coastal waters in Maharashtra. Pair uncrowded Kunkeshwar Beach with Tarkarli, Devbag Sangam’s Karli estuary sandbar, and Bhogwe Beach—easily accessed via Kudal Railway Station (~35 km) or Sindhudurg Chipi Airport (~20 km).',
        },
      },
    ],
    practicalChecklist: [
      { mr: 'ऑक्टोबर ते मार्च हा कोकण समुद्रकिनारे व बोटिंगसाठी सर्वोत्तम काळ आहे.', hi: 'अक्टूबर से मार्च कोंकण तटों व बोटिंग के लिए सर्वोत्तम मौसम है।', en: 'Best window: October to March for clear seas, ferries, and water sports.' },
      { mr: 'कोकणातील किनारी रस्ते वळणाचे असल्याने रात्रीऐवजी दिवसा प्रवास करणे सुरक्षित ठरते.', hi: 'तटीय घाट मार्गों पर दिन के उजाले में ड्राइव करना सुरक्षित व दर्शनीय रहता है।', en: 'Drive coastal state highways in daylight to enjoy sea viewpoints safely.' },
      { mr: 'घरगुती कोकणी जेवण व मोदकांसाठी होमस्टेमध्ये ३–४ तास आधी ऑर्डर द्यावी.', hi: 'ताज़ा कोंकणी भोजन और मोदक के लिए होमस्टे में कुछ घंटे पहले ऑर्डर दें।', en: 'Pre-order traditional Konkani meals and Ukadiche Modak at village homestays.' },
    ],
  },
  {
    slug: 'konkan-maratha-sea-forts-janjira-vijaydurg-sindhudurg',
    title: {
      mr: 'अरबी समुद्राचे रक्षक: मुरुड-जंजिरा, कुलाबा, सुवर्णदुर्ग, विजयदुर्ग व सिंधुदुर्ग जलदुर्ग सफर',
      hi: 'अरब सागर के प्रहरी: मुरुड-जंजीरा, कोलाबा, सुवर्णदुर्ग, विजयदुर्ग और सिंधुदुर्ग जलदुर्ग गाइड',
      en: 'Guardians of the Arabian Sea: Exploring Konkan’s Iconic Sea Forts from Kolaba to Sindhudurg',
    },
    deck: {
      mr: 'छत्रपती शिवाजी महाराज व सरखेल कान्होजी आंग्रे यांच्या मराठा आरमाराची साक्ष देणारे कोकणातील ५ प्रमुख जलदुर्ग, इतिहास आणि बोट वेळा.',
      hi: 'छत्रपति शिवाजी महाराज व सरखेल कान्होजी आंग्रे की नौसैनिक विरासत के प्रतीक पाँच प्रमुख समुद्री किले, UNESCO गौरव और नाव समय।',
      en: 'History, ferry timings, and UNESCO heritage highlights across Maharashtra’s greatest coastal fortresses—Kolaba, Murud-Janjira, Suvarnadurg, Vijaydurg, and Sindhudurg.',
    },
    category: 'forts-history',
    region: 'konkan',
    coverImage: IMAGES.konkanSeaFort,
    publishedDate: '2026-12-06',
    readTimeMinutes: 7,
    featured: true,
    relatedDestinationSlug: 'murud-janjira-fort-konkan',
    sections: [
      {
        heading: {
          mr: 'कुलाबा (अलिबाग) आणि अजिंक्य मुरुड-जंजिरा',
          hi: 'कोलाबा (अलीबाग) और अजेय मुरुड-जंजीरा जलदुर्ग',
          en: 'Kolaba & Murud-Janjira: Raigad’s Twin Maritime Titans',
        },
        body: {
          mr: 'उत्तर कोकणात अलिबाग किनाऱ्यासमोर १६८० मध्ये छत्रपती शिवाजी महाराजांनी उभारलेला किल्ले कुलाबा ओहोटीच्या वेळी पायी गाठता येतो. तेथून अवघ्या ५२ किमी दक्षिणेस राजपुरी जेट्टीवरून शिडाच्या बोटीने अजिंक्य मुरुड-जंजिरा जलदुर्गावर जाता येते—जेथे ४० फूट उंच काळ्या दगडाच्या तटबंदीत गोड्या पाण्याचे तलाव व कलाल बांगडीसारख्या अजस्त्र तोफा आजही थक्क करतात.',
          hi: 'उत्तर कोंकण में अलीबाग तट से निम्न ज्वार में पैदल पहुँचा जाने वाला कोलाबा किला और ५२ किमी दक्षिण में राजपुरी जेट्टी से नाव द्वारा पहुँचा जाने वाला अजेय मुरुड-जंजीरा जलदुर्ग इतिहास प्रेमियों के लिए अनिवार्य पड़ाव हैं।',
          en: 'Begin in Raigad by walking across the low-tide seabed to Kolaba Fort off Alibaug Beach—Chhatrapati Shivaji Maharaj’s final coastal bastion. Fifty-two kilometers south, board a sailboat at Rajapuri Jetty to Murud-Janjira, whose 40-foot black basalt walls and mid-sea freshwater tanks withstood every siege in history.',
        },
        marginNote: {
          mr: 'जंजिरा, सुवर्णदुर्ग आणि सिंधुदुर्ग या जलदुर्गांच्या बोट सेवा पावसाळ्यात (जून–सप्टेंबर) बंद असतात.',
          hi: 'जंजीरा, सुवर्णदुर्ग और सिंधुदुर्ग की नाव सेवा मानसून (जून–सितंबर) में बंद रहती है।',
          en: 'Island ferries to Janjira, Suvarnadurg, and Sindhudurg close during monsoon months (June–September).',
        },
      },
      {
        heading: {
          mr: 'UNESCO वारसा यादीतील सुवर्णदुर्ग आणि विजयदुर्ग',
          hi: 'UNESCO विश्व धरोहर में शामिल सुवर्णदुर्ग और विजयदुर्ग',
          en: 'UNESCO Maratha Military Landscapes: Suvarnadurg & Vijaydurg',
        },
        body: {
          mr: 'दापोलीजवळील हर्णे बंदरातून १५ मिनिटांच्या बोट प्रवासावर वसलेला सुवर्णदुर्ग आणि देवगड तालुक्यातील वाघोटण खाडीवरील विजयदुर्ग हे दोन्ही किल्ले २०२५ मध्ये UNESCO च्या ‘मराठा मिलिटरी लँडस्केप्स ऑफ इंडिया’ यादीत समाविष्ट झाले आहेत. विजयदुर्गला थेट रस्ता असल्याने बोटीची गरज नाही; याची तिहेरी तटबंदी आणि समुद्राखाली लपवलेली १२२ मीटर लांब दगडी भिंत मराठा अभियांत्रिकीचा अद्भुत नमुना आहे.',
          hi: 'हर्णे बंदरगाह (दापोली) के पास स्थित सुवर्णदुर्ग और देवगढ़ का विशाल विजयदुर्ग किला २०२५ में UNESCO की ‘मराठा मिलिटरी लँडस्केप्स’ सूची में शामिल हुए हैं। विजयदुर्ग सड़क मार्ग से सीधे जुड़ा है और इसकी तिहरी तटबंदी व जलमग्न दीवार अद्भुत हैं।',
          en: 'Inscribed in 2025 under UNESCO’s Maratha Military Landscapes of India, Suvarnadurg (15 min by boat from Harnai Port) and Vijaydurg (reachable directly by road in Devgad) showcase Maratha naval genius. Known as the “Eastern Gibraltar”, Vijaydurg protected Admiral Kanhoji Angre’s fleet with triple stone ramparts and a hidden submerged reef wall.',
        },
      },
      {
        heading: {
          mr: 'कुरटे बेटावरील किल्ले सिंधुदुर्ग (मालवण)',
          hi: 'कुरटे द्वीप पर निर्मित सिंधुदुर्ग किला (मालवण)',
          en: 'Sindhudurg Fort: Chhatrapati Shivaji Maharaj’s Naval Jewel',
        },
        body: {
          mr: '१६६४ मध्ये छत्रपती शिवाजी महाराजांनी कुरटे बेटावर शिसें व चुन्याच्या भक्कम पायावर सिंधुदुर्ग जलदुर्ग उभारला. मालवण जेट्टीवरून स्थानिक बोटीने गडावर पोहोचताच लपलेला मुख्य दरवाजा, गोड्या पाण्याच्या तीन विहिरी आणि जगातील दुर्मीळ शिवराजेश्वर मंदिर पाहण्याचा अनुभव प्रत्येक भारतीयासाठी अभिमानास्पद ठरतो.',
          hi: '१६६४ में कुरटे द्वीप पर निर्मित सिंधुदुर्ग किला मालवण जेट्टी से नाव द्वारा पहुँचा जाता है। इसका छिपा प्रवेशद्वार, मीठे पानी के कुएँ और भीतर स्थित शिवराजेश्वर मंदिर इसे दक्षिण कोंकण का गौरव बनाते हैं।',
          en: 'Conclude your sea-fort trail at Malvan jetty, taking a short ferry to Kurte Island’s Sindhudurg Fort (begun in 1664). Look for its cleverly concealed gateway, three sweet-water wells surrounded by sea, and the historic Shivrajeshwar Temple.',
        },
      },
    ],
    practicalChecklist: [
      { mr: 'सकाळी ८:०० ते ११:०० या वेळेत बोट फेरी घेतल्यास गर्दी व दुपारचे कडक ऊन टाळता येते.', hi: 'सुबह ८:०० से ११:०० के बीच नाव यात्रा करने से भीड़ और धूप से बचा जा सकता है।', en: 'Board sea-fort ferries between 8:00 AM and 11:00 AM for cooler walking and smaller queues.' },
      { mr: 'कुलाबा किल्ल्यासाठी अलिबागच्या ओहोटीच्या (Low Tide) वेळा आधी तपासाव्यात.', hi: 'कोलाबा किले के लिए अलीबाग के निम्न ज्वार (लो टाइड) का समय पहले जाँचें।', en: 'Check daily low-tide charts before walking across to Kolaba Fort.' },
      { mr: 'पिण्याचे पाणी, टोपी आणि मजबूत पकड असलेले शूज सोबत ठेवावेत; गडांचे पावित्र्य व स्वच्छता जपावी.', hi: 'पानी, टोपी व आरामदायक जूते रखें और ऐतिहासिक किलों की स्वच्छता बनाए रखें।', en: 'Carry drinking water, sun protection, and gripping shoes; leave zero litter on ASI monuments.' },
    ],
  },
  {
    slug: 'konkan-sacred-coastal-mandirs-ganpatipule-harihareshwar-kunkeshwar',
    title: {
      mr: 'कोकण तीर्थयात्रा: गणपतीपुळे, हरिहरेश्वर, कुणकेश्वर आणि मार्लेश्वर मंदिरांचा आध्यात्मिक प्रवास',
      hi: 'कोंकण मंदिर यात्रा: गणपतीपुले, हरिहरेश्वर, कुणकेश्वर और मार्लेश्वर की पवित्र यात्रा गाइड',
      en: 'Sacred Konkan Mandir Trail: Ganpatipule, Harihareshwar, Kunkeshwar & Marleshwar',
    },
    deck: {
      mr: 'अरबी समुद्राच्या साक्षीने वसलेली प्राचीन कोकण मंदिरे—दर्शन वेळा, आरती, प्रदक्षिणा मार्ग आणि जवळची कोकण रेल्वे स्थानके.',
      hi: 'अरब सागर तट और सह्याद्रि गुफाओं में बसे कोंकण के चार प्रमुख मंदिर—दर्शन समय, इतिहास और रेल संपर्क।',
      en: 'From west-facing Swayambhu Ganesha on Ganpatipule beach to Dakshin Kashi Harihareshwar, cliffside Kunkeshwar, and cave-enshrined Marleshwar.',
    },
    category: 'temples-heritage',
    region: 'konkan',
    coverImage: IMAGES.konkanCoastalMandir,
    publishedDate: '2026-12-05',
    readTimeMinutes: 5,
    featured: true,
    relatedDestinationSlug: 'ganpatipule-mandir-beach-konkan',
    sections: [
      {
        heading: {
          mr: 'हरिहरेश्वर (दक्षिण काशी) आणि गणपतीपुळे (पश्चिमद्वार देवता)',
          hi: 'हरिहरेश्वर (दक्षिण काशी) और गणपतीपुले का स्वयंभू गणेश मंदिर',
          en: 'Harihareshwar & Ganpatipule: Devotion on the Arabian Sea',
        },
        body: {
          mr: 'रायगड जिल्ह्यातील हरिहरेश्वर हे पेशव्यांचे श्रद्धास्थान व ‘दक्षिण काशी’ मानले जाते; येथे काळभैरव व हरिहरेश्वर दर्शनानंतर ओहोटीच्या वेळी समुद्राकाठच्या खडकाळ प्रदक्षिणा वाटेवरून चालण्याचा अद्वितीय अनुभव मिळतो. पुढे रत्नागिरी जिल्ह्यात ४०० वर्षे प्राचीन पश्चिमाभिमुख स्वयंभू गणपतीपुळे मंदिर (दर्शन: पहाटे ५ ते रात्री ९) आणि डोंगर प्रदक्षिणा प्रत्येक भाविकाला शांतता देते.',
          hi: 'रायगढ़ का हरिहरेश्वर ‘दक्षिण काशी’ कहलाता है, जहाँ कालभैरव व हरिहरेश्वर दर्शन के बाद निम्न ज्वार में समुद्री प्रदक्षिणा पथ अद्भुत अनुभव देता है। वहीं रत्नागिरी के गणपतीपुले में ४०० वर्ष प्राचीन पश्चिममुखी गणेश प्रतिमा और १ किमी पहाड़ी प्रदक्षिणा अत्यंत पावन मानी जाती है।',
          en: 'Start in southern Raigad at Harihareshwar—famed as Dakshin Kashi—where pilgrims visit Kalbhairav and Harihareshwar before tracing the wave-carved low-tide coastal pradakshina. Continue south into Ratnagiri to Shri Kshetra Ganpatipule (open 5:00 AM–9:00 PM), where the 400-year-old west-facing Swayambhu Ganesha overlooks golden sands.',
        },
      },
      {
        heading: {
          mr: 'मार्लेश्वर गुहा मंदिर व दक्षिण कोकणची काशी कुणकेश्वर',
          hi: 'मार्लेश्वर गुफा मंदिर और दक्षिण कोंकण की काशी कुणकेश्वर',
          en: 'Marleshwar Cave Shrine & Cliffside Kunkeshwar Mandir',
        },
        body: {
          mr: 'रत्नागिरीतील संगमेश्वरपासून १८ किमी आत सह्याद्रीच्या कुशीत ४००+ पायऱ्यांवरील मार्लेश्वर गुहा मंदिर आणि बाजूचा धारेश्वर धबधबा भक्ती व निसर्गाचा संगम घडवतो. पुढे सिंधुदुर्गात देवगडजवळील ११व्या शतकातील कुणकेश्वर शिवमंदिर समुद्राच्या कड्यावर दिमाखात उभे असून पायथ्याशी स्वच्छ निळाशार किनारा पसरला आहे.',
          hi: 'संगमेश्वर से १८ किमी अंदर सह्याद्रि की चट्टान में बसा मार्लेश्वर गुफा मंदिर और धारेश्वर झरना आध्यात्मिक शांति देते हैं, जबकि देवगढ़ का ११वीं शताब्दी का कुणकेश्वर मंदिर सीधे अरब सागर के तट पर विराजमान है।',
          en: 'Turn inland from Sangameshwar (18 km) to climb the stone steps to Marleshwar’s natural rock-cave Shiva shrine beside Dhareshwar Waterfall. Finally, head south into Sindhudurg to 11th-century Kunkeshwar Mandir near Devgad, standing high on a cliff directly above a serene 5-km white-sand shore.',
        },
      },
    ],
    practicalChecklist: [
      { mr: 'गणपतीपुळे (रत्नागिरी स्टेशन ३२ किमी), मार्लेश्वर (संगमेश्वर १८ किमी), कुणकेश्वर (कणकवली ४२ किमी).', hi: 'कोंकण रेलवे के रत्नागिरी, संगमेश्वर रोड और कणकवली स्टेशनों से सभी मंदिर सुगमता से जुड़े हैं।', en: 'Konkan Railway railheads: Mangaon (Harihareshwar), Ratnagiri (Ganpatipule), Sangameshwar (Marleshwar), Kankavli (Kunkeshwar).' },
      { mr: 'हरिहरेश्वरची समुद्री प्रदक्षिणा केवळ ओहोटीच्या (Low Tide) वेळीच करावी.', hi: 'हरिहरेश्वर का समुद्री प्रदक्षिणा पथ केवल निम्न ज्वार में ही तय करें।', en: 'Walk Harihareshwar’s coastal rock pradakshina strictly during low tide.' },
      { mr: 'मंदिर दर्शनासाठी सभ्य पारंपरिक वेशभूषा व सकाळची शांत वेळ निवडावी.', hi: 'प्रातःकालीन दर्शन चुनें और मंदिर परंपरा व स्वच्छता का सम्मान करें।', en: 'Visit early morning for peaceful aarti and wear modest temple attire.' },
    ],
  },
  {
    slug: 'goa-complete-travel-guide-north-south-old-goa',
    title: {
      mr: 'गोवा संपूर्ण प्रवास मार्गदर्शक: उत्तर गोव्याचे किल्ले, दक्षिण गोव्याचे शांत किनारे आणि ओल्ड गोवा वारसा',
      hi: 'गोवा संपूर्ण यात्रा गाइड: उत्तर गोवा के किले, दक्षिण गोवा के शांत तट और ओल्ड गोवा की विरासत',
      en: 'Complete Goa Travel Guide: Balancing North Goa Forts, South Goa Bays & Old Goa Heritage',
    },
    deck: {
      mr: 'मोपा (GOX) व दाबोळीम (GOI) विमानतळ अंतर, थिवीम-करमाळी-मडगाव रेल्वे स्थानके, फोर्ट अगुआडा, पालोलेम, बॅसिलिका ऑफ बॉम जीझस व मंगेशी मंदिर संपूर्ण माहिती.',
      hi: 'मोपा (GOX) और दाबोलिम (GOI) एयरपोर्ट, रेलवे स्टेशन, फोर्ट अगुआडा, चापोरा, पालोलेम और ओल्ड गोवा की Google-सत्यापित संपूर्ण यात्रा जानकारी।',
      en: 'Verified airport & railway transit, seasonal tips, and how to experience North Goa, South Goa, UNESCO Old Goa, and Ponda’s iconic temples in one balanced trip.',
    },
    category: 'konkan-beaches',
    region: 'konkan',
    coverImage: IMAGES.goaNorthFortBeach,
    publishedDate: '2026-12-09',
    readTimeMinutes: 7,
    featured: true,
    relatedDestinationSlug: 'north-goa-beaches-forts',
    sections: [
      {
        heading: {
          mr: 'योग्य विमानतळ आणि रेल्वे स्थानक कसे निवडावे?',
          hi: 'सही एयरपोर्ट और रेलवे स्टेशन कैसे चुनें?',
          en: 'Choosing Between Mopa (GOX) & Dabolim (GOI) and Goa’s Railheads',
        },
        body: {
          mr: 'गोव्याला दोन विमानतळे आहेत: उत्तर गोव्यासाठी (कळंगुट, बागा, अंजुना, चापोरा) मनोहर आंतरराष्ट्रीय विमानतळ, मोपा (GOX – ~२७–४२ किमी) अत्यंत सोयीचे आहे, तर दक्षिण गोव्यासाठी (कोलवा, बेनौलिम, पालोलेम) दाबोळीम विमानतळ (GOI – ~२५–६५ किमी) जवळ पडते. कोकण रेल्वेने येताना उत्तर गोव्यासाठी थिवीम (THVM), ओल्ड गोव्यासाठी करमाळी (KRMI – केवळ २ किमी) आणि दक्षिण गोव्यासाठी मडगाव जंक्शन (MAO) उतरावे.',
          hi: 'गोवा में दो हवाई अड्डे हैं: उत्तर गोवा के लिए मोपा (GOX ~२७–४२ किमी) और दक्षिण गोवा के लिए दाबोलिम (GOI ~२५–६५ किमी) अधिक सुविधाजनक हैं। ट्रेन से आने पर उत्तर गोवा हेतु थिवीम, ओल्ड गोवा हेतु करमाली (~२ किमी) और दक्षिण गोवा हेतु मडगांव जंक्शन उतरना सबसे बेहतर है।',
          en: 'Pick your arrival hub by region: Manohar International Airport at Mopa (GOX) sits 27–42 km from North Goa’s beaches, while Dabolim Airport (GOI) is closer to Central and South Goa (25 km to Colva, 65 km to Palolem). On the Konkan Railway, alight at Thivim for North Goa, Karmali (just 2 km) for Old Goa, and Madgaon Junction for South Goa.',
        },
        marginNote: {
          mr: 'मोपा (GOX) ते पालोलेम ~१०० किमी (२+ तास) असल्याने दक्षिण गोव्यासाठी दाबोळीम किंवा मडगाव स्टेशन अधिक वेळ वाचवते.',
          hi: 'दक्षिण गोवा (पालोलेम) के लिए दाबोलिम एयरपोर्ट या मडगांव स्टेशन समय की बड़ी बचत करता है।',
          en: 'For Palolem & South Goa stays, Dabolim (GOI) or Madgaon Junction saves over an hour compared to Mopa.',
        },
      },
      {
        heading: {
          mr: 'उत्तर गोवा विरुद्ध दक्षिण गोवा: कोणासाठी काय योग्य?',
          hi: 'उत्तर गोवा बनाम दक्षिण गोवा: आपके लिए क्या उपयुक्त है?',
          en: 'North Goa vs. South Goa: Picking Your Ideal Vibe',
        },
        body: {
          mr: 'जर तुम्हाला १७व्या शतकातील फोर्ट अगुआडा, चापोरा किल्ल्यावरील सूर्यास्त, जलक्रीडा, बाजार आणि उत्साही कॅफे हवे असतील तर उत्तर गोवा निवडा. परंतु जर तुम्हाला स्वच्छ अर्धचंद्राकृती पालोलेम बीच, कायाकिंग, अगोंडाची शांतता आणि काबो दे रामा किल्ल्याचे निसर्गदृश्य हवे असेल, तर दक्षिण गोव्यातील २ रात्रीचा मुक्काम मनाला खरी विश्रांती देतो.',
          hi: 'यदि आपको ऐतिहासिक फोर्ट अगुआडा, चापोरा सूर्यास्त, जलक्रीड़ा और जीवंत बाजार पसंद हैं तो उत्तर गोवा चुनें; वहीं शांत अर्धचंद्राकार पालोलेम, अगोंडा तट और काबो दे रामा किले के सुकून के लिए दक्षिण गोवा सर्वश्रेष्ठ है।',
          en: 'Choose North Goa for Fort Aguada’s lighthouse, Chapora sunset views, water sports at Baga–Calangute, and lively markets. Choose South Goa for tranquil crescent Palolem, peaceful Agonda sands, kayaking, and cliffside sunsets at Cabo de Rama Fort—or split a 4-day trip evenly between both.',
        },
      },
      {
        heading: {
          mr: 'ओल्ड गोवा UNESCO वारसा व फोंड्यातील प्राचीन मंदिरे',
          hi: 'ओल्ड गोवा UNESCO धरोहर और पोंडा के प्रसिद्ध मंदिर',
          en: 'Don’t Miss: UNESCO Old Goa & Ponda’s Temple Circuit',
        },
        body: {
          mr: 'एक दिवस खास गोव्याच्या सांस्कृतिक वारशासाठी ठेवा: सकाळी पणजीजवळील ओल्ड गोव्यात बॅसिलिका ऑफ बॉम जीझस व से कॅथेड्रल पहा, दुपारी प्रियोळमधील श्री मंगेशी व कवळ्यातील श्री शांतादुर्गा मंदिरांचे दर्शन घ्या (पारंपरिक सभ्य वेशभूषा ठेवा) आणि संध्याकाळी पणजीतील रंगीबेरंगी फॉन्टेनहास गल्ल्यांमध्ये फेरफटका मारा.',
          hi: 'गोवा यात्रा का एक दिन सांस्कृतिक विरासत के नाम करें: सुबह ओल्ड गोवा में बेसिलिका ऑफ बॉम जीसस व से कैथेड्रल, दोपहर में पोंडा के श्री मंगेशी व श्री शांतादुर्गा मंदिर और शाम को पणजी के रंगीन फॉन्टेनहास में हेरिटेज वॉक।',
          en: 'Dedicate one day to Goa’s living heritage: explore the UNESCO-listed Basilica of Bom Jesus and Se Cathedral in Old Goa by morning, drive 12 km inland to Shri Mangueshi and Shri Shantadurga temples in Ponda, and finish with golden-hour photographs in Panaji’s Fontainhas Latin Quarter.',
        },
      },
    ],
    practicalChecklist: [
      { mr: 'नोव्हेंबर ते फेब्रुवारी हा सर्वोत्तम हंगाम; डिसेंबरच्या शेवटच्या आठवड्यात आगाऊ बुकिंग आवश्यक.', hi: 'नवंबर से फरवरी सर्वोत्तम समय; दिसंबर के अंतिम सप्ताह में पहले से बुकिंग कराएँ।', en: 'Peak weather: November–February; pre-book stays and vehicles well ahead for late December.' },
      { mr: 'ओल्ड गोवा चर्च आणि मंगेशी-शांतादुर्गा मंदिरात सभ्य वेशभूषा (खांदे व गुडघे झाकलेले) परिधान करावी.', hi: 'चर्च और पोंडा मंदिरों में मर्यादित पारंपरिक वेशभूषा पहनें।', en: 'Dress modestly when entering Old Goa churches and Ponda temples.' },
      { mr: 'दोनचाकी चालवताना हेल्मेट व वैध परवाना सोबत ठेवावा; गोवा माईल किंवा प्रीपेड टॅक्सी वापरावी.', hi: 'दोपहिया चलाते समय हेलमेट व लाइसेंस अनिवार्य है।', en: 'Carry a valid driving licence and wear helmets; obey beach lifeguard flags.' },
    ],
  },
  {
    slug: 'konkan-to-goa-4-day-itinerary-from-mumbai-pune',
    title: {
      mr: 'दक्षिण कोकण आणि गोवा ४ दिवसांचा प्रवास आराखडा (मुंबई-पुण्याहून NH 66 व कोकण रेल्वे)',
      hi: 'दक्षिण कोंकण और गोवा ४ दिन की संपूर्ण यात्रा योजना (मुंबई-पुणे से रोड व ट्रेन गाइड)',
      en: 'How to Plan a 4-Day South Konkan & Goa Coastal Trip from Mumbai or Pune',
    },
    deck: {
      mr: 'विजयदुर्ग, कुणकेश्वर, सिंधुदुर्ग-तारकर्ली आणि पुढे उत्तर व दक्षिण गोवा—अंतर, मुक्काम आणि आदर्श दिवसनिहाय वेळापत्रक.',
      hi: 'विजयदुर्ग, कुणकेश्वर, मालवण-तारकर्ली से होते हुए उत्तर और दक्षिण गोवा तक ४ दिनों की संतुलित यात्रा रूपरेखा।',
      en: 'A practical 4-day itinerary pairing Sindhudurg’s sea forts and clear Malvan shores with North Goa, Old Goa, and South Goa.',
    },
    category: 'weekend-getaways',
    region: 'konkan',
    coverImage: IMAGES.goaSouthPalolemBay,
    publishedDate: '2026-12-10',
    readTimeMinutes: 5,
    featured: false,
    relatedDestinationSlug: 'south-goa-palolem-cabo-de-rama',
    sections: [
      {
        heading: {
          mr: 'दिवस १ व २: देवगड-कुणकेश्वर, सिंधुदुर्ग किल्ला आणि देवबाग संगम',
          hi: 'दिन १ व २: कुणकेश्वर, सिंधुदुर्ग किला और देवबाग संगम',
          en: 'Days 1–2: Vijaydurg, Kunkeshwar, Sindhudurg Fort & Devbag',
        },
        body: {
          mr: 'पुणे किंवा कोल्हापूरहून फोंडा/गगनबावडा घाटाद्वारे दक्षिण कोकणात प्रवेश करा. पहिल्या दिवशी देवगडमधील कुणकेश्वर मंदिर व विजयदुर्ग किल्ला पाहून मालवण-तारकर्ली येथे मुक्काम करा. दुसऱ्या दिवशी सकाळी बोटीने किल्ले सिंधुदुर्ग दर्शन आणि दुपारी देवबाग संगम-भोगवे बीचवर निवांत सूर्यास्त अनुभवा.',
          hi: 'पुणे/कोल्हापुर से फोंडा घाट होते हुए पहले दिन कुणकेश्वर मंदिर व विजयदुर्ग देखकर मालवण में ठहरें। दूसरे दिन सुबह सिंधुदुर्ग किला और शाम देवबाग संगम व मालवणी भोजन का आनंद लें।',
          en: 'Enter Sindhudurg via Phonda or Gaganbawda Ghat. Visit Vijaydurg Fort and cliffside Kunkeshwar Mandir on Day 1 before checking in near Malvan. On Day 2, take the early ferry to Sindhudurg Fort and unwind at Devbag Sangam and Bhogwe Beach.',
        },
      },
      {
        heading: {
          mr: 'दिवस ३ व ४: मालवण ते उत्तर गोवा, ओल्ड गोवा आणि दक्षिण गोवा',
          hi: 'दिन ३ व ४: मालवण से उत्तर गोवा, ओल्ड गोवा और दक्षिण गोवा',
          en: 'Days 3–4: Crossing into North Goa, Old Goa & Palolem',
        },
        body: {
          mr: 'तिसऱ्या दिवशी सकाळी मालवणहून NH 66 ने अवघ्या ३ तासांत (~११० किमी) उत्तर गोव्यात पोहोचा; चापोरा किल्ला, वागातोर आणि फोर्ट अगुआडा पहा. चौथ्या दिवशी सकाळी ओल्ड गोवा (बॅसिलिका ऑफ बॉम जीझस) व श्री मंगेशी मंदिर पाहून दुपारी दक्षिण गोव्यातील काबो दे रामा किल्ला किंवा पालोलेम किनाऱ्यावर प्रवासाची गोड सांगता करा.',
          hi: 'तीसरे दिन मालवण से मात्र ~११० किमी (३ घंटे) चलकर उत्तर गोवा पहुँचें और चापोरा व फोर्ट अगुआडा देखें। चौथे दिन ओल्ड गोवा, श्री मंगेशी मंदिर और दक्षिण गोवा में पालोलेम या काबो दे रामा किले पर यात्रा संपन्न करें।',
          en: 'On Day 3, drive just 110 km (~3 hrs) south on NH 66 from Malvan into North Goa for Chapora Fort, Vagator, and Fort Aguada. On Day 4, tour Old Goa and Shri Mangueshi Temple before unwinding at Cabo de Rama Fort and crescent Palolem Beach in South Goa.',
        },
      },
    ],
    practicalChecklist: [
      { mr: 'मालवण ते उत्तर गोवा अंतर फक्त ~११० किमी असल्याने कोकण + गोवा एकत्र करणे अतिशय सोयीचे होते.', hi: 'मालवण से उत्तर गोवा मात्र ~११० किमी है, जिससे दोनों क्षेत्र एक ही यात्रा में जुड़ जाते हैं।', en: 'Malvan sits just ~110 km north of North Goa—making a combined Konkan–Goa loop effortless.' },
      { mr: 'रेल्वेने प्रवास करताना जाताना कुडाळला उतरावे आणि परतीसाठी मडगाव किंवा थिवीम स्टेशन निवडावे.', hi: 'ट्रेन से जाते समय कुडाल उतरें और वापसी मडगांव या थिवीम से करें।', en: 'By Konkan Railway: alight at Kudal outbound and board your return train from Thivim or Madgaon.' },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((b) => b.slug === slug);
}

