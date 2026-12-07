import { IMAGES } from './images';
import type {
  DistrictId,
  DistrictInfo,
  Language,
  LocalizedText,
  MaharashtraDivisionId,
  RegionId,
} from '../types/content';

/**
 * Verified Maharashtra Administrative & Geographic Overview
 * Based on official Government of Maharashtra administrative divisions (6 Divisions, 36 Districts).
 */
export const MAHARASHTRA_VERIFIED_FACTS = {
  totalAreaSqKm: '3,07,713',
  totalDivisions: 6,
  totalDistricts: 36,
  coastlineKm: '720',
  highestPeak: {
    mr: 'कळसूबाई शिखर (१,६४६ मीटर · अहिल्यानगर–नाशिक सीमा)',
    hi: 'कलसूबाई शिखर (१,६४६ मीटर · अहिल्यानगर–नाशिक सीमा)',
    en: 'Kalsubai Peak (1,646 m · Ahilyanagar–Nashik border)',
  },
  capital: {
    mr: 'मुंबई (राजधानी) · नागपूर (हिवाळी राजधानी)',
    hi: 'मुंबई (राजधानी) · नागपुर (शीतकालीन राजधानी)',
    en: 'Mumbai (State Capital) · Nagpur (Winter Capital)',
  },
  unescoCount: 6,
  tigerReservesCount: 6,
  jyotirlingaCount: 5,
} as const;

/**
 * Complete verified list of all 36 official districts of Maharashtra grouped by their 6 administrative divisions.
 */
export const MAHARASHTRA_DISTRICTS: DistrictInfo[] = [
  // 1. Konkan Division (7 districts)
  { id: 'mumbai-city', divisionId: 'konkan-division', name: { mr: 'मुंबई शहर', hi: 'मुंबई शहर', en: 'Mumbai City' } },
  { id: 'mumbai-suburban', divisionId: 'konkan-division', name: { mr: 'मुंबई उपनगर', hi: 'मुंबई उपनगर', en: 'Mumbai Suburban' } },
  { id: 'thane', divisionId: 'konkan-division', name: { mr: 'ठाणे', hi: 'ठाणे', en: 'Thane' } },
  { id: 'palghar', divisionId: 'konkan-division', name: { mr: 'पालघर', hi: 'पालघर', en: 'Palghar' } },
  { id: 'raigad', divisionId: 'konkan-division', name: { mr: 'रायगड', hi: 'रायगढ़', en: 'Raigad' } },
  { id: 'ratnagiri', divisionId: 'konkan-division', name: { mr: 'रत्नागिरी', hi: 'रत्नागिरी', en: 'Ratnagiri' } },
  { id: 'sindhudurg', divisionId: 'konkan-division', name: { mr: 'सिंधुदुर्ग', hi: 'सिंधुदुर्ग', en: 'Sindhudurg' } },

  // 2. Pune / Western Maharashtra Division (5 districts)
  { id: 'pune', divisionId: 'pune-division', name: { mr: 'पुणे', hi: 'पुणे', en: 'Pune' } },
  { id: 'satara', divisionId: 'pune-division', name: { mr: 'सातारा', hi: 'सातारा', en: 'Satara' } },
  { id: 'sangli', divisionId: 'pune-division', name: { mr: 'सांगली', hi: 'सांगली', en: 'Sangli' } },
  { id: 'solapur', divisionId: 'pune-division', name: { mr: 'सोलापूर', hi: 'सोलापुर', en: 'Solapur' } },
  { id: 'kolhapur', divisionId: 'pune-division', name: { mr: 'कोल्हापूर', hi: 'कोल्हापुर', en: 'Kolhapur' } },

  // 3. Nashik / North Maharashtra Division (5 districts)
  { id: 'nashik', divisionId: 'nashik-division', name: { mr: 'नाशिक', hi: 'नाशिक', en: 'Nashik' } },
  { id: 'ahilyanagar', divisionId: 'nashik-division', name: { mr: 'अहिल्यानगर (अहमदनगर)', hi: 'अहिल्यानगर (अहमदनगर)', en: 'Ahilyanagar (Ahmednagar)' } },
  { id: 'dhule', divisionId: 'nashik-division', name: { mr: 'धुळे', hi: 'धुले', en: 'Dhule' } },
  { id: 'jalgaon', divisionId: 'nashik-division', name: { mr: 'जळगाव', hi: 'जलगांव', en: 'Jalgaon' } },
  { id: 'nandurbar', divisionId: 'nashik-division', name: { mr: 'नंदुरबार', hi: 'नंदुरबार', en: 'Nandurbar' } },

  // 4. Chhatrapati Sambhajinagar / Marathwada Division (8 districts)
  { id: 'chhatrapati-sambhajinagar', divisionId: 'sambhajinagar-division', name: { mr: 'छत्रपती संभाजीनगर', hi: 'छत्रपति संभाजीनगर', en: 'Chhatrapati Sambhajinagar' } },
  { id: 'jalna', divisionId: 'sambhajinagar-division', name: { mr: 'जालना', hi: 'जालना', en: 'Jalna' } },
  { id: 'beed', divisionId: 'sambhajinagar-division', name: { mr: 'बीड', hi: 'बीड', en: 'Beed' } },
  { id: 'latur', divisionId: 'sambhajinagar-division', name: { mr: 'लातूर', hi: 'लातूर', en: 'Latur' } },
  { id: 'dharashiv', divisionId: 'sambhajinagar-division', name: { mr: 'धाराशिव (उस्मानाबाद)', hi: 'धाराशिव (उस्मानाबाद)', en: 'Dharashiv (Osmanabad)' } },
  { id: 'nanded', divisionId: 'sambhajinagar-division', name: { mr: 'नांदेड', hi: 'नांदेड़', en: 'Nanded' } },
  { id: 'parbhani', divisionId: 'sambhajinagar-division', name: { mr: 'परभणी', hi: 'परभणी', en: 'Parbhani' } },
  { id: 'hingoli', divisionId: 'sambhajinagar-division', name: { mr: 'हिंगोली', hi: 'हिंगोली', en: 'Hingoli' } },

  // 5. Amravati / Western Vidarbha Division (5 districts)
  { id: 'amravati', divisionId: 'amravati-division', name: { mr: 'अमरावती', hi: 'अमरावती', en: 'Amravati' } },
  { id: 'akola', divisionId: 'amravati-division', name: { mr: 'अकोला', hi: 'अकोला', en: 'Akola' } },
  { id: 'buldhana', divisionId: 'amravati-division', name: { mr: 'बुलढाणा', hi: 'बुलढाणा', en: 'Buldhana' } },
  { id: 'washim', divisionId: 'amravati-division', name: { mr: 'वाशीम', hi: 'वाशिम', en: 'Washim' } },
  { id: 'yavatmal', divisionId: 'amravati-division', name: { mr: 'यवतमाळ', hi: 'यवतमाल', en: 'Yavatmal' } },

  // 6. Nagpur / Eastern Vidarbha Division (6 districts)
  { id: 'nagpur', divisionId: 'nagpur-division', name: { mr: 'नागपूर', hi: 'नागपुर', en: 'Nagpur' } },
  { id: 'wardha', divisionId: 'nagpur-division', name: { mr: 'वर्धा', hi: 'वर्धा', en: 'Wardha' } },
  { id: 'bhandara', divisionId: 'nagpur-division', name: { mr: 'भंडारा', hi: 'भंडारा', en: 'Bhandara' } },
  { id: 'gondia', divisionId: 'nagpur-division', name: { mr: 'गोंदिया', hi: 'गोंदिया', en: 'Gondia' } },
  { id: 'chandrapur', divisionId: 'nagpur-division', name: { mr: 'चंद्रपूर', hi: 'चंद्रपुर', en: 'Chandrapur' } },
  { id: 'gadchiroli', divisionId: 'nagpur-division', name: { mr: 'गडचिरोली', hi: 'गढ़चिरौली', en: 'Gadchiroli' } },
];

export function getDistrictById(id: DistrictId): DistrictInfo | undefined {
  return MAHARASHTRA_DISTRICTS.find((d) => d.id === id);
}

