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
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((b) => b.slug === slug);
}
