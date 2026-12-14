import type { CategoryInfo, RegionInfo } from '../types/content';

export const REGIONS: RegionInfo[] = [
  {
    id: 'north-maharashtra',
    name: { mr: 'उत्तर महाराष्ट्र', hi: 'उत्तर महाराष्ट्र', en: 'North Maharashtra' },
    hubCities: { mr: 'नाशिक · धुळे · जळगाव · नंदुरबार', hi: 'नाशिक · धुले · जलगांव · नंदुरबार', en: 'Nashik · Dhule · Jalgaon · Nandurbar' },
    summary: {
      mr: 'गोदावरीचा उगम, प्राचीन हेमाडपंथी मंदिरे, सह्याद्रीच्या रांगा आणि रामसर पाणथळ क्षेत्र यांचा संगम.',
      hi: 'गोदावरी का उद्गम, प्राचीन हेमाडपंथी मंदिर, सह्याद्रि पर्वत और रामसर आर्द्रभूमि का संगम।',
      en: 'Origin of the Godavari river, Hemadpanthi temples, Sahyadri peaks, and Maharashtra’s first Ramsar wetland.',
    },
    highlightCount: 25,
  },
  {
    id: 'konkan',
    name: { mr: 'कोकण आणि गोवा', hi: 'कोंकण और गोवा', en: 'Konkan & Goa' },
    hubCities: { mr: 'सिंधुदुर्ग · रत्नागिरी · रायगड · गोवा', hi: 'सिंधुदुर्ग · रत्नागिरी · रायगढ़ · गोवा', en: 'Sindhudurg · Ratnagiri · Raigad · Goa' },
    summary: {
      mr: 'अरबी समुद्राचे निळे किनारे, जांभ्या दगडातील जलदुर्ग, प्राचीन किनारी मंदिरे आणि गोव्याचा समृद्ध किनारी वारसा.',
      hi: 'अरब सागर के तट, समुद्री किले, प्राचीन तटीय मंदिर और गोवा की समृद्ध तटीय विरासत।',
      en: 'Laterite coastal cliffs, Maratha sea forts, sacred seaside mandirs, palm-lined coves, and iconic Goa beaches & heritage.',
    },
    highlightCount: 17,
  },
  {
    id: 'western-maharashtra',
    name: { mr: 'पश्चिम महाराष्ट्र', hi: 'पश्चिम महाराष्ट्र', en: 'Western Maharashtra' },
    hubCities: { mr: 'सातारा · कोल्हापूर · सांगली · सोलापूर', hi: 'सातारा · कोल्हापुर · सांगली · सोलापुर', en: 'Satara · Kolhapur · Sangli · Solapur' },
    summary: {
      mr: 'सह्याद्रीची पठारे, मराठा इतिहासातील गड-किल्ले, धबधबे आणि प्राचीन शक्तिपीठे.',
      hi: 'सह्याद्रि पठार, ऐतिहासिक किले, मानसून झरने और प्राचीन मंदिर।',
      en: 'High Sahyadri plateaus, historic Maratha forts, monsoon cascades, and celebrated temple towns.',
    },
    highlightCount: 1,
  },
  {
    id: 'pune-region',
    name: { mr: 'पुणे विभाग', hi: 'पुणे क्षेत्र', en: 'Pune Region' },
    hubCities: { mr: 'पुणे · लोणावळा · जुन्नर · भोर', hi: 'पुणे · लोनावाला · जुन्नर · भोर', en: 'Pune · Lonavala · Junnar · Bhor' },
    summary: {
      mr: 'शिवनेरी, राजगड, सिंहगड यांसारखे ऐतिहासिक दुर्ग, प्राचीन लेणी आणि पावसाळी घाट.',
      hi: 'ऐतिहासिक किले, प्राचीन बौद्ध गुफाएँ और हरे-भरे पश्चिमी घाट।',
      en: 'Historic hill forts around the Sahyadri crest, rock-cut Buddhist caves, and monsoon valley passes.',
    },
    highlightCount: 1,
  },
  {
    id: 'mumbai-region',
    name: { mr: 'मुंबई परिसर', hi: 'मुंबई क्षेत्र', en: 'Mumbai Region' },
    hubCities: { mr: 'मुंबई · ठाणे · माथेरान · कल्याण', hi: 'मुंबई · ठाणे · माथेरान · कल्याण', en: 'Mumbai · Thane · Matheran · Kalyan' },
    summary: {
      mr: 'वारसा वास्तू, एलिफंटा आणि कान्हेरी लेणी, किनारी किल्ले आणि जवळील सह्याद्री थंड हवेची ठिकाणे.',
      hi: 'विरासत वास्तुकला, प्राचीन गुफाएँ, समुद्री किले और नजदीकी पर्वतीय स्थल।',
      en: 'Coastal heritage architecture, island rock-cut caves, national park trails, and nearby hill escapes.',
    },
    highlightCount: 1,
  },
  {
    id: 'marathwada',
    name: { mr: 'मराठवाडा', hi: 'मराठवाडा', en: 'Marathwada' },
    hubCities: { mr: 'छत्रपती संभाजीनगर · बीड · नांदेड · जालना', hi: 'छत्रपति संभाजीनगर · बीड · नांदेड़ · जालना', en: 'Chhatrapati Sambhajinagar · Beed · Nanded · Jalna' },
    summary: {
      mr: 'अजिंठा-वेरूळची जागतिक वारसा लेणी, देवगिरी किल्ला, ज्योतिर्लिंगे आणि गोदावरी खोरे.',
      hi: 'अजंता-एलोरा की विश्व धरोहर गुफाएँ, देवगिरी किला और प्राचीन ज्योतिर्लिंग।',
      en: 'UNESCO rock-cut caves of Ajanta and Ellora, Daulatabad fortress, and revered Jyotirlinga shrines.',
    },
    highlightCount: 1,
  },
  {
    id: 'vidarbha',
    name: { mr: 'विदर्भ', hi: 'विदर्भ', en: 'Vidarbha' },
    hubCities: { mr: 'नागपूर · चंद्रपूर · अमरावती · बुलढाणा', hi: 'नागपुर · चंद्रपुर · अमरावती · बुलढाणा', en: 'Nagpur · Chandrapur · Amravati · Buldhana' },
    summary: {
      mr: 'ताडोबा-अंधारी, मेळघाट व्याघ्र प्रकल्प, लोणार सरोवर आणि विदर्भाचा समृद्ध वन्यजीव वारसा.',
      hi: 'ताडोबा और मेलघाट वन्यजीव अभयारण्य, लोनार झील और ऐतिहासिक मंदिर।',
      en: 'Premier tiger reserves like Tadoba and Melghat, Lonar crater lake, and forested highlands.',
    },
    highlightCount: 1,
  },
];

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'nashik-famous-spots',
    name: {
      mr: 'नाशिकची प्रसिद्ध ठिकाणे',
      hi: 'नाशिक के प्रसिद्ध स्थल',
      en: 'Nashik Famous Spots',
    },
    shortDesc: {
      mr: 'रामकुंड, पंचवटी, तपोवन श्रीराम सृष्टी, पांडवलेणी, जैन लेणी, बटरफ्लाय गार्डन, सुला वाईन्स व गंगापूर धरण यांसारखी नाशिकची प्रमुख पर्यटन स्थळे',
      hi: 'रामकुंड, पंचवटी, तपोवन श्रीराम सृष्टि, पांडवलेणी, जैन लेणी, बटरफ्लाई गार्डन, सुला वाइन्स व गंगापुर बांध सहित नाशिक के प्रसिद्ध पर्यटन स्थल',
      en: 'Famous Places in Nashik — Ramkund, Panchavati, Tapovan Shri Ram Srushti, Pandavleni, Jain Leni, Butterfly Garden, Sula Vineyards & Gangapur Dam',
    },
  },
  {
    id: 'forts-history',
    name: { mr: 'किल्ले आणि मराठा इतिहास', hi: 'किले और मराठा इतिहास', en: 'Forts & Maratha History' },
    shortDesc: { mr: 'सह्याद्रीतील गिरीदुर्ग आणि जलदुर्ग', hi: 'सह्याद्रि के गिरिदुर्ग और जलदुर्ग', en: 'Hill bastions & sea forts' },
  },
  {
    id: 'temples-heritage',
    name: { mr: 'मंदिरे आणि वारसा', hi: 'मंदिर और विरासत', en: 'Temples & Heritage' },
    shortDesc: { mr: 'ज्योतिर्लिंगे, घाट आणि हेमाडपंथी स्थापत्य', hi: 'ज्योतिर्लिंग, घाट और प्राचीन स्थापत्य', en: 'Jyotirlingas & stone shrines' },
  },
  {
    id: 'sahyadri-nature',
    name: { mr: 'सह्याद्री आणि निसर्ग', hi: 'सह्याद्रि और प्रकृति', en: 'Sahyadri & Nature' },
    shortDesc: { mr: 'डोंगररांगा, घाटवाटा आणि पठारे', hi: 'पर्वत श्रृंखलाएँ और हरित घाटियाँ', en: 'Mountain ridges & valleys' },
  },
  {
    id: 'waterfalls',
    name: { mr: 'धबधबे', hi: 'झरने', en: 'Waterfalls' },
    shortDesc: { mr: 'पावसाळ्यातील निसर्गरम्य जलप्रपात', hi: 'मानसून के प्राकृतिक जलप्रपात', en: 'Monsoon cascades in the ghats' },
  },
  {
    id: 'konkan-beaches',
    name: { mr: 'कोकण आणि समुद्रकिनारे', hi: 'कोंकण और समुद्र तट', en: 'Konkan & Beaches' },
    shortDesc: { mr: 'शांत किनारे, खाड्या आणि मालवण', hi: 'शांत तट, खाड़ियाँ और कोकण संस्कृति', en: 'Quiet coves & laterite shores' },
  },
  {
    id: 'caves-architecture',
    name: { mr: 'लेणी आणि स्थापत्य', hi: 'गुफाएँ और वास्तुकला', en: 'Caves & Architecture' },
    shortDesc: { mr: 'काळया दगडातील कोरीव शिल्पकला', hi: 'शैलकृत गुफाएँ और प्राचीन शिल्प', en: 'Rock-cut caves & memorials' },
  },
  {
    id: 'wildlife',
    name: { mr: 'वन्यजीव आणि पक्षी अभयारण्य', hi: 'वन्यजीव और पक्षी अभयारण्य', en: 'Wildlife' },
    shortDesc: { mr: 'पाणथळ क्षेत्रे आणि स्थलांतरित पक्षी', hi: 'आर्द्रभूमि और प्रवासी पक्षी', en: 'Wetlands & sanctuaries' },
  },
  {
    id: 'lakes-dams',
    name: { mr: 'तलाव आणि धरणे', hi: 'झीलें और बांध', en: 'Lakes & Dams' },
    shortDesc: { mr: 'गोदावरी आणि सह्याद्री खोऱ्यातील जलाशय', hi: 'नदी संगम और शांत जलाशय', en: 'Reservoirs & river basins' },
  },
  {
    id: 'weekend-getaways',
    name: { mr: 'वीकेंड भटकंती', hi: 'वीकेंड भ्रमण', en: 'Weekend Getaways' },
    shortDesc: { mr: '१ ते २ दिवसांच्या निवांत सहली', hi: '१ से २ दिन की सुगम यात्राएँ', en: '1–2 day regional escapes' },
  },
];