export function getDistrictLabel(id: DistrictId, lang: Language): string {
  return getDistrictById(id)?.name[lang] || id;
}

export interface MaharashtraDivisionGuide {
  id: MaharashtraDivisionId;
  code: string;
  officialName: LocalizedText;
  culturalSubtitle: LocalizedText;
  headquarters: LocalizedText;
  areaSqKm: string;
  coverImage: string;
  districtIds: DistrictId[];
  linkedRegionRouteId: RegionId;
  overview: LocalizedText;
  geographyAndRivers: LocalizedText;
  verifiedLandmarks: LocalizedText[];
  heritageAndNatureHighlights: LocalizedText;
  bestSeasonAndClimate: LocalizedText;
  connectivity: {
    road: LocalizedText;
    rail: LocalizedText;
    air: LocalizedText;
  };
  cuisineAndCulture: LocalizedText;
}

/**
 * Separate Verified Data Module for the Dedicated Maharashtra Regions Page.
 * Covers all 6 official administrative divisions and 36 districts with verified geographical,
 * heritage, UNESCO, wildlife, and connectivity facts.
 */
export const MAHARASHTRA_REGIONS_GUIDE: MaharashtraDivisionGuide[] = [
  {
    id: 'konkan-division',
    code: '01',
    officialName: {
      mr: 'कोकण विभाग',
      hi: 'कोंकण संभाग',
      en: 'Konkan Division',
    },
    culturalSubtitle: {
      mr: '७२० किमी अरबी समुद्रकिनारा, जलदुर्ग व मुंबई महानगर',
      hi: '७२० किमी अरब सागर तट, समुद्री दुर्ग एवं मुंबई महानगर',
      en: '720 km Arabian Sea Coastline, Sea Forts & Mumbai Metropolitan Belt',
    },
    headquarters: {
      mr: 'नवी मुंबई (कोकण भवन, बेलापूर)',
      hi: 'नवी मुंबई (कोंकण भवन, बेलापुर)',
      en: 'Navi Mumbai (Konkan Bhavan, Belapur)',
    },
    areaSqKm: '30,728',
    coverImage: IMAGES.konkanCoast,
    districtIds: [
      'mumbai-city',
      'mumbai-suburban',
      'thane',
      'palghar',
      'raigad',
      'ratnagiri',
      'sindhudurg',
    ],
    linkedRegionRouteId: 'konkan',
    overview: {
      mr: 'पश्चिमेला अरबी समुद्र आणि पूर्वेला सह्याद्रीची पर्वतरांग यांच्या मधोमध पसरलेला कोकण विभाग महाराष्ट्रातील ७ किनारी जिल्ह्यांचा समावेश करतो. छत्रपती शिवाजी महाराजांची राजधानी किल्ले रायगड, सिंधुदुर्ग व मुरुड-जंजिरा जलदुर्ग, मुंबईतील जागतिक वारसा वास्तू आणि हिरव्यागार खाड्या या विभागाची ओळख आहेत.',
      hi: 'पश्चिम में अरब सागर और पूर्व में सह्याद्रि पर्वत श्रृंखला के बीच फैला कोंकण संभाग महाराष्ट्र के ७ तटीय जिलों को समाहित करता है। रायगढ़ किला, सिंधुदुर्ग व मुरुड-जंजीरा समुद्री दुर्ग, मुंबई की विश्व धरोहर इमारतें और शांत समुद्र तट इसकी प्रमुख पहचान हैं।',
      en: 'Stretching between the Arabian Sea to the west and the Sahyadri escarpment to the east, Konkan Division encompasses Maharashtra’s 7 coastal districts. It unites Mumbai’s UNESCO heritage monuments, Raigad Fort (capital of Chhatrapati Shivaji Maharaj), historic island sea forts, and palm-fringed laterite beaches.',
    },
    geographyAndRivers: {
      mr: 'पश्चिमवाहिनी नद्या (उल्हास, वैतरणा, सावित्री, वशिष्ठी, शास्त्री, तेरेखोल), जांभ्या दगडाचे सडे, खाड्या आणि मुसळधार नैऋत्य मोसमी पाऊस (वार्षिक २,५०० ते ३,५०० मिमी).',
      hi: 'पश्चिम की ओर बहने वाली नदियाँ (उल्हास, वैतरणा, सावित्री, वशिष्ठी, शास्त्री), लेटराइट पठार, खाड़ियाँ और भारी मानसूनी वर्षा।',
      en: 'Fast-flowing west-bound rivers (Ulhas, Vaitarna, Savitri, Vashishti, Shastri, Terekhol), laterite plateaus, estuarine creeks, and heavy southwest monsoon rainfall (2,500–3,500 mm annually).',
    },
    verifiedLandmarks: [
      {
        mr: 'किल्ले रायगड (रायगड) व किल्ले सिंधुदुर्ग, विजयदुर्ग, मुरुड-जंजिरा जलदुर्ग',
        hi: 'रायगढ़ दुर्ग (रायगढ़) तथा सिंधुदुर्ग, विजयदुर्ग, मुरुड-जंजीरा समुद्री किले',
        en: 'Raigad Fort (Raigad) and historic sea forts: Sindhudurg, Vijaydurg & Murud-Janjira',
      },
      {
        mr: 'मुंबईतील ३ युनेस्को जागतिक वारसा स्थळे: एलिफंटा लेणी, छत्रपती शिवाजी महाराज टर्मिनस (CSMT) आणि व्हिक्टोरियन गॉथिक व आर्ट डेको वास्तू',
        hi: 'मुंबई के ३ यूनेस्को विश्व धरोहर स्थल: एलिफेंटा गुफाएँ, छत्रपति शिवाजी महाराज टर्मिनस (CSMT) एवं विक्टोरियन गॉथिक व आर्ट डेको इमारतें',
        en: '3 UNESCO World Heritage Sites in Mumbai: Elephanta Caves, Chhatrapati Shivaji Maharaj Terminus (CSMT), and Victorian Gothic & Art Deco Ensembles',
      },
      {
        mr: 'गणपतीपुळे, तारकर्ली, देवबाग, हरिहरेश्वर, अलीबाग, माथेरान आणि संजय गांधी राष्ट्रीय उद्यान (कान्हेरी लेणी)',
        hi: 'गणपतिपुले, तारकर्ली, देवबाग, हरिहरेश्वर, अलीबाग, माथेरान और संजय गांधी राष्ट्रीय उद्यान (कान्हेरी गुफाएँ)',
        en: 'Ganpatipule, Tarkarli, Devbag, Harihareshwar, Alibag, Matheran & Sanjay Gandhi National Park (Kanheri Caves)',
      },
    ],
    heritageAndNatureHighlights: {
      mr: '३ युनेस्को वारसा स्थळे · जीआय-टॅग हापूस आंबा (रत्नागिरी व देवगड) · वारली चित्रकला (पालघर).',
      hi: '३ यूनेस्को धरोहर स्थल · जीआई-टैग अल्फांसो आम (रत्नागिरी-देवगढ़) · वारली कला (पालघर)।',
      en: '3 UNESCO World Heritage Sites · GI-tagged Alphonso Mango (Ratnagiri & Devgad) · Traditional Warli tribal art (Palghar).',
    },
    bestSeasonAndClimate: {
      mr: 'ऑक्टोबर ते मार्च (किनारे व जलदुर्गांसाठी उत्तम); जून ते सप्टेंबर (सह्याद्रीचे धबधबे व हिरव्यागार घाटांसाठी). उष्ण व दमट किनारी हवामान.',
      hi: 'अक्टूबर से मार्च (समुद्र तट और किलों के लिए श्रेष्ठ); जून से सितंबर (मानसून और झरनों के लिए)। उष्ण एवं आर्द्र तटीय जलवायु।',
      en: 'October to March for beaches, scuba & sea forts; June to September for lush monsoon ghats & waterfalls. Warm, humid tropical coastal climate.',
    },
    connectivity: {
      road: {
        mr: 'मुंबई–गोवा महामार्ग (NH 66), मुंबई–पुणे द्रुतगती महामार्ग आणि कोकण किनारी मार्ग.',
        hi: 'मुंबई–गोवा राजमार्ग (NH 66), मुंबई–पुणे एक्सप्रेसवे और तटीय सागरी मार्ग।',
        en: 'Mumbai–Goa Highway (NH 66), Mumbai–Pune Expressway, and the coastal Sagari Mahamarg.',
      },
      rail: {
        mr: 'कोकण रेल्वे (रोहा ते सावंतवाडी), मध्य व पश्चिम रेल्वेचे मुंबई उपनगरीय जाळे.',
        hi: 'कोंकण रेलवे (रोहा से सावंतवाड़ी), मध्य और पश्चिम रेलवे का मुंबई नेटवर्क।',
        en: 'Konkan Railway (Roha to Sawantwadi Road) along with Central & Western Railway hubs in Mumbai.',
      },
      air: {
        mr: 'छत्रपती शिवाजी महाराज आंतरराष्ट्रीय विमानतळ (मुंबई) व सिंधुदुर्ग (चिपी) विमानतळ.',
        hi: 'छत्रपति शिवाजी महाराज अंतर्राष्ट्रीय हवाई अड्डा (मुंबई) एवं सिंधुदुर्ग (चिपी) हवाई अड्डा।',
        en: 'Chhatrapati Shivaji Maharaj International Airport (Mumbai) and Sindhudurg (Chipi) Airport.',
      },
    },
    cuisineAndCulture: {
      mr: 'मालवणी मासे व सोलकढी, उकडीचे मोदक, घावणे, कोकम सरबत, आंबोळी आणि दशावतार लोककला.',
      hi: 'मालवणी भोजन और सोलकढ़ी, उकडीचे मोदक, कोकम शरबत, आंबोली और पारंपरिक दशावतार लोकनाट्य।',
      en: 'Malvani coastal cuisine, Solkadhi, steamed Ukadiche Modak, Kokum beverages, and traditional Dashavatar folk theatre.',
    },
  },
  {
    id: 'pune-division',
    code: '02',
    officialName: {
      mr: 'पुणे विभाग (पश्चिम महाराष्ट्र)',
      hi: 'पुणे संभाग (पश्चिम महाराष्ट्र)',
      en: 'Pune Division (Western Maharashtra)',
    },
    culturalSubtitle: {
      mr: 'सह्याद्री गड-किल्ले, कास पठार, भीमाशंकर व सांस्कृतिक राजधानी',
      hi: 'सह्याद्रि दुर्ग, कास पठार, भीमाशंकर एवं सांस्कृतिक राजधानी',
      en: 'Sahyadri Hill Forts, Kaas UNESCO Plateau, Bhimashankar & Cultural Heartland',
    },
    headquarters: {
      mr: 'पुणे',
      hi: 'पुणे',
      en: 'Pune',
    },
    areaSqKm: '57,275',
    coverImage: IMAGES.sahyadriFort,
    districtIds: ['pune', 'satara', 'sangli', 'solapur', 'kolhapur'],
    linkedRegionRouteId: 'pune-region',
    overview: {
      mr: 'पश्चिम महाराष्ट्रातील ५ प्रमुख जिल्ह्यांचा समावेश असलेला पुणे विभाग मराठा स्वराज्याचे ऐतिहासिक केंद्र आहे. शिवनेरी, राजगड, तोरणा, सिंहगड, प्रतापगड आणि पन्हाळा यांसारखे दुर्ग, युनेस्को-मान्यताप्राप्त कास पुष्प पठार, भीमाशंकर ज्योतिर्लिंग, कोल्हापूरचे अंबाबाई मंदिर व पंढरपूर तीर्थक्षेत्र या विभागात आहेत.',
      hi: 'पश्चिम महाराष्ट्र के ५ जिलों से बना पुणे संभाग मराठा इतिहास, शिक्षा और सह्याद्रि पर्यटन का प्रमुख केंद्र है। शिवनेरी, राजगढ़, सिंहगढ़, प्रतापगढ़ व पन्हाला दुर्ग, यूनेस्को कास पठार, भीमाशंकर ज्योतिर्लिंग, कोल्हापुर महालक्ष्मी और पंढरपुर यहीं स्थित हैं।',
      en: 'Comprising 5 districts across Western Maharashtra, Pune Division is the historical heartland of the Maratha Empire and modern cultural-educational hub. It encompasses iconic hill forts, the UNESCO-listed Kaas Plateau, Bhimashankar Jyotirlinga, Kolhapur’s Mahalaxmi Temple, and Pandharpur.',
    },
    geographyAndRivers: {
      mr: 'कृष्णा, भीमा, पंचगंगा, कोयना, मुळा-मुठा व नीरा नद्यांची सुपीक खोरी; पश्चिमेस उंच सह्याद्री पठारे (महाबळेश्वर १,४३८ मी) तर पूर्वेस दख्खनचे पठार.',
      hi: 'कृष्णा, भीमा, पंचगंगा, कोयना, मुला-मुठा नदियों की घाटियाँ; पश्चिम में महाबलेश्वर (१,४३८ मी) जैसे पठार व पूर्व में दक्कन का मैदानी क्षेत्र।',
      en: 'Fertile Krishna, Bhima, Koyna, Panchganga, and Mula-Mutha river basins; elevated Sahyadri plateaus (Mahabaleshwar at 1,438 m) descending eastward into the Deccan plateau.',
    },
    verifiedLandmarks: [
      {
        mr: 'कास पठार (सातारा) — युनेस्को पश्चिम घाट जागतिक नैसर्गिक वारसा स्थळ (ऑगस्ट–ऑक्टोबर रानफुलांचा बहर)',
        hi: 'कास पठार (सातारा) — यूनेस्को पश्चिमी घाट विश्व प्राकृतिक धरोहर स्थल (अगस्त–अक्टूबर फूलों की घाटी)',
        en: 'Kaas Plateau (Satara) — UNESCO Western Ghats World Natural Heritage Site renowned for seasonal wildflowers (Aug–Oct)',
      },
      {
        mr: 'भीमाशंकर ज्योतिर्लिंग व वन्यजीव अभयारण्य (पुणे), श्री महालक्ष्मी मंदिर (कोल्हापूर) आणि श्री विठ्ठल-रुक्मिणी मंदिर (पंढरपूर, सोलापूर)',
        hi: 'भीमाशंकर ज्योतिर्लिंग एवं अभयारण्य (पुणे), महालक्ष्मी मंदिर (कोल्हापुर) तथा श्री विठ्ठल-रुक्मिणी मंदिर (पंढरपुर, सोलापुर)',
        en: 'Bhimashankar Jyotirlinga & Wildlife Sanctuary (Pune), Mahalaxmi Temple (Kolhapur), and Vitthal-Rukmini Temple (Pandharpur, Solapur)',
      },
      {
        mr: 'किल्ले शिवनेरी, राजगड, सिंहगड, लोहगड, प्रतापगड, पन्हाळा, महाबळेश्वर–पाचगणी, लोणावळा–खंडाळा, कार्ला–भाजे लेणी आणि सह्याद्री व्याघ्र प्रकल्प',
        hi: 'शिवनेरी, राजगढ़, सिंहगढ़, लोहगढ़, प्रतापगढ़, पन्हाला दुर्ग, महाबलेश्वर–पंचगनी, लोनावाला, कार्ला–भाजे गुफाएँ एवं सह्याद्रि टाइगर रिज़र्व',
        en: 'Shivneri, Rajgad, Sinhagad, Lohagad, Pratapgad & Panhala forts, Mahabaleshwar–Panchgani, Lonavala, Karla–Bhaja Caves & Sahyadri Tiger Reserve',
      },
    ],
    heritageAndNatureHighlights: {
      mr: 'युनेस्को पश्चिम घाट (कास पठार व कोयना–चांदोली सह्याद्री व्याघ्र प्रकल्प) · अष्टविनायक गणपती मंदिरे · जीआय-टॅग कोल्हापुरी चप्पल व गूळ.',
      hi: 'यूनेस्को पश्चिमी घाट (कास पठार व सह्याद्रि टाइगर रिज़र्व) · अष्टविनायक मंदिर · जीआई-टैग कोल्हापुरी चप्पल और गुड़।',
      en: 'UNESCO Western Ghats biodiversity (Kaas & Sahyadri Tiger Reserve) · Ashtavinayak circuit · GI-tagged Kolhapuri Chappals & jaggery.',
    },
    bestSeasonAndClimate: {
      mr: 'पावसाळा (जून–सप्टेंबर) गड-किल्ले, लोणावळा व कास पठारासाठी; हिवाळा (ऑक्टोबर–मार्च) महाबळेश्वर, मंदिरे व शहर पर्यटनासाठी अनुकूल.',
      hi: 'मानसून (जून–सितंबर) किलों, लोनावाला व कास पठार के लिए; शीतकाल (अक्टूबर–मार्च) महाबलेश्वर और ऐतिहासिक स्थलों के लिए उत्तम।',
      en: 'Monsoon (June–September) for lush forts, waterfalls & Kaas blooms; Winter (October–March) for Mahabaleshwar, heritage trails & temple towns.',
    },
    connectivity: {
      road: {
        mr: 'मुंबई–पुणे द्रुतगती महामार्ग, पुणे–बंगळूरू महामार्ग (NH 48) आणि पुणे–सोलापूर महामार्ग (NH 65).',
        hi: 'मुंबई–पुणे एक्सप्रेसवे, पुणे–बेंगलुरु राजमार्ग (NH 48) तथा पुणे–सोलापुर राजमार्ग (NH 65)।',
        en: 'Mumbai–Pune Expressway, Pune–Bengaluru Highway (NH 48), and Pune–Solapur Highway (NH 65).',
      },
      rail: {
        mr: 'पुणे जंक्शन, मिरज जंक्शन, सोलापूर जंक्शन आणि कोल्हापूर (छत्रपती शाहू महाराज टर्मिनस).',
        hi: 'पुणे जंक्शन, मिरज जंक्शन, सोलापुर जंक्शन और कोल्हापुर टर्मिनस।',
        en: 'Pune Junction, Miraj Junction, Solapur Junction, and Kolhapur (CSMT) railheads.',
      },
      air: {
        mr: 'पुणे आंतरराष्ट्रीय विमानतळ (लोहगाव) आणि कोल्हापूर विमानतळ.',
        hi: 'पुणे अंतर्राष्ट्रीय हवाई अड्डा और कोल्हापुर हवाई अड्डा।',
        en: 'Pune International Airport (Lohegaon) and Kolhapur Airport.',
      },
    },
    cuisineAndCulture: {
      mr: 'पुणेरी मिसळ, बाकरवडी, कोल्हापुरी तांबडा-पांढरा रस्सा, सातारचे कंदी पेढे, सोलापुरी शेंगदाणा चटणी आणि लावणी व वारी परंपरा.',
      hi: 'पुणेरी मिसल, भाकरवड़ी, कोल्हापुरी तांबड़ा-पांढरा रस्सा, सातारा कंदी पेड़ा, सोलापुरी चटनी और पंढरपुर वारी परंपरा।',
      en: 'Puneri Misal, Bhakarwadi, Kolhapuri Tambda-Pandhra Rassa, Satara Kandi Pedha, Solapuri peanut chutney, and the centuries-old Wari pilgrimage tradition.',
    },
  },
  {
    id: 'nashik-division',
    code: '03',
    officialName: {
      mr: 'नाशिक विभाग (उत्तर महाराष्ट्र / खान्देश)',
      hi: 'नाशिक संभाग (उत्तर महाराष्ट्र / खानदेश)',
      en: 'Nashik Division (North Maharashtra)',
    },
    culturalSubtitle: {
      mr: 'गोदावरी उगम, त्र्यंबकेश्वर ज्योतिर्लिंग, कळसूबाई शिखर व शिर्डी',
      hi: 'गोदावरी उद्गम, त्र्यंबकेश्वर ज्योतिर्लिंग, कलसूबाई शिखर व शिरडी',
      en: 'Godavari Origin, Trimbakeshwar Jyotirlinga, Kalsubai Peak & Shirdi',
    },
    headquarters: {
      mr: 'नाशिक',
      hi: 'नाशिक',
      en: 'Nashik',
    },
    areaSqKm: '57,493',
    coverImage: IMAGES.trimbakeshwarBrahmagiri,
    districtIds: ['nashik', 'ahilyanagar', 'dhule', 'jalgaon', 'nandurbar'],
    linkedRegionRouteId: 'north-maharashtra',
    overview: {
      mr: 'नाशिक, अहिल्यानगर, धुळे, जळगाव आणि नंदुरबार या ५ जिल्ह्यांचा नाशिक विभाग आध्यात्मिक वारसा, सह्याद्री-सातपुडा पर्वतरांगा आणि कृषी-द्राक्ष पंढरी म्हणून प्रसिद्ध आहे. त्र्यंबकेश्वर येथील गोदावरीचा उगम, १२ वर्षांनी भरणारा सिंहस्थ कुंभमेळा, महाराष्ट्रातील सर्वोच्च कळसूबाई शिखर (१,६४६ मी) आणि नांदूर मधमेश्वर रामसर पाणथळ स्थळ येथेच आहेत.',
      hi: 'नाशिक, अहिल्यानगर, धुले, जलगांव और नंदुरबार के ५ जिलों वाला नाशिक संभाग आध्यात्मिक विरासत, सह्याद्रि-सतपुड़ा पर्वतों और अंगूर की खेती के लिए विख्यात है। त्र्यंबकेश्वर ज्योतिर्लिंग, सिंहस्थ कुंभमेला, महाराष्ट्र की सबसे ऊँची चोटी कलसूबाई (१,६४६ मी) और शिरडी यहीं स्थित हैं।',
      en: 'Spanning 5 districts (Nashik, Ahilyanagar, Dhule, Jalgaon, and Nandurbar), Nashik Division blends sacred heritage, Sahyadri & Satpura ranges, and India’s premier vineyard heartland. It hosts the Godavari source at Trimbakeshwar, the 12-yearly Simhastha Kumbh Mela, Maharashtra’s highest summit Kalsubai (1,646 m), and Shirdi.',
    },
    geographyAndRivers: {
      mr: 'दक्षिण भारतातील सर्वात लांब गोदावरी नदीचा ब्रह्मगिरीवर उगम, तापी–पूर्णा व प्रवरा नद्या, सह्याद्रीतील कळसूबाई–हरिश्चंद्रगड रांग आणि उत्तरेस सातपुडा पर्वतरांग (तोरणमाळ).',
      hi: 'ब्रह्मगिरि से गोदावरी नदी का उद्गम, तापी–पूर्णा एवं प्रवरा नदियाँ, सह्याद्रि की कलसूबाई–हरिश्चंद्रगढ़ श्रृंखला तथा उत्तर में सतपुड़ा (तोरणमाल)।',
      en: 'Origin of the Godavari (Peninsular India’s longest river) at Brahmagiri, Tapi–Purna and Pravara basins, the Kalsubai–Harishchandragad massif, and the Satpura range at Toranmal.',
    },
    verifiedLandmarks: [
      {
        mr: 'त्र्यंबकेश्वर ज्योतिर्लिंग, पंचवटी–रामकुंड, पांडवलेणी लेणी, गोंदेश्वर मंदिर (सिन्नर) आणि अंजनेरी पर्वत (नाशिक)',
        hi: 'त्र्यंबकेश्वर ज्योतिर्लिंग, पंचवटी–रामकुंड, पांडवलेणी गुफाएँ, गोंदेश्वर मंदिर (सिन्नर) और अंजनेरी पर्वत (नाशिक)',
        en: 'Trimbakeshwar Jyotirlinga, Panchavati–Ramkund, Pandavleni Caves, Gondeshwar Temple (Sinnar) & Anjaneri Hills (Nashik)',
      },
      {
        mr: 'नांदूर मधमेश्वर पक्षी अभयारण्य — महाराष्ट्रातील पहिले युनेस्को/रामसर आंतरराष्ट्रीय पाणथळ स्थळ (निफाड, नाशिक)',
        hi: 'नांदूर मधमेश्वर पक्षी अभयारण्य — महाराष्ट्र का पहला रामसर अंतर्राष्ट्रीय आर्द्रभूमि स्थल (निफाड़, नाशिक)',
        en: 'Nandur Madhmeshwar Bird Sanctuary — Maharashtra’s first Ramsar Wetland of International Importance (Niphad, Nashik)',
      },
      {
        mr: 'शिर्डी साईबाबा मंदिर, भंडारदरा–रंधा धबधबा, कळसूबाई शिखर, हरिश्चंद्रगड (अहिल्यानगर), सप्तशृंगी गड, इगतपुरी, तोरणमाळ (नंदुरबार) व यावल अभयारण्य (जळगाव)',
        hi: 'शिरडी साईंबाबा मंदिर, भंडारदरा, कलसूबाई शिखर, हरिश्चंद्रगढ़ (अहिल्यानगर), सप्तशृंगी गढ़, इगतपुरी, तोरणमाल (नंदुरबार) और यावल अभयारण्य (जलगांव)',
        en: 'Shirdi Sai Baba Temple, Bhandardara, Kalsubai Peak & Harishchandragad (Ahilyanagar), Saptashrungi Gad, Igatpuri & Toranmal Hill Station (Nandurbar)',
      },
    ],
    heritageAndNatureHighlights: {
      mr: 'महाराष्ट्राचे पहिले रामसर स्थळ (नांदूर मधमेश्वर) · भारताची वाईन व द्राक्ष राजधानी (नाशिक) · महाराष्ट्राचे सर्वोच्च शिखर कळसूबाई (१,६४६ मी).',
      hi: 'महाराष्ट्र का पहला रामसर स्थल · भारत की अंगूर व वाइन राजधानी (नाशिक) · सबसे ऊँचा शिखर कलसूबाई (१,६४६ मी)।',
      en: 'Maharashtra’s first Ramsar Wetland · Wine & Grape Capital of India (Nashik) · Highest peak in Maharashtra — Kalsubai (1,646 m).',
    },
    bestSeasonAndClimate: {
      mr: 'जुलै ते सप्टेंबर इगतपुरी, भंडारदरा व सह्याद्री धबधब्यांसाठी; ऑक्टोबर ते मार्च मंदिर दर्शन, पक्षी निरीक्षण (नांदूर मधमेश्वर) व ट्रेकिंगसाठी उत्तम.',
      hi: 'जुलाई से सितंबर इगतपुरी, भंडारदरा व झरनों के लिए; अक्टूबर से मार्च मंदिर दर्शन, पक्षी अवलोकन और ट्रेकिंग के लिए सर्वोत्तम।',
      en: 'July to September for Igatpuri, Bhandardara & Sahyadri waterfalls; October to March for pilgrimage circuits, winter migratory birds & fort treks.',
    },
    connectivity: {
      road: {
        mr: 'मुंबई–आग्रा महामार्ग (NH 160 / NH 60), नाशिक–पुणे महामार्ग आणि हिंदू हृदयसम्राट बाळासाहेब ठाकरे महाराष्ट्र समृद्धी महामार्ग.',
        hi: 'मुंबई–आगरा राजमार्ग (NH 160 / NH 60), नाशिक–पुणे राजमार्ग और महाराष्ट्र समृद्धि महामार्ग।',
        en: 'Mumbai–Agra Highway (NH 160), Nashik–Pune Highway (NH 60), and the Mumbai–Nagpur Samruddhi Mahamarg.',
      },
      rail: {
        mr: 'नाशिक रोड, मनमाड जंक्शन, भुसावळ जंक्शन, साईनगर शिर्डी आणि अहिल्यानगर रेल्वे स्थानके.',
        hi: 'नाशिक रोड, मनमाड जंक्शन, भुसावल जंक्शन, साईंनगर शिरडी और अहिल्यानगर स्टेशन।',
        en: 'Nashik Road, Manmad Junction, Bhusawal Junction, Sainagar Shirdi, and Ahilyanagar railheads.',
      },
      air: {
        mr: 'नाशिक (ओझर) विमानतळ, शिर्डी आंतरराष्ट्रीय विमानतळ आणि जळगाव विमानतळ.',
        hi: 'नाशिक (ओझर) हवाई अड्डा, शिरडी अंतर्राष्ट्रीय हवाई अड्डा और जलगांव हवाई अड्डा।',
        en: 'Nashik (Ozar) Airport, Shirdi International Airport, and Jalgaon Airport.',
      },
    },
    cuisineAndCulture: {
      mr: 'नाशिकची झणझणीत मिसळ, खान्देशी वांग्याचे भरीत व कळण्याची भाकरी, शेवभाजी, जळगावची केळी आणि द्राक्ष हंगाम.',
      hi: 'नाशिक की प्रसिद्ध मिसल, खानदेशी बैंगन भर्ता व कलना भाकरी, शेवभाजी और जलगांव के प्रसिद्ध केले।',
      en: 'Nashik Misal, Khandeshi Wangyache Bharit with Kalna Bhakri, Shev Bhaji, GI-tagged Jalgaon bananas, and Nashik vineyard harvest.',
    },
  },
  {
    id: 'sambhajinagar-division',
    code: '04',
    officialName: {
      mr: 'छत्रपती संभाजीनगर विभाग (मराठवाडा)',
      hi: 'छत्रपति संभाजीनगर संभाग (मराठवाड़ा)',
      en: 'Chhatrapati Sambhajinagar Division (Marathwada)',
    },
    culturalSubtitle: {
      mr: 'अजिंठा–वेरूळ जागतिक वारसा, ३ ज्योतिर्लिंगे व तख्त सचखंड हजूर साहिब',
      hi: 'अजंता–एलोरा विश्व धरोहर, ३ ज्योतिर्लिंग एवं तख्त सचखंड हजूर साहिब',
      en: 'UNESCO Ajanta & Ellora Caves, 3 Jyotirlingas & Takht Hazur Sahib',
    },
    headquarters: {
      mr: 'छत्रपती संभाजीनगर',
      hi: 'छत्रपति संभाजीनगर',
      en: 'Chhatrapati Sambhajinagar',
    },
    areaSqKm: '64,813',
    coverImage: IMAGES.pandavleniCaves,
    districtIds: [
      'chhatrapati-sambhajinagar',
      'jalna',
      'beed',
      'latur',
      'dharashiv',
      'nanded',
      'parbhani',
      'hingoli',
    ],
    linkedRegionRouteId: 'marathwada',
    overview: {
      mr: 'महाराष्ट्रातील क्षेत्रफळाने सर्वात मोठा आणि सर्वाधिक ८ जिल्ह्यांचा समावेश असलेला मराठवाडा विभाग प्राचीन शैल स्थापत्य आणि अध्यात्माची खाण आहे. युनेस्को जागतिक वारसा यादीतील अजिंठा व वेरूळ लेणी, देवगिरी (दौलताबाद) किल्ला, ३ ज्योतिर्लिंगे (घृष्णेश्वर, औंढा नागनाथ, परळी वैजनाथ), तुळजाभवानी शक्तिपीठ आणि नांदेडचे तख्त सचखंड श्री हजूर साहिब येथे आहेत.',
      hi: 'महाराष्ट्र के सर्वाधिक ८ जिलों वाला मराठवाड़ा संभाग प्राचीन शैल स्थापत्य और अध्यात्म का संगम है। यूनेस्को विश्व धरोहर अजंता और एलोरा की गुफाएँ, देवगिरी किला, ३ ज्योतिर्लिंग (घृष्णेश्वर, औंधा नागनाथ, परली वैजनाथ), तुलजापुर और नांदेड़ का हजूर साहिब गुरुद्वारा यहीं हैं।',
      en: 'Maharashtra’s largest administrative division with 8 districts, Marathwada is a global treasure trove of ancient rock-cut architecture and devotion. It is home to the UNESCO Ajanta and Ellora Caves, Daulatabad Fort, 3 of India’s 12 Jyotirlingas, Tulja Bhavani Shakti Peetha, and Nanded’s Takht Sachkhand Sri Hazur Sahib.',
    },
    geographyAndRivers: {
      mr: 'दख्खन पठाराच्या मध्यवर्ती भागात विस्तार; गोदावरी, मांजरा, पूर्णा, दुधना व पैनगंगा नद्या आणि बालाघाट व अजिंठा डोंगररांगा.',
      hi: 'दक्कन पठार के मध्य क्षेत्र में स्थित; गोदावरी, मांजरा, पूर्णा और पैनगंगा नदियाँ तथा अजंता–बालाघाट पर्वत श्रेणियाँ।',
      en: 'Central Deccan basalt plateau drained by the Godavari, Manjara, Purna, Dudhana, and Penganga rivers, bordered by the Ajanta and Balaghat ranges.',
    },
    verifiedLandmarks: [
      {
        mr: 'अजिंठा लेणी (२रे शतक ई.स.पू.) आणि वेरूळ लेणी — एकसंध कातळात कोरलेले कैलास मंदिर (युनेस्को जागतिक वारसा स्थळे)',
        hi: 'अजंता गुफाएँ और एलोरा गुफाएँ — एकाश्म कैलाश मंदिर (यूनेस्को विश्व धरोहर स्थल)',
        en: 'Ajanta Caves (2nd century BCE murals) & Ellora Caves featuring the monolithic Kailasa Temple — both UNESCO World Heritage Sites',
      },
      {
        mr: '३ पवित्र ज्योतिर्लिंगे: घृष्णेश्वर (वेरूळ), औंढा नागनाथ (हिंगोली) आणि परळी वैजनाथ (बीड)',
        hi: '३ पावन ज्योतिर्लिंग: घृष्णेश्वर (एलोरा), औंधा नागनाथ (हिंगोली) और परली वैजनाथ (बीड)',
        en: '3 Sacred Jyotirlingas: Grishneshwar (Ellora), Aundha Nagnath (Hingoli), and Parli Vaijnath (Beed)',
      },
      {
        mr: 'तख्त सचखंड श्री हजूर साहिब (नांदेड), तुळजाभवानी मंदिर (तुळजापूर, धाराशिव), दौलताबाद (देवगिरी) किल्ला, बीबी का मकबरा, पैठण (जायकवाडी) आणि माहूरगड',
        hi: 'तख्त सचखंड श्री हजूर साहिब (नांदेड़), तुलजा भवानी मंदिर (धाराशिव), दौलताबाद किला, बीबी का मकबरा, पैठण और माहूरगढ़',
        en: 'Takht Sachkhand Sri Hazur Sahib (Nanded), Tulja Bhavani Temple (Dharashiv), Daulatabad Fort, Bibi Ka Maqbara, Paithan & Mahurgad',
      },
    ],
    heritageAndNatureHighlights: {
      mr: '२ जागतिक वारसा लेणी संकुले (अजिंठा–वेरूळ) · पैठणची जीआय-टॅग पैठणी साडी · हिमरू व बिद्री हस्तकला.',
      hi: '२ यूनेस्को विश्व धरोहर गुफा समूह · पैठण की जीआई-टैग पैठणी साड़ी · हिमरू शॉल हस्तकला।',
      en: '2 UNESCO World Heritage Cave complexes · GI-tagged Paithani silk sarees (Paithan) · Traditional Himroo weaving.',
    },
    bestSeasonAndClimate: {
      mr: 'ऑक्टोबर ते मार्च लेणी, किल्ले आणि तीर्थक्षेत्रांच्या प्रवासासाठी सर्वात आल्हाददायक; पावसाळ्यात अजिंठा–वेरूळ परिसरात हिरवाई व धबधबे खुलतात.',
      hi: 'अक्टूबर से मार्च गुफाओं, किलों और तीर्थ यात्रा के लिए सर्वश्रेष्ठ समय; मानसून में अजंता–एलोरा की पहाड़ियाँ हरी-भरी हो जाती हैं।',
      en: 'October to March offers comfortable daytime temperatures for exploring caves and forts; monsoon turns the Ajanta–Ellora escarpments emerald green.',
    },
    connectivity: {
      road: {
        mr: 'समृद्धी महामार्ग (मुंबई–नागपूर), धुळे–सोलापूर महामार्ग (NH 52) आणि हैदराबाद–नांदेड मार्ग.',
        hi: 'समृद्धि महामार्ग, धुले–सोलापुर राजमार्ग (NH 52) तथा हैदराबाद–नांदेड़ मार्ग।',
        en: 'Samruddhi Mahamarg Expressway, Dhule–Solapur Highway (NH 52), and direct highway links to Pune & Hyderabad.',
      },
      rail: {
        mr: 'छत्रपती संभाजीनगर, हुजूर साहिब नांदेड, परभणी, लातूर व जालना रेल्वे स्थानके.',
        hi: 'छत्रपति संभाजीनगर, हजूर साहिब नांदेड़, परभणी, लातूर और जालना रेलवे स्टेशन।',
        en: 'Chhatrapati Sambhajinagar, Hazur Sahib Nanded, Parbhani, Latur, and Jalna rail junctions.',
      },
      air: {
        mr: 'छत्रपती संभाजीनगर (चिकलठाणा) विमानतळ आणि श्री गुरु गोबिंद सिंग जी विमानतळ (नांदेड).',
        hi: 'छत्रपति संभाजीनगर हवाई अड्डा और श्री गुरु गोबिंद सिंह जी हवाई अड्डा (नांदेड़)।',
        en: 'Chhatrapati Sambhajinagar Airport and Shri Guru Gobind Singh Ji Airport (Nanded).',
      },
    },
    cuisineAndCulture: {
      mr: 'मराठवाडी ज्वारीची भाकरी, ठेचा, काळा मसाला आमटी, हुर्डा पार्टी, नान खलिया व संत परंपरेचा समृद्ध सांस्कृतिक वारसा.',
      hi: 'मराठवाड़ी ज्वार भाकरी, ठेचा, काला मसाला व्यंजन, हुर्डा पार्टी और संत साहित्य की समृद्ध परंपरा।',
      en: 'Marathwada Jowar Bhakri, fiery Thecha, Kala Masala curries, winter Hurda feasts, and deep roots of Maharashtra’s Bhakti saint heritage.',
    },
  },
  {
    id: 'amravati-division',
    code: '05',
    officialName: {
      mr: 'अमरावती विभाग (पश्चिम विदर्भ / वऱ्हाड)',
      hi: 'अमरावती संभाग (पश्चिम विदर्भ / बरार)',
      en: 'Amravati Division (Western Vidarbha)',
    },
    culturalSubtitle: {
      mr: 'मेळघाट व्याघ्र प्रकल्प, चिखलदरा, लोणार सरोवर व संत गजानन महाराज शेगाव',
      hi: 'मेलघाट टाइगर रिज़र्व, चिखलदरा, लोनार झील व संत गजानन महाराज शेगांव',
      en: 'Melghat Tiger Reserve, Chikhaldara Hills, Lonar Crater & Shegaon',
    },
    headquarters: {
      mr: 'अमरावती',
      hi: 'अमरावती',
      en: 'Amravati',
    },
    areaSqKm: '46,027',
    coverImage: IMAGES.sahyadriWaterfall,
    districtIds: ['amravati', 'akola', 'buldhana', 'washim', 'yavatmal'],
    linkedRegionRouteId: 'vidarbha',
    overview: {
      mr: 'अमरावती, अकोला, बुलढाणा, वाशीम आणि यवतमाळ या ५ जिल्ह्यांचा समावेश असलेला अमरावती (वऱ्हाड) विभाग निसर्ग, भूगर्भशास्त्र आणि अध्यात्माचे अनोखे केंद्र आहे. जगातील दुर्मिळ बेसॉल्ट उल्कापात लोणार सरोवर, सातपुड्यातील चिखलदरा थंड हवेचे ठिकाण, मेळघाट व्याघ्र प्रकल्प आणि शेगावचे संत गजानन महाराज संस्थान येथे आहेत.',
      hi: 'अमरावती, अकोला, बुलढाणा, वाशिम और यवतमाल के ५ जिलों वाला अमरावती (पश्चिम विदर्भ) संभाग प्रकृति और अध्यात्म का अद्भुत संगम है। विश्व प्रसिद्ध लोनार उल्कापिंड झील, चिखलदरा हिल स्टेशन, मेलघाट टाइगर रिज़र्व और शेगांव यहीं स्थित हैं।',
      en: 'Covering 5 Western Vidarbha districts (Amravati, Akola, Buldhana, Washim, and Yavatmal), Amravati Division combines rare geology, Satpura forests, and devotion. It is home to the world-famous Lonar Meteorite Crater Lake, Chikhaldara hill station, Melghat Tiger Reserve, and Shegaon.',
    },
    geographyAndRivers: {
      mr: 'उत्तरेला सातपुडा गाविलगड पर्वतरांग (वैराट व चिखलदरा १,११८ मी), पूर्णा, वर्धा, पैनगंगा व तापी खोरे आणि काळी सुपीक कापूस मृदा.',
      hi: 'उत्तर में सतपुड़ा–गाविलगढ़ पर्वत श्रृंखला (चिखलदरा १,११८ मी), पूर्णा, वर्धा व पैनगंगा नदियाँ और उपजाऊ काली मिट्टी।',
      en: 'Northern Satpura–Gawilgad hills (Chikhaldara at 1,118 m), Purna, Wardha, and Penganga river basins, and fertile black cotton plains.',
    },
    verifiedLandmarks: [
      {
        mr: 'लोणार सरोवर (बुलढाणा) — बेसॉल्ट खडकात उल्कापाताने तयार झालेले अद्वितीय खाऱ्या पाण्याचे रामसर सरोवर व प्राचीन दैत्यसूदन मंदिर',
        hi: 'लोनार झील (बुलढाणा) — बेसाल्ट चट्टान में उल्कापात से बनी विश्व प्रसिद्ध रामसर झील एवं दैत्यसूदन मंदिर',
        en: 'Lonar Crater Lake (Buldhana) — Rare hypervelocity meteorite impact lake in Deccan basalt (Ramsar Wetland) & Daitya Sudan Temple',
      },
      {
        mr: 'मेळघाट व्याघ्र प्रकल्प (१९७४ मध्ये भारतातील पहिल्या ९ प्रोजेक्ट टायगर प्रकल्पांपैकी एक) व चिखलदरा हिल स्टेशन (अमरावती)',
        hi: 'मेलघाट टाइगर रिज़र्व (भारत के प्रथम प्रोजेक्ट टाइगर अभयारण्यों में से एक) और चिखलदरा हिल स्टेशन (अमरावती)',
        en: 'Melghat Tiger Reserve (among India’s original Project Tiger reserves, est. 1974) & Chikhaldara Hill Station (Amravati)',
      },
      {
        mr: 'श्री संत गजानन महाराज संस्थान व आनंद सागर (शेगाव, बुलढाणा), गाविलगड व नरनाळा किल्ला, श्री अंबादेवी मंदिर (अमरावती) आणि टिपेश्वर अभयारण्य (यवतमाळ)',
        hi: 'श्री संत गजानन महाराज संस्थान (शेगांव), गाविलगढ़ व नरनाला किला, अंबादेवी मंदिर (अमरावती) तथा टिपेश्वर वन्यजीव अभयारण्य (यवतमाल)',
        en: 'Sant Gajanan Maharaj Sansthan (Shegaon), Gawilgad & Narnala forts, Ambadevi Temple (Amravati) & Tipeshwar Wildlife Sanctuary (Yavatmal)',
      },
    ],
    heritageAndNatureHighlights: {
      mr: 'लोणार रामसर भू-वारसा स्थळ · मेळघाट व टिपेश्वर व्याघ्र पर्यटन · चिखलदरा (विदर्भातील एकमेव कॉफी उत्पादक थंड हवेचे ठिकाण).',
      hi: 'लोनार रामसर भू-विरासत स्थल · मेलघाट व टिपेश्वर वन्यजीव सफारी · चिखलदरा (विदर्भ का एकमात्र कॉफी उत्पादक हिल स्टेशन)।',
      en: 'Lonar Ramsar Geo-Heritage Monument · Melghat & Tipeshwar wildlife safaris · Chikhaldara (Vidarbha’s sole coffee-growing hill plateau).',
    },
    bestSeasonAndClimate: {
      mr: 'जुलै ते फेब्रुवारी चिखलदरा, मेळघाट आणि लोणार सरोवरासाठी सर्वोत्तम; उन्हाळ्यात (एप्रिल–मे) टिपेश्वर व मेळघाटात वन्यजीव दर्शनाची संधी जास्त.',
      hi: 'जुलाई से फरवरी चिखलदरा, मेलघाट और लोनार झील के लिए श्रेष्ठ; ग्रीष्मकाल में वन्यजीव सफारी में बाघ दर्शन की संभावना अधिक रहती है।',
      en: 'July to February is ideal for Chikhaldara’s misty valleys and Lonar Lake; October to May is prime safari season across Melghat and Tipeshwar.',
    },
    connectivity: {
      road: {
        mr: 'समृद्धी महामार्ग (अमरावती, वाशीम व बुलढाणा कनेक्टिव्हिटी) आणि राष्ट्रीय महामार्ग NH 53 (मुंबई–कोलकाता कॉरिडॉर).',
        hi: 'समृद्धि महामार्ग और राष्ट्रीय राजमार्ग NH 53 (मुंबई–कोलकाता कॉरिडोर)।',
        en: 'Samruddhi Mahamarg Expressway and National Highway NH 53 (Mumbai–Kolkata corridor).',
      },
      rail: {
        mr: 'बडनेरा जंक्शन (अमरावती), अकोला जंक्शन, शेगाव, मलकापूर आणि वाशीम रेल्वे स्थानके.',
        hi: 'बडनेरा जंक्शन (अमरावती), अकोला जंक्शन, शेगांव और वाशिम रेलवे स्टेशन।',
        en: 'Badnera Junction (Amravati), Akola Junction, Shegaon, and Washim rail stations.',
      },
      air: {
        mr: 'अमरावती (बेलोरा) विमानतळ, अकोला आणि नागपूर आंतरराष्ट्रीय विमानतळ (~१५५ किमी).',
        hi: 'अमरावती हवाई अड्डा एवं निकटतम प्रमुख नागपुर अंतर्राष्ट्रीय हवाई अड्डा (~१५५ किमी)।',
        en: 'Amravati Airport and Dr. Babasaheb Ambedkar International Airport, Nagpur (~155 km).',
      },
    },
    cuisineAndCulture: {
      mr: 'वऱ्हाडी झणझणीत वडाभात, पातोडी रस्सा, रोडगे व वांग्याची भाजी, गिल्या वड्या आणि कोरकू आदिवासी लोकसंस्कृती.',
      hi: 'वरहाडी वड़ाभात, पातोड़ी रस्सा, रोडगे और मेळघाट की कोरकू जनजातीय संस्कृति।',
      en: 'Spicy Varhadi Patodi Rassa, Rodge with brinjal curry, Wada-Bhat, and indigenous Korku tribal heritage of Melghat.',
    },
  },
  {
    id: 'nagpur-division',
    code: '06',
    officialName: {
      mr: 'नागपूर विभाग (पूर्व विदर्भ)',
      hi: 'नागपुर संभाग (पूर्व विदर्भ)',
      en: 'Nagpur Division (Eastern Vidarbha)',
    },
    culturalSubtitle: {
      mr: 'भारताची व्याघ्र राजधानी, ताडोबा–पेंच, झिरो माईल व हिवाळी राजधानी',
      hi: 'भारत की टाइगर कैपिटल, ताडोबा–पेंच, ज़ीरो माइल एवं शीतकालीन राजधानी',
      en: 'Tiger Capital of India, Tadoba & Pench Reserves, Zero Mile & Winter Capital',
    },
    headquarters: {
      mr: 'नागपूर (महाराष्ट्राची हिवाळी राजधानी)',
      hi: 'नागपुर (महाराष्ट्र की शीतकालीन राजधानी)',
      en: 'Nagpur (Winter Capital of Maharashtra)',
    },
    areaSqKm: '51,377',
    coverImage: IMAGES.nandurMadhmeshwar,
    districtIds: ['nagpur', 'wardha', 'bhandara', 'gondia', 'chandrapur', 'gadchiroli'],
    linkedRegionRouteId: 'vidarbha',
    overview: {
      mr: 'नागपूर, वर्धा, भंडारा, गोंदिया, चंद्रपूर आणि गडचिरोली या ६ जिल्ह्यांचा नागपूर विभाग भारताची “व्याघ्र राजधानी” म्हणून ओळखला जातो. ताडोबा-अंधारी, पेंच, नवेगाव-नागझिरा आणि बोर हे जागतिक दर्जाचे व्याघ्र प्रकल्प, दीक्षाभूमी, वर्ध्याचा सेवाग्राम आश्रम आणि नागपूरचे ऐतिहासिक झिरो माईल स्मारक येथेच आहेत.',
      hi: 'नागपुर, वर्धा, भंडारा, गोंदिया, चंद्रपुर और गढ़चिरौली के ६ जिलों वाला नागपुर संभाग भारत की “टाइगर कैपिटल” कहलाता है। ताडोबा-अंधारी, पेंच, नवेगांव-नागझिरा और बोर टाइगर रिज़र्व, दीक्षाभूमि व वर्धा का सेवाग्राम आश्रम यहीं हैं।',
      en: 'Encompassing 6 Eastern Vidarbha districts (Nagpur, Wardha, Bhandara, Gondia, Chandrapur, and Gadchiroli), Nagpur Division is celebrated as the “Tiger Capital of India.” It anchors Tadoba-Andhari, Pench, Navegaon-Nagzira, and Bor Tiger Reserves alongside Deekshabhoomi and Mahatma Gandhi’s Sevagram Ashram.',
    },
    geographyAndRivers: {
      mr: 'वैनगंगा, वर्धा, पेंच, कन्हान व प्राणहिता नद्या, घनदाट सागवान व बांबूची जंगले आणि मध्य भारतातील भौगोलिक मध्यबिंदू (नागपूर).',
      hi: 'वैनगंगा, वर्धा, पेंच, कन्हान और प्राणहिता नदियाँ, सघन सागौन व बांस के वन तथा भारत का भौगोलिक केंद्र (नागपुर)।',
      en: 'Wainganga, Wardha, Pench, Kanhan, and Pranhita river valleys, dense teak and bamboo forests, and the historic Zero Mile geographic marker of India.',
    },
    verifiedLandmarks: [
      {
        mr: 'ताडोबा–अंधारी व्याघ्र प्रकल्प (चंद्रपूर) — महाराष्ट्रातील सर्वात जुने व सर्वात मोठे राष्ट्रीय उद्यान (स्थापना १९५५)',
        hi: 'ताडोबा–अंधारी टाइगर रिज़र्व (चंद्रपुर) — महाराष्ट्र का सबसे प्राचीन एवं सबसे बड़ा राष्ट्रीय उद्यान (स्थापना १९५५)',
        en: 'Tadoba-Andhari Tiger Reserve (Chandrapur) — Maharashtra’s oldest & largest National Park (est. 1955)',
      },
      {
        mr: 'पेंच व्याघ्र प्रकल्प (नागपूर), नवेगाव–नागझिरा व्याघ्र प्रकल्प (गोंदिया–भंडारा), बोर व्याघ्र प्रकल्प (वर्धा) आणि उमरेड–कऱ्हांडला अभयारण्य',
        hi: 'पेंच टाइगर रिज़र्व (नागपुर), नवेगांव–नागझिरा (गोंदिया–भंडारा), बोर टाइगर रिज़र्व (वर्धा) व उमरेड–करांडला अभयारण्य',
        en: 'Pench Tiger Reserve (Nagpur), Navegaon-Nagzira Tiger Reserve (Gondia–Bhandara), Bor Tiger Reserve (Wardha) & Umred-Karhandla Sanctuary',
      },
      {
        mr: 'दीक्षाभूमी व रामटेक गडमंदिर (नागपूर), महात्मा गांधी सेवाग्राम आश्रम व पवनार आश्रम (वर्धा), मार्कंडा देव मंदिर (गडचिरोली) व चंद्रपूर किल्ला',
        hi: 'दीक्षाभूमि एवं रामटेक गढ़मंदिर (नागपुर), महात्मा गांधी सेवाग्राम आश्रम (वर्धा), मार्कंडा देव मंदिर (गढ़चिरौली) और चंद्रपुर किला',
        en: 'Deekshabhoomi & Ramtek Fort Temple (Nagpur), Mahatma Gandhi’s Sevagram Ashram (Wardha), Markanda Deo Temple (Gadchiroli) & Chandrapur Fort',
      },
    ],
    heritageAndNatureHighlights: {
      mr: '४ प्रमुख व्याघ्र प्रकल्प एकाच विभागात · जीआय-टॅग नागपुरी संत्री · सेवाग्राम गांधी वारसा व दीक्षाभूमी स्तूप.',
      hi: 'एक ही संभाग में ४ प्रमुख टाइगर रिज़र्व · जीआई-टैग नागपुरी संतरे · सेवाग्राम और दीक्षाभूमि विरासत।',
      en: '4 Major Tiger Reserves in one division · GI-tagged Nagpur Oranges · Historic Sevagram Ashram & Deekshabhoomi Stupa.',
    },
    bestSeasonAndClimate: {
      mr: 'ऑक्टोबर ते मे व्याघ्र सफारीसाठी (फेब्रुवारी–मे मध्ये पाणवठ्यांवर वाघ दर्शनाची सर्वाधिक शक्यता); नोव्हेंबर ते फेब्रुवारी नागपूर व वर्धा शहर पर्यटनासाठी सर्वोत्तम.',
      hi: 'अक्टूबर से मई जंगल सफारी के लिए (फरवरी–मई में बाघ दर्शन के सर्वाधिक अवसर); नवंबर से फरवरी सांस्कृतिक भ्रमण के लिए श्रेष्ठ।',
      en: 'October to May for wildlife safaris (February–May offers peak tiger sightings near waterholes); November to February for pleasant heritage sightseeing.',
    },
    connectivity: {
      road: {
        mr: 'मुंबई–नागपूर समृद्धी महामार्ग (७०१ किमी), NH 44 (उत्तर–दक्षिण कॉरिडॉर) आणि NH 53 (पूर्व–पश्चिम कॉरिडॉर).',
        hi: 'मुंबई–नागपुर समृद्धि महामार्ग (७०१ किमी), NH 44 (उत्तर–दक्षिण कॉरिडोर) एवं NH 53।',
        en: '701 km Mumbai–Nagpur Samruddhi Mahamarg Expressway, NH 44 (North–South Corridor), and NH 53 (East–West Corridor).',
      },
      rail: {
        mr: 'नागपूर जंक्शन (भारतातील प्रमुख रेल्वे केंद्र), वर्धा, चंद्रपूर (बल्लारशाह) आणि गोंदिया जंक्शन.',
        hi: 'नागपुर जंक्शन, वर्धा, बल्लारशाह (चंद्रपुर) और गोंदिया जंक्शन।',
        en: 'Nagpur Junction (major central rail hub of India), Wardha, Ballarshah (Chandrapur), and Gondia Junction.',
      },
      air: {
        mr: 'डॉ. बाबासाहेब आंबेडकर आंतरराष्ट्रीय विमानतळ (नागपूर) आणि गोंदिया (बिरसी) विमानतळ.',
        hi: 'डॉ. बाबासाहेब आंबेडकर अंतर्राष्ट्रीय हवाई अड्डा (नागपुर) एवं गोंदिया हवाई अड्डा।',
        en: 'Dr. Babasaheb Ambedkar International Airport (Nagpur) and Gondia Airport.',
      },
    },
    cuisineAndCulture: {
      mr: 'नागपुरी सावजी रस्सा, तर्री पोहे, संत्रा बर्फी, गोळाभात आणि गोंडी–विदर्भी लोककला.',
      hi: 'नागपुरी सावजी व्यंजन, तरी पोहा, संतरा बर्फी और गोंडी–विदर्भ लोककला।',
      en: 'Signature Nagpuri Saoji spice cuisine, Tarri Poha, Santra Barfi (orange fudge), and Gondi & Vidarbha folk traditions.',
    },
  },
];
