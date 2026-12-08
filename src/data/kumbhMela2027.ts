import type { Language, LocalizedText } from '../types/content';
import { IMAGES } from './images';

export const KUMBH_ROUTE_SLUG = 'simhastha-kumbh-mela-2027';
export const KUMBH_SUBPATH = `/${KUMBH_ROUTE_SLUG}`;
export const KUMBH_LAST_UPDATED_ISO = '2026-12-08';

export const KUMBH_LAST_UPDATED_LABEL: LocalizedText = {
  mr: '८ डिसेंबर २०२६',
  hi: '८ दिसंबर २०२६',
  en: '8 December 2026',
};

export interface KumbhMilestone {
  id: string;
  isoDate: string;
  dateDisplay: LocalizedText;
  tithi: LocalizedText;
  title: LocalizedText;
  location: LocalizedText;
  note: LocalizedText;
  isAmritSnan?: boolean;
}

export interface KumbhSacredPlace {
  id: string;
  name: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  destinationSlug?: string;
}

export interface KumbhTravelMode {
  id: 'rail' | 'air' | 'road';
  title: LocalizedText;
  verifiedPoints: LocalizedText[];
  pendingNote: LocalizedText;
}

export interface KumbhFaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

export interface KumbhOfficialSource {
  id: string;
  name: LocalizedText;
  authority: LocalizedText;
  url: string;
  description: LocalizedText;
}

export const KUMBH_OFFICIAL_MILESTONES: KumbhMilestone[] = [
  {
    id: 'dhwajarohan',
    isoDate: '2026-10-31',
    dateDisplay: {
      mr: '३१ ऑक्टोबर २०२६ (शनिवार)',
      hi: '३१ अक्टूबर २०२६ (शनिवार)',
      en: '31 October 2026 (Saturday)',
    },
    tithi: {
      mr: 'ध्वजारोहण · सिंहस्थ प्रारंभ',
      hi: 'ध्वजारोहण · सिंहस्थ प्रारंभ',
      en: 'Dhwajarohan · Official Commencement',
    },
    title: {
      mr: 'सिंहस्थ कुंभमेळा ध्वजारोहण सोहळा',
      hi: 'सिंहस्थ कुंभ मेला ध्वजारोहण समारोह',
      en: 'Simhastha Kumbh Mela Flag Hoisting (Dhwajarohan)',
    },
    location: {
      mr: 'रामकुंड (पंचवटी, नाशिक) व कुशावर्त तीर्थ (त्र्यंबकेश्वर)',
      hi: 'रामकुंड (पंचवटी, नाशिक) एवं कुशावर्त तीर्थ (त्र्यंबकेश्वर)',
      en: 'Ramkund (Panchavati, Nashik) & Kushavarta Tirth (Trimbakeshwar)',
    },
    note: {
      mr: 'नाशिक व त्र्यंबकेश्वर येथे पारंपरिक ध्वजारोहणासह सिंहस्थ कुंभमेळा २०२६–२०२८ चा औपचारिक प्रारंभ.',
      hi: 'नाशिक व त्र्यंबकेश्वर में पारंपरिक ध्वजारोहण के साथ सिंहस्थ कुंभ मेला २०२६–२०२८ का औपचारिक प्रारंभ।',
      en: 'Formal ceremonial opening of the 2026–2028 Simhastha cycle simultaneously at Nashik and Trimbakeshwar.',
    },
  },
  {
    id: 'amrit-snan-1',
    isoDate: '2027-08-02',
    dateDisplay: {
      mr: '२ ऑगस्ट २०२७ (सोमवार)',
      hi: '२ अगस्त २०२७ (सोमवार)',
      en: '2 August 2027 (Monday)',
    },
    tithi: {
      mr: 'आषाढ सोमवती अमावास्या',
      hi: 'आषाढ़ सोमवती अमावस्या',
      en: 'Ashadh Somvati Amavasya',
    },
    title: {
      mr: 'प्रथम अमृत स्नान (शाही स्नान)',
      hi: 'प्रथम अमृत स्नान (शाही स्नान)',
      en: 'First Amrit Snan (Shahi Snan)',
    },
    location: {
      mr: 'रामकुंड, नाशिक आणि कुशावर्त तीर्थ, त्र्यंबकेश्वर',
      hi: 'रामकुंड, नाशिक और कुशावर्त तीर्थ, त्र्यंबकेश्वर',
      en: 'Ramkund, Nashik & Kushavarta Tirth, Trimbakeshwar',
    },
    note: {
      mr: 'नाशिक व त्र्यंबकेश्वर दोन्ही तीर्थक्षेत्रांवर एकाच दिवशी प्रथम प्रमुख अमृत स्नान.',
      hi: 'नाशिक और त्र्यंबकेश्वर दोनों तीर्थक्षेत्रों पर एक ही दिन प्रथम प्रमुख अमृत स्नान।',
      en: 'First major holy royal bath observed across both Nashik and Trimbakeshwar.',
    },
    isAmritSnan: true,
  },
  {
    id: 'amrit-snan-2',
    isoDate: '2027-08-31',
    dateDisplay: {
      mr: '३१ ऑगस्ट २०२७ (मंगळवार)',
      hi: '३१ अगस्त २०२७ (मंगलवार)',
      en: '31 August 2027 (Tuesday)',
    },
    tithi: {
      mr: 'श्रावण अमावास्या',
      hi: 'श्रावण अमावस्या',
      en: 'Shravan Amavasya',
    },
    title: {
      mr: 'द्वितीय अमृत स्नान (मुख्य स्नान पर्व)',
      hi: 'द्वितीय अमृत स्नान (प्रमुख स्नान पर्व)',
      en: 'Second Amrit Snan (Peak Bathing Day)',
    },
    location: {
      mr: 'रामकुंड, नाशिक आणि कुशावर्त तीर्थ, त्र्यंबकेश्वर',
      hi: 'रामकुंड, नाशिक और कुशावर्त तीर्थ, त्र्यंबकेश्वर',
      en: 'Ramkund, Nashik & Kushavarta Tirth, Trimbakeshwar',
    },
    note: {
      mr: 'श्रावण अमावास्येला होणारे द्वितीय अमृत स्नान दोन्ही क्षेत्रांवर सर्वाधिक गर्दीच्या प्रमुख पर्वांपैकी एक मानले जाते.',
      hi: 'श्रावण अमावस्या को होने वाला द्वितीय अमृत स्नान दोनों क्षेत्रों में सबसे बड़े स्नान पर्वों में से एक है।',
      en: 'Held on Shravan Amavasya at both Nashik and Trimbakeshwar; historically among the highest-attendance bathing days.',
    },
    isAmritSnan: true,
  },
  {
    id: 'amrit-snan-3-nashik',
    isoDate: '2027-09-11',
    dateDisplay: {
      mr: '११ सप्टेंबर २०२७ (शनिवार)',
      hi: '११ सितंबर २०२७ (शनिवार)',
      en: '11 September 2027 (Saturday)',
    },
    tithi: {
      mr: 'भाद्रपद शुद्ध एकादशी · नाशिक',
      hi: 'भाद्रपद शुक्ल एकादशी · नाशिक',
      en: 'Bhadrapada Shuddha Ekadashi · Nashik',
    },
    title: {
      mr: 'तृतीय अमृत स्नान — नाशिक (वैष्णव आखाडे)',
      hi: 'तृतीय अमृत स्नान — नाशिक (वैष्णव अखाड़े)',
      en: 'Third Amrit Snan — Nashik (Vaishnava Akhadas)',
    },
    location: {
      mr: 'रामकुंड, पंचवटी, नाशिक',
      hi: 'रामकुंड, पंचवटी, नाशिक',
      en: 'Ramkund, Panchavati, Nashik',
    },
    note: {
      mr: 'परंपरेनुसार तृतीय अमृत स्नान नाशिक येथे ११ सप्टेंबर २०२७ रोजी वैष्णव आखाड्यांसह संपन्न होते.',
      hi: 'परंपरा के अनुसार तृतीय अमृत स्नान नाशिक में ११ सितंबर २०२७ को वैष्णव अखाड़ों के साथ संपन्न होता है।',
      en: 'Following tradition, the Third Amrit Snan in Nashik is observed on 11 September 2027 with Vaishnava Akhadas.',
    },
    isAmritSnan: true,
  },
  {
    id: 'amrit-snan-3-trimbak',
    isoDate: '2027-09-12',
    dateDisplay: {
      mr: '१२ सप्टेंबर २०२७ (रविवार)',
      hi: '१२ सितंबर २०२७ (रविवार)',
      en: '12 September 2027 (Sunday)',
    },
    tithi: {
      mr: 'भाद्रपद शुद्ध द्वादशी · त्र्यंबकेश्वर',
      hi: 'भाद्रपद शुक्ल द्वादशी · त्र्यंबकेश्वर',
      en: 'Bhadrapada Shuddha Dwadashi · Trimbakeshwar',
    },
    title: {
      mr: 'तृतीय अमृत स्नान — त्र्यंबकेश्वर (शैव आखाडे)',
      hi: 'तृतीय अमृत स्नान — त्र्यंबकेश्वर (शैव अखाड़े)',
      en: 'Third Amrit Snan — Trimbakeshwar (Shaiva Akhadas)',
    },
    location: {
      mr: 'कुशावर्त तीर्थ, त्र्यंबकेश्वर',
      hi: 'कुशावर्त तीर्थ, त्र्यंबकेश्वर',
      en: 'Kushavarta Tirth, Trimbakeshwar',
    },
    note: {
      mr: 'त्र्यंबकेश्वर येथे शैव आखाड्यांचे तृतीय अमृत स्नान १२ सप्टेंबर २०२७ रोजी कुशावर्त तीर्थावर पार पडते.',
      hi: 'त्र्यंबकेश्वर में शैव अखाड़ों का तृतीय अमृत स्नान १२ सितंबर २०२७ को कुशावर्त तीर्थ पर संपन्न होता है।',
      en: 'At Trimbakeshwar, Shaiva Akhadas observe the Third Amrit Snan on 12 September 2027 at Kushavarta Tirth.',
    },
    isAmritSnan: true,
  },
  {
    id: 'dhwajavatarana',
    isoDate: '2028-07-24',
    dateDisplay: {
      mr: '२४ जुलै २०२८ (सोमवार)',
      hi: '२४ जुलाई २०२८ (सोमवार)',
      en: '24 July 2028 (Monday)',
    },
    tithi: {
      mr: 'ध्वजावतरण · सिंहस्थ सांगता',
      hi: 'ध्वजावतरण · सिंहस्थ समापन',
      en: 'Dhwajavatarana · Official Conclusion',
    },
    title: {
      mr: 'सिंहस्थ कुंभमेळा ध्वजावतरण (सांगता)',
      hi: 'सिंहस्थ कुंभ मेला ध्वजावतरण (समापन)',
      en: 'Simhastha Kumbh Mela Flag Lowering (Conclusion)',
    },
    location: {
      mr: 'नाशिक व त्र्यंबकेश्वर',
      hi: 'नाशिक व त्र्यंबकेश्वर',
      en: 'Nashik & Trimbakeshwar',
    },
    note: {
      mr: 'ध्वजावतरणासह सिंहस्थ कुंभमेळा पर्वकाळाची औपचारिक सांगता.',
      hi: 'ध्वजावतरण के साथ सिंहस्थ कुंभ मेला पर्वकाल का औपचारिक समापन।',
      en: 'Ceremonial lowering of the sacred flag marking the formal conclusion of the Simhastha Kumbh cycle.',
    },
  },
];

export const KUMBH_PENDING_ANNOUNCEMENTS: LocalizedText[] = [
  {
    mr: 'अमृत स्नान दिवशीचे आखाडेनिहाय नेमके वेळापत्रक व मिरवणूक मार्ग (प्रशासन व आखाडा परिषदेकडून अंतिम घोषणा प्रलंबित).',
    hi: 'अमृत स्नान के दिन अखाड़ा-वार सटीक समय सारिणी और जुलूस मार्ग (प्रशासन व अखाड़ा परिषद से अंतिम घोषणा प्रतीक्षित)।',
    en: 'Exact Akhada-wise bathing time slots and procession routes on Amrit Snan days (awaiting final joint notification by NTKMA & Akhada Parishad).',
  },
  {
    mr: 'अंतिम बाह्य पार्किंग (Outer Parking) ठिकाणे, वाहन प्रवेश बंदी क्षेत्र व वाहतूक वळण नकाशे (नाशिक शहर व ग्रामीण पोलिसांकडून जाहीर होणे बाकी).',
    hi: 'अंतिम आउटर पार्किंग स्थल, नो-व्हीकल ज़ोन और ट्रैफिक डायवर्जन मानचित्र (नाशिक पुलिस द्वारा घोषणा प्रतीक्षित)।',
    en: 'Final outer parking zone maps, no-vehicle perimeters, and peak-day traffic diversions (to be notified by Nashik Police & NTKMA).',
  },
  {
    mr: 'MSRTC शटल बसचे अंतिम मार्ग, भाडे व वेळापत्रक तसेच मध्य रेल्वेच्या विशेष कुंभ गाड्यांचे वेळापत्रक.',
    hi: 'MSRTC शटल बस के अंतिम मार्ग, किराया व समय सारिणी तथा मध्य रेलवे की विशेष कुंभ ट्रेनों का कार्यक्रम।',
    en: 'Final MSRTC shuttle bus routes/fares and Central Railway special Kumbh train timetables.',
  },
  {
    mr: 'साधुग्राम / सरकारी तंबू निवास (Tent City) नोंदणी प्रक्रिया, अधिकृत ई-पास व दरपत्रक (अद्याप जाहीर नाही).',
    hi: 'साधुग्राम / सरकारी टेंट सिटी पंजीकरण प्रक्रिया, आधिकारिक ई-पास व शुल्क (अभी घोषित नहीं)।',
    en: 'Official Sadhugram / government tent accommodation booking portals, e-pass procedures, and tariff announcements (not yet published).',
  },
  {
    mr: 'सिंहस्थ २०२७ साठी समर्पित टोल-फ्री कुंभ हेल्पलाइन क्रमांक, हरवले-सापडले केंद्रे व वैद्यकीय शिबिरांचे अचूक नकाशे.',
    hi: 'सिंहस्थ २०२७ के लिए समर्पित टोल-फ्री कुंभ हेल्पलाइन नंबर, खोया-पाया केंद्र व चिकित्सा शिविरों के सटीक मानचित्र।',
    en: 'Dedicated 2027 Kumbh toll-free helpline numbers, lost-and-found booth coordinates, and medical camp maps.',
  },
];

export const KUMBH_SACRED_PLACES: KumbhSacredPlace[] = [
  {
    id: 'ramkund-panchavati',
    name: {
      mr: 'रामकुंड व पंचवटी गोदावरी घाट',
      hi: 'रामकुंड व पंचवटी गोदावरी घाट',
      en: 'Ramkund & Panchavati Godavari Ghats',
    },
    location: { mr: 'पंचवटी, नाशिक', hi: 'पंचवटी, नाशिक', en: 'Panchavati, Nashik' },
    summary: {
      mr: 'नाशिकमधील सिंहस्थ कुंभमेळ्याचे प्रमुख स्नान केंद्र. गोदावरी काठावरील ऐतिहासिक रामकुंड, गोदाघाट व प्राचीन पाषाण मंदिरांचा परिसर.',
      hi: 'नाशिक में सिंहस्थ कुंभ मेले का मुख्य स्नान केंद्र। गोदावरी तट पर स्थित ऐतिहासिक रामकुंड, गोदाघाट व प्राचीन मंदिर परिसर।',
      en: 'Primary holy bathing site in Nashik along the Godavari River, surrounded by centuries-old basalt ghats and temples.',
    },
    destinationSlug: 'panchavati-nashik',
  },
  {
    id: 'trimbakeshwar-kushavarta',
    name: {
      mr: 'त्र्यंबकेश्वर ज्योतिर्लिंग व कुशावर्त तीर्थ',
      hi: 'त्र्यंबकेश्वर ज्योतिर्लिंग एवं कुशावर्त तीर्थ',
      en: 'Trimbakeshwar Jyotirlinga & Kushavarta Tirth',
    },
    location: {
      mr: 'त्र्यंबकेश्वर (नाशिकपासून ~२८ किमी)',
      hi: 'त्र्यंबकेश्वर (नाशिक से ~२८ किमी)',
      en: 'Trimbakeshwar (~28 km from Nashik)',
    },
    summary: {
      mr: 'बारा ज्योतिर्लिंगांपैकी एक प्रमुख तीर्थक्षेत्र. शैव आखाड्यांचे अमृत स्नान येथील पवित्र कुशावर्त तीर्थावर संपन्न होते.',
      hi: 'बारह ज्योतिर्लिंगों में से एक प्रमुख तीर्थ। शैव अखाड़ों का अमृत स्नान यहाँ स्थित पवित्र कुशावर्त तीर्थ पर संपन्न होता है।',
      en: 'One of the twelve Jyotirlingas and the sacred Kushavarta Tirth where Shaiva Akhadas perform their traditional Amrit Snan.',
    },
    destinationSlug: 'trimbakeshwar-jyotirlinga',
  },
  {
    id: 'kalaram-sita-gufa',
    name: {
      mr: 'काळाराम मंदिर, सीता गुंफा व कपालेश्वर मंदिर',
      hi: 'कालाराम मंदिर, सीता गुफा व कपालेश्वर मंदिर',
      en: 'Kalaram Mandir, Sita Gufa & Kapaleshwar Temple',
    },
    location: { mr: 'पंचवटी, नाशिक', hi: 'पंचवटी, नाशिक', en: 'Panchavati, Nashik' },
    summary: {
      mr: 'काळ्या पाषाणातील भव्य काळाराम मंदिर, ऐतिहासिक सीता गुंफा आणि रामकुंडाजवळील प्राचीन कपालेश्वर मंदिर भाविकांच्या दर्शनाची प्रमुख केंद्रे आहेत.',
      hi: 'काले पाषाण से निर्मित भव्य कालाराम मंदिर, सीता गुफा और रामकुंड के समीप स्थित प्राचीन कपालेश्वर मंदिर प्रमुख दर्शन स्थल हैं।',
      en: 'Black-basalt Kalaram Mandir, historic Sita Gufa, and Kapaleshwar Temple overlooking Ramkund form Panchavati’s core darshan circuit.',
    },
    destinationSlug: 'panchavati-nashik',
  },
  {
    id: 'brahmagiri-tapovan',
    name: {
      mr: 'ब्रह्मगिरी पर्वत (गोदावरी उगम) व तपोवन',
      hi: 'ब्रह्मगिरि पर्वत (गोदावरी उद्गम) व तपोवन',
      en: 'Brahmagiri Hill (Godavari Origin) & Tapovan',
    },
    location: {
      mr: 'त्र्यंबकेश्वर व नाशिक पूर्व',
      hi: 'त्र्यंबकेश्वर व नाशिक पूर्व',
      en: 'Trimbakeshwar & East Nashik',
    },
    summary: {
      mr: 'ब्रह्मगिरी पर्वतावर गोदावरी नदीचा उगम मानला जातो, तर नाशिकमधील तपोवन परिसर पारंपरिक साधुग्राम व शांत गोदावरी काठासाठी ओळखला जातो.',
      hi: 'ब्रह्मगिरि पर्वत को गोदावरी का उद्गम स्थल माना जाता है, जबकि नाशिक का तपोवन पारंपरिक साधुग्राम क्षेत्र के रूप में प्रसिद्ध है।',
      en: 'Brahmagiri marks the sacred origin of the Godavari, while Tapovan in Nashik is traditionally associated with the Sadhugram encampment.',
    },
    destinationSlug: 'trimbakeshwar-jyotirlinga',
  },
  {
    id: 'anjaneri-hills',
    name: {
      mr: 'अंजनेरी पर्वत (हनुमान जन्मस्थान)',
      hi: 'अंजनेरी पर्वत (हनुमान जन्मस्थान)',
      en: 'Anjaneri Hills (Birthplace of Lord Hanuman)',
    },
    location: {
      mr: 'नाशिक–त्र्यंबकेश्वर मार्ग',
      hi: 'नाशिक–त्र्यंबकेश्वर मार्ग',
      en: 'Nashik–Trimbakeshwar Road',
    },
    summary: {
      mr: 'नाशिक व त्र्यंबकेश्वर दरम्यान वसलेला ऐतिहासिक किल्ला व हनुमान जन्मस्थान परिसर.',
      hi: 'नाशिक और त्र्यंबकेश्वर के बीच स्थित ऐतिहासिक पर्वत व हनुमान जन्मस्थान तीर्थ।',
      en: 'Sacred hill plateau and revered birthplace of Lord Hanuman located directly along the Nashik–Trimbakeshwar corridor.',
    },
    destinationSlug: 'anjaneri-hills-nashik',
  },
];

export const KUMBH_TRAVEL_MODES: KumbhTravelMode[] = [
  {
    id: 'rail',
    title: {
      mr: 'रेल्वे प्रवास (मध्य रेल्वे)',
      hi: 'रेल यात्रा (मध्य रेलवे)',
      en: 'By Rail (Central Railway)',
    },
    verifiedPoints: [
      {
        mr: 'नाशिक रोड (Nashik Road — NK) हे मुंबई–भुसावळ मुख्य मार्गावरील सर्वात जवळचे प्रमुख रेल्वे स्थानक आहे (पंचवटीपासून ~१० किमी).',
        hi: 'नाशिक रोड (Nashik Road — NK) मुंबई–भुसावल मुख्य रेल मार्ग का निकटतम प्रमुख स्टेशन है (पंचवटी से ~१० किमी)।',
        en: 'Nashik Road (NK) on the Central Railway Mumbai–Bhusawal trunk line is the primary railhead (~10 km from Panchavati).',
      },
      {
        mr: 'भारतीय रेल्वे व मध्य रेल्वेकडून गर्दीचे नियोजन करण्यासाठी नाशिक रोड, देवळाली, ओढा, खेरवाडी आणि कसबे सुकेणे या ५ स्थानकांचा विस्तार व सुविधा विकास केला जात आहे.',
        hi: 'भारतीय रेलवे द्वारा भीड़ प्रबंधन के लिए नाशिक रोड, देवलाली, ओढ़ा, खेरवाड़ी और कसबे सुकेणे — इन ५ स्टेशनों का उन्नयन किया जा रहा है।',
        en: 'Indian Railways and Central Railway are upgrading 5 regional stations — Nashik Road, Deolali, Odha, Kherwadi, and Kasbe Sukene — with expanded platforms, foot-over-bridges, and holding zones.',
      },
      {
        mr: 'नाशिक रोड स्थानक ते रामकुंड दरम्यान भाविकांसाठी ‘रामकाल पथ’ पादचारी मार्गाचे नियोजन व विकास सुरू आहे.',
        hi: 'नाशिक रोड स्टेशन से रामकुंड के बीच श्रद्धालुओं के लिए ‘रामकाल पथ’ पैदल कॉरिडोर विकसित किया जा रहा है।',
        en: 'A dedicated pilgrim pedestrian corridor (“Ramkal Path”) connecting Nashik Road toward Ramkund is under development.',
      },
    ],
    pendingNote: {
      mr: 'अद्याप जाहीर नाही: २०२७ मधील विशेष कुंभमेळा गाड्यांचे वेळापत्रक व स्थानकनिहाय थांबे भारतीय रेल्वेकडून स्नान पर्वापूर्वी जाहीर केले जातील.',
      hi: 'आधिकारिक घोषणा प्रतीक्षित: २०२७ की विशेष कुंभ ट्रेनों की समय सारिणी और स्टेशन-वार ठहराव भारतीय रेलवे द्वारा जारी किए जाएंगे।',
      en: 'Pending Official Announcement: Special 2027 Kumbh train schedules and station-specific halts will be announced by Indian Railways closer to the bathing dates.',
    },
  },
  {
    id: 'air',
    title: {
      mr: 'विमान प्रवास (नाशिक विमानतळ, ओझर)',
      hi: 'हवाई यात्रा (नाशिक हवाई अड्डा, ओझर)',
      en: 'By Air (Nashik Airport, Ozar)',
    },
    verifiedPoints: [
      {
        mr: 'नाशिक विमानतळ (ओझर — ISK) हे शहरापासून सुमारे २०–२४ किमी अंतरावर आहे.',
        hi: 'नाशिक हवाई अड्डा (ओझर — ISK) शहर से लगभग २०–२४ किमी दूर स्थित है।',
        en: 'Nashik Airport at Ozar (ISK) is located approximately 20–24 km from Nashik city.',
      },
      {
        mr: 'महाराष्ट्र राज्य पायाभूत सुविधा विकास महामंडळ (MSIDC) व HAL मार्फत ओझर येथे नवीन एकात्मिक टर्मिनल इमारतीचे विस्तारीकरण सुरू आहे.',
        hi: 'महाराष्ट्र राज्य अवसंरचना विकास निगम (MSIDC) एवं HAL द्वारा ओझर में नए एकीकृत टर्मिनल का विस्तार कार्य प्रगति पर है।',
        en: 'A new integrated terminal building and expanded aircraft/transit apron at Ozar Airport are being executed by MSIDC and HAL.',
      },
      {
        mr: 'आंतरराष्ट्रीय प्रवाशांसाठी छत्रपती शिवाजी महाराज आंतरराष्ट्रीय विमानतळ, मुंबई (~१७० किमी) व पुणे विमानतळ (~२१० किमी) हे पर्यायी मोठे विमानतळ आहेत.',
        hi: 'अंतर्राष्ट्रीय यात्रियों के लिए मुंबई (~१७० किमी) और पुणे (~२१० किमी) प्रमुख निकटतम बड़े हवाई अड्डे हैं।',
        en: 'For international connections, Mumbai (~170 km) and Pune (~210 km) remain the nearest major airports.',
      },
    ],
    pendingNote: {
      mr: 'अद्याप जाहीर नाही: २०२७ कुंभमेळा काळातील अतिरिक्त विमान फेऱ्या व विमानतळ शटल सेवा विमान कंपन्या व प्रशासनाकडून जाहीर केल्या जातील.',
      hi: 'आधिकारिक घोषणा प्रतीक्षित: २०२७ कुंभ के दौरान अतिरिक्त उड़ानें और एयरपोर्ट शटल सेवाएँ एयरलाइंस व प्रशासन द्वारा घोषित की जाएंगी।',
      en: 'Pending Official Announcement: Additional 2027 Kumbh flights and airport shuttle timetables will be published by airlines and airport authorities.',
    },
  },
  {
    id: 'road',
    title: {
      mr: 'रस्ते प्रवास, MSRTC बस व बाह्य पार्किंग',
      hi: 'सड़क यात्रा, MSRTC बस व आउटर पार्किंग',
      en: 'By Road, MSRTC Buses & Outer Parking',
    },
    verifiedPoints: [
      {
        mr: 'नाशिक शहर मुंबईशी राष्ट्रीय महामार्ग १६० (NH-160) व समृद्धी महामार्गाद्वारे, पुण्याशी NH-60 द्वारे आणि त्र्यंबकेश्वरशी राज्य मार्गाने (~२८ किमी) जोडलेले आहे.',
        hi: 'नाशिक शहर मुंबई से NH-160 व समृद्धि महामार्ग, पुणे से NH-60 तथा त्र्यंबकेश्वर से राज्य राजमार्ग (~२८ किमी) द्वारा जुड़ा है।',
        en: 'Nashik connects to Mumbai via NH-160 / Samruddhi Mahamarg access, to Pune via NH-60, and to Trimbakeshwar via a ~28 km state corridor.',
      },
      {
        mr: 'प्रमुख अमृत स्नान दिवशी शहराच्या मुख्य भागात खासगी वाहनांना मर्यादा घालून बाह्य पार्किंग (Outer Parking) ते घाट अशी MSRTC शटल बस व्यवस्था नियोजित आहे.',
        hi: 'प्रमुख अमृत स्नान दिवसों पर शहर के मुख्य क्षेत्र में निजी वाहनों को सीमित कर आउटर पार्किंग से घाटों तक MSRTC शटल बस प्रणाली प्रस्तावित है।',
        en: 'On peak Amrit Snan days, private vehicle entry into core city zones is planned to be restricted, with outer parking hubs linked via MSRTC shuttle buses.',
      },
    ],
    pendingNote: {
      mr: 'अद्याप जाहीर नाही: बाह्य पार्किंगची अचूक ठिकाणे, वाहतूक बंदीच्या वेळा, शटल बस मार्ग व भाडे नाशिक पोलीस व NTKMA कडून अधिकृतपणे जाहीर होणे बाकी आहे.',
      hi: 'आधिकारिक घोषणा प्रतीक्षित: आउटर पार्किंग के सटीक स्थान, नो-एंट्री समय, शटल रूट और किराए की आधिकारिक अधिसूचना नाशिक पुलिस व NTKMA द्वारा जारी की जाएगी।',
      en: 'Pending Official Announcement: Exact outer parking coordinates, peak-day restriction hours, shuttle routes, and fares await formal notification from Nashik Police and NTKMA.',
    },
  },
];

export const KUMBH_EMERGENCY_NUMBERS = [
  {
    number: '112',
    label: {
      mr: 'राष्ट्रीय आपत्कालीन सेवा (पोलीस / अग्निशमन / वैद्यकीय)',
      hi: 'राष्ट्रीय आपातकालीन सेवा (पुलिस / अग्निशमन / चिकित्सा)',
      en: 'National Emergency Response (Police / Fire / Medical)',
    },
  },
  {
    number: '108',
    label: {
      mr: 'महाराष्ट्र आपत्कालीन रुग्णवाहिका सेवा',
      hi: 'महाराष्ट्र आपातकालीन एम्बुलेंस सेवा',
      en: 'Maharashtra Emergency Ambulance Service',
    },
  },
  {
    number: '100',
    label: {
      mr: 'पोलीस नियंत्रण कक्ष',
      hi: 'पुलिस नियंत्रण कक्ष',
      en: 'Police Control Room',
    },
  },
  {
    number: '101',
    label: {
      mr: 'अग्निशमन दल',
      hi: 'अग्निशमन सेवा',
      en: 'Fire & Rescue Services',
    },
  },
  {
    number: '139',
    label: {
      mr: 'भारतीय रेल्वे चौकशी व मदत क्रमांक',
      hi: 'भारतीय रेलवे पूछताछ एवं सहायता नंबर',
      en: 'Indian Railways Enquiry & Assistance',
    },
  },
];

export const KUMBH_FAQS: KumbhFaqItem[] = [
  {
    q: {
      mr: 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभमेळा २०२७ कधी सुरू व समाप्त होत आहे?',
      hi: 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभ मेला २०२७ कब प्रारंभ और समाप्त हो रहा है?',
      en: 'When does the Nashik–Trimbakeshwar Simhastha Kumbh Mela 2027 begin and conclude?',
    },
    a: {
      mr: 'महाराष्ट्र शासन व प्रशासनाने जाहीर केलेल्या अधिकृत वेळापत्रकानुसार सिंहस्थ कुंभमेळ्याचे ध्वजारोहण ३१ ऑक्टोबर २०२६ रोजी होते आणि २४ जुलै २०२८ रोजी ध्वजावतरणासह सांगता होते. प्रमुख अमृत स्नान ऑगस्ट–सप्टेंबर २०२७ मध्ये आहेत.',
      hi: 'महाराष्ट्र सरकार और प्रशासन द्वारा घोषित आधिकारिक कार्यक्रम के अनुसार ध्वजारोहण ३१ अक्टूबर २०२६ को होता है और २४ जुलाई २०२८ को ध्वजावतरण के साथ समापन होता है। प्रमुख अमृत स्नान अगस्त–सितंबर २०२७ में निर्धारित हैं।',
      en: 'Per the official schedule announced by the Government of Maharashtra and the administration, Dhwajarohan (flag hoisting) takes place on 31 October 2026 and Dhwajavatarana (conclusion) is on 24 July 2028, with the three main Amrit Snans in August–September 2027.',
    },
  },
  {
    q: {
      mr: 'सिंहस्थ कुंभमेळा २०२७ मधील अधिकृत अमृत स्नान (शाही स्नान) तारखा कोणत्या आहेत?',
      hi: 'सिंहस्थ कुंभ मेला २०२७ की आधिकारिक अमृत स्नान (शाही स्नान) तिथियाँ कौन-सी हैं?',
      en: 'What are the official Amrit Snan (Shahi Snan) dates for Simhastha Kumbh Mela 2027?',
    },
    a: {
      mr: 'प्रथम अमृत स्नान २ ऑगस्ट २०२७ (आषाढ सोमवती अमावास्या — नाशिक व त्र्यंबकेश्वर), द्वितीय अमृत स्नान ३१ ऑगस्ट २०२७ (श्रावण अमावास्या — नाशिक व त्र्यंबकेश्वर), आणि तृतीय अमृत स्नान ११ सप्टेंबर २०२७ (नाशिक — वैष्णव आखाडे) व १२ सप्टेंबर २०२७ (त्र्यंबकेश्वर — शैव आखाडे) रोजी आहे.',
      hi: 'प्रथम अमृत स्नान २ अगस्त २०२७ (आषाढ़ सोमवती अमावस्या — नाशिक व त्र्यंबकेश्वर), द्वितीय अमृत स्नान ३१ अगस्त २०२७ (श्रावण अमावस्या — नाशिक व त्र्यंबकेश्वर), और तृतीय अमृत स्नान ११ सितंबर २०२७ (नाशिक — वैष्णव अखाड़े) व १२ सितंबर २०२७ (त्र्यंबकेश्वर — शैव अखाड़े) को है।',
      en: 'First Amrit Snan: 2 August 2027 (Ashadh Somvati Amavasya, Nashik & Trimbakeshwar); Second Amrit Snan: 31 August 2027 (Shravan Amavasya, Nashik & Trimbakeshwar); Third Amrit Snan: 11 September 2027 at Nashik (Vaishnava Akhadas) and 12 September 2027 at Trimbakeshwar (Shaiva Akhadas).',
    },
  },
  {
    q: {
      mr: 'नाशिक आणि त्र्यंबकेश्वरमधील तृतीय अमृत स्नानाच्या तारखा वेगवेगळ्या का आहेत?',
      hi: 'नाशिक और त्र्यंबकेश्वर में तृतीय अमृत स्नान की तिथियाँ अलग-अलग क्यों हैं?',
      en: 'Why are the Third Amrit Snan dates different for Nashik and Trimbakeshwar?',
    },
    a: {
      mr: 'पारंपरिक आखाडा पद्धतीनुसार नाशिक (रामकुंड) येथे वैष्णव आखाडे भाद्रपद शुद्ध एकादशीला (११ सप्टेंबर २०२७) स्नान करतात, तर त्र्यंबकेश्वर (कुशावर्त तीर्थ) येथे शैव आखाडे भाद्रपद शुद्ध द्वादशीला (१२ सप्टेंबर २०२७) तृतीय अमृत स्नान करतात.',
      hi: 'पारंपरिक अखाड़ा व्यवस्था के अनुसार नाशिक (रामकुंड) में वैष्णव अखाड़े भाद्रपद शुक्ल एकादशी (११ सितंबर २०२७) को और त्र्यंबकेश्वर (कुशावर्त तीर्थ) में शैव अखाड़े भाद्रपद शुक्ल द्वादशी (१२ सितंबर २०२७) को तृतीय अमृत स्नान करते हैं।',
      en: 'By longstanding Akhada tradition, Vaishnava Akhadas take the Third Amrit Snan at Ramkund, Nashik on Bhadrapada Shuddha Ekadashi (11 September 2027), while Shaiva Akhadas observe it at Kushavarta Tirth, Trimbakeshwar on Bhadrapada Shuddha Dwadashi (12 September 2027).',
    },
  },
  {
    q: {
      mr: 'सिंहस्थ कुंभमेळा २०२७ साठी शासकीय तंबू निवास (Tent City) किंवा ई-पास नोंदणी सुरू झाली आहे का?',
      hi: 'क्या सिंहस्थ कुंभ मेला २०२७ के लिए सरकारी टेंट सिटी या ई-पास पंजीकरण शुरू हो गया है?',
      en: 'Has official government Tent City booking or e-pass registration opened for Kumbh Mela 2027?',
    },
    a: {
      mr: 'अद्याप अधिकृत शासकीय नोंदणी पोर्टल किंवा ई-पास नियम जाहीर झालेले नाहीत. कोणत्याही अनधिकृत एजंट किंवा बनावट संकेतस्थळावर पैसे भरू नका; केवळ simhasthamahakumbh.maharashtra.gov.in वरील अधिकृत सूचनांवरच विश्वास ठेवा.',
      hi: 'अभी तक आधिकारिक सरकारी टेंट पंजीकरण या ई-पास नियम घोषित नहीं किए गए हैं। किसी भी अनधिकृत वेबसाइट पर भुगतान न करें; केवल simhasthamahakumbh.maharashtra.gov.in पर प्रकाशित आधिकारिक सूचनाओं पर ही भरोसा करें।',
      en: 'Official government tent booking or e-pass procedures have not yet been announced. Travelers should avoid unverified booking sites and rely strictly on official updates published at simhasthamahakumbh.maharashtra.gov.in.',
    },
  },
  {
    q: {
      mr: 'अमृत स्नानाच्या दिवशी खासगी वाहने रामकुंड किंवा त्र्यंबकेश्वर मंदिरापर्यंत नेऊ शकतो का?',
      hi: 'क्या अमृत स्नान के दिन निजी वाहन रामकुंड या त्र्यंबकेश्वर मंदिर तक जा सकते हैं?',
      en: 'Can private vehicles drive directly up to Ramkund or Trimbakeshwar temple on Amrit Snan days?',
    },
    a: {
      mr: 'प्रशासनाच्या वाहतूक नियोजनानुसार प्रमुख स्नान दिवशी शहराच्या मुख्य परिसरात खासगी वाहनांना प्रवेश मर्यादित ठेवून बाह्य पार्किंग (Outer Parking) व तेथून MSRTC शटल बसची व्यवस्था केली जाते. अंतिम पार्किंग व वाहतूक नकाशे नाशिक पोलीस व NTKMA कडून जाहीर झाल्यावर अद्यतनित केले जातील.',
      hi: 'प्रशासन की यातायात योजना के अनुसार प्रमुख स्नान दिवसों पर मुख्य क्षेत्र में निजी वाहनों पर प्रतिबंध रहता है और आउटर पार्किंग से MSRTC शटल बसें चलाई जाती हैं। अंतिम पार्किंग व रूट मानचित्र नाशिक पुलिस व NTKMA द्वारा जारी किए जाएंगे।',
      en: 'Under official crowd-management plans, private vehicle access to core ghat zones is restricted on peak bathing days, with outer parking hubs linked via MSRTC shuttle buses. Final parking zones and route maps will be notified by Nashik Police and NTKMA.',
    },
  },
  {
    q: {
      mr: 'अमृत स्नानाशिवाय इतर दिवशी गोदावरी स्नान व दर्शन करता येते का?',
      hi: 'क्या अमृत स्नान के अलावा अन्य दिनों में भी गोदावरी स्नान और दर्शन किया जा सकता है?',
      en: 'Can devotees visit for holy baths and darshan on non-Amrit Snan days?',
    },
    a: {
      mr: 'होय. ३१ ऑक्टोबर २०२६ ते २४ जुलै २०२८ या संपूर्ण सिंहस्थ पर्वकाळात प्रत्येक एकादशी, पौर्णिमा, अमावास्या व इतर दिवशी रामकुंड व त्र्यंबकेश्वर येथे स्नान व दर्शन सुरू असते. ज्येष्ठ नागरिक व कुटुंबांसाठी मुख्य अमृत स्नान व्यतिरिक्तचे दिवस अधिक सोयीचे ठरू शकतात.',
      hi: 'हाँ। ३१ अक्टूबर २०२६ से २४ जुलाई २०२८ तक संपूर्ण सिंहस्थ काल में एकादशी, पूर्णिमा, अमावस्या तथा सामान्य दिनों में भी स्नान व दर्शन उपलब्ध रहता है। वरिष्ठ नागरिकों व परिवारों के लिए गैर-अमृत स्नान दिन अपेक्षाकृत अधिक सुविधाजनक हो सकते हैं।',
      en: 'Yes. Throughout the 31 October 2026 – 24 July 2028 Simhastha period, holy baths and darshan continue on Ekadashi, Purnima, Amavasya (Parva Snan) and regular days, which are generally less crowded for families and senior citizens.',
    },
  },
  {
    q: {
      mr: 'सिंहस्थ कुंभमेळा २०२७ ची अधिकृत माहिती कोठे तपासावी?',
      hi: 'सिंहस्थ कुंभ मेला २०२७ की आधिकारिक जानकारी कहाँ से प्राप्त करें?',
      en: 'Where can pilgrims check verified official updates for Simhastha Kumbh Mela 2027?',
    },
    a: {
      mr: 'सर्व अधिकृत अधिसूचना, वाहतूक बदल, स्नान वेळापत्रक व सुविधांसाठी महाराष्ट्र शासनाचे अधिकृत पोर्टल simhasthamahakumbh.maharashtra.gov.in, नाशिक जिल्हा प्रशासन (nashik.gov.in), नाशिक महानगरपालिका (nmc.gov.in) आणि त्र्यंबकेश्वर देवस्थान ट्रस्ट (trimbakeshwartrust.com) यांची पाहणी करावी.',
      hi: 'सभी आधिकारिक अधिसूचनाओं, यातायात परिवर्तनों, स्नान कार्यक्रम और सुविधाओं के लिए महाराष्ट्र सरकार के आधिकारिक पोर्टल simhasthamahakumbh.maharashtra.gov.in, नाशिक जिला प्रशासन (nashik.gov.in), नाशिक महानगरपालिका (nmc.gov.in) और त्र्यंबकेश्वर देवस्थान ट्रस्ट (trimbakeshwartrust.com) को देखें।',
      en: 'Always verify official schedules, traffic advisories, and pilgrim facilities on the Government of Maharashtra portal (simhasthamahakumbh.maharashtra.gov.in), Nashik District Administration (nashik.gov.in), Nashik Municipal Corporation (nmc.gov.in), and Trimbakeshwar Devasthan Trust (trimbakeshwartrust.com).',
    },
  },
];

export const KUMBH_OFFICIAL_SOURCES: KumbhOfficialSource[] = [
  {
    id: 'ntkma',
    name: {
      mr: 'सिंहस्थ महाकुंभ अधिकृत शासकीय पोर्टल',
      hi: 'सिंहस्थ महाकुंभ आधिकारिक सरकारी पोर्टल',
      en: 'Official Simhastha Mahakumbh Portal',
    },
    authority: {
      mr: 'नाशिक–त्र्यंबकेश्वर कुंभमेळा प्राधिकरण (NTKMA) · महाराष्ट्र शासन',
      hi: 'नाशिक–त्र्यंबकेश्वर कुंभ मेला प्राधिकरण (NTKMA) · महाराष्ट्र सरकार',
      en: 'Nashik–Trimbakeshwar Kumbh Mela Authority (NTKMA) · Govt. of Maharashtra',
    },
    url: 'https://simhasthamahakumbh.maharashtra.gov.in',
    description: {
      mr: 'अधिकृत अमृत स्नान तारखा, सूचना, वाहतूक व भाविक सुविधांसाठी महाराष्ट्र शासनाचे मुख्य संकेतस्थळ.',
      hi: 'आधिकारिक अमृत स्नान तिथियों, अधिसूचनाओं, यातायात एवं यात्री सुविधाओं के लिए मुख्य सरकारी पोर्टल।',
      en: 'Primary Government of Maharashtra portal for official dates, advisories, infrastructure updates, and pilgrim guidelines.',
    },
  },
  {
    id: 'nashik-district',
    name: {
      mr: 'नाशिक जिल्हा प्रशासन',
      hi: 'नाशिक जिला प्रशासन',
      en: 'Nashik District Administration',
    },
    authority: {
      mr: 'जिल्हाधिकारी कार्यालय, नाशिक',
      hi: 'जिलाधिकारी कार्यालय, नाशिक',
      en: 'District Collectorate, Nashik',
    },
    url: 'https://nashik.gov.in',
    description: {
      mr: 'जिल्हास्तरीय अधिकृत आदेश, सार्वजनिक सूचना व कुंभमेळा नियोजन अद्यतने.',
      hi: 'जिला-स्तरीय आधिकारिक आदेश, जन-सूचनाएँ और कुंभ मेला आयोजन अपडेट।',
      en: 'Official district public notices, administrative orders, and regional Kumbh preparedness updates.',
    },
  },
  {
    id: 'nmc',
    name: {
      mr: 'नाशिक महानगरपालिका (NMC)',
      hi: 'नाशिक महानगरपालिका (NMC)',
      en: 'Nashik Municipal Corporation (NMC)',
    },
    authority: {
      mr: 'नागरी सुविधा, स्वच्छता व गोदावरी घाट व्यवस्थापन',
      hi: 'नागरिक सुविधाएँ, स्वच्छता व गोदावरी घाट प्रबंधन',
      en: 'Civic Infrastructure, Sanitation & Godavari Ghat Management',
    },
    url: 'https://www.nmc.gov.in',
    description: {
      mr: 'नाशिक शहरातील पाणीपुरवठा, आरोग्य शिबिरे, स्वच्छता व रस्ते सुविधांची अधिकृत माहिती.',
      hi: 'नाशिक शहर में पेयजल, स्वास्थ्य शिविर, स्वच्छता और शहरी सुविधाओं की आधिकारिक जानकारी।',
      en: 'Official updates on municipal water, sanitation, civic health camps, and Nashik city arrangements.',
    },
  },
  {
    id: 'trimbakeshwar-trust',
    name: {
      mr: 'श्री त्र्यंबकेश्वर देवस्थान ट्रस्ट',
      hi: 'श्री त्र्यंबकेश्वर देवस्थान ट्रस्ट',
      en: 'Shri Trimbakeshwar Devasthan Trust',
    },
    authority: {
      mr: 'अधिकृत मंदिर व्यवस्थापन, त्र्यंबकेश्वर',
      hi: 'आधिकारिक मंदिर प्रबंधन, त्र्यंबकेश्वर',
      en: 'Official Temple Administration, Trimbakeshwar',
    },
    url: 'https://www.trimbakeshwartrust.com',
    description: {
      mr: 'त्र्यंबकेश्वर ज्योतिर्लिंग दर्शन वेळा, पूजा नियम व मंदिराच्या अधिकृत सूचना.',
      hi: 'त्र्यंबकेश्वर ज्योतिर्लिंग दर्शन समय, पूजा नियम व मंदिर की आधिकारिक सूचनाएँ।',
      en: 'Official temple darshan timings, ritual guidelines, and announcements for Trimbakeshwar Jyotirlinga.',
    },
  },
  {
    id: 'msrtc',
    name: {
      mr: 'महाराष्ट्र राज्य मार्ग परिवहन महामंडळ (MSRTC)',
      hi: 'महाराष्ट्र राज्य सड़क परिवहन निगम (MSRTC)',
      en: 'Maharashtra State Road Transport Corporation (MSRTC)',
    },
    authority: {
      mr: 'राज्य परिवहन व शटल बस सेवा',
      hi: 'राज्य परिवहन एवं शटल बस सेवा',
      en: 'State Bus & Kumbh Shuttle Operations',
    },
    url: 'https://msrtc.maharashtra.gov.in',
    description: {
      mr: 'महाराष्ट्रातील विविध शहरांतून नाशिकसाठी एसटी बस व कुंभमेळा विशेष बस सेवा.',
      hi: 'महाराष्ट्र के विभिन्न शहरों से नाशिक के लिए एसटी बस और विशेष कुंभ बस सेवाएँ।',
      en: 'Intercity ST buses across Maharashtra and official Kumbh shuttle service announcements.',
    },
  },
  {
    id: 'indian-railways',
    name: {
      mr: 'भारतीय रेल्वे (Indian Railways)',
      hi: 'भारतीय रेलवे (Indian Railways)',
      en: 'Indian Railways / Central Railway',
    },
    authority: {
      mr: 'रेल्वे मंत्रालय, भारत सरकार',
      hi: 'रेल मंत्रालय, भारत सरकार',
      en: 'Ministry of Railways, Government of India',
    },
    url: 'https://www.indianrailways.gov.in',
    description: {
      mr: 'नाशिक रोड व परिसरातील स्थानकांवरील विशेष रेल्वे गाड्या व प्रवासी सूचना.',
      hi: 'नाशिक रोड एवं आसपास के स्टेशनों की विशेष ट्रेनों और यात्री सूचनाओं का स्रोत।',
      en: 'Official portal for rail connectivity, station upgrades, and special Kumbh train notifications.',
    },
  },
  {
    id: 'mtdc',
    name: {
      mr: 'महाराष्ट्र पर्यटन (MTDC)',
      hi: 'महाराष्ट्र पर्यटन (MTDC)',
      en: 'Maharashtra Tourism (MTDC)',
    },
    authority: {
      mr: 'पर्यटन विभाग, महाराष्ट्र शासन',
      hi: 'पर्यटन विभाग, महाराष्ट्र सरकार',
      en: 'Department of Tourism, Government of Maharashtra',
    },
    url: 'https://www.maharashtratourism.gov.in',
    description: {
      mr: 'नाशिक व महाराष्ट्र पर्यटन मार्गदर्शक माहिती आणि अधिकृत पर्यटन उपक्रम.',
      hi: 'नाशिक और महाराष्ट्र पर्यटन की आधिकारिक जानकारी व पहल।',
      en: 'Official Maharashtra state tourism information and verified visitor advisories.',
    },
  },
];

export const KUMBH_RELATED_DESTINATION_SLUGS = [
  'panchavati-nashik',
  'trimbakeshwar-jyotirlinga',
  'anjaneri-hills-nashik',
  'gondeshwar-temple-sinnar',
] as const;

export const KUMBH_RELATED_BLOG_SLUGS = [
  'panchavati-dawn-walk-nashik',
  'anjaneri-trimbakeshwar-weekend-guide',
  'phalke-smarak-pandavleni-nashik-trail',
] as const;

export function buildKumbhSeoData(lang: Language, origin: string) {
  const cleanOrigin = origin.replace(/\/$/, '');
  const canonicalUrl = `${cleanOrigin}/${lang}${KUMBH_SUBPATH}`;

  const title =
    lang === 'mr'
      ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभमेळा २०२७ – अधिकृत तारखा, अमृत स्नान व संपूर्ण माहिती | भटकंती एक्सप्रेस'
      : lang === 'hi'
        ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभ मेला २०२७ – आधिकारिक तिथियाँ, अमृत स्नान व संपूर्ण गाइड | भटकंती एक्सप्रेस'
        : 'Nashik–Trimbakeshwar Simhastha Kumbh Mela 2027 – Official Dates, Amrit Snan & Pilgrim Guide | Bhatkanti Express';

  const description =
    lang === 'mr'
      ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभमेळा २०२७ ची शासन-प्रमाणित माहिती: ३१ ऑक्टोबर २०२६ ध्वजारोहण, २ ऑगस्ट, ३१ ऑगस्ट व ११–१२ सप्टेंबर २०२७ अमृत स्नान तारखा, तीर्थस्थळे, प्रवास, निवास, सुरक्षा व अधिकृत लिंक.'
      : lang === 'hi'
        ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभ मेला २०२७ की प्रमाणित सरकारी जानकारी: ३१ अक्टूबर २०२६ ध्वजारोहण, २ अगस्त, ३१ अगस्त व ११–१२ सितंबर २०२७ अमृत स्नान तिथियाँ, प्रमुख स्थल, यात्रा, सुरक्षा व आधिकारिक पोर्टल।'
        : 'Verified guide to Nashik–Trimbakeshwar Simhastha Kumbh Mela 2027: official Dhwajarohan (31 Oct 2026), Amrit Snan dates (2 Aug, 31 Aug, 11–12 Sep 2027), sacred sites, rail/air/road travel, safety, FAQs & government portals.';

  const heading =
    lang === 'mr'
      ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभमेळा २०२७'
      : lang === 'hi'
        ? 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभ मेला २०२७'
        : 'Nashik–Trimbakeshwar Simhastha Kumbh Mela 2027';

  const image = IMAGES.panchavatiGhats;
  const absImage = /^https?:\/\//i.test(image)
    ? image
    : `${cleanOrigin}${image.startsWith('/') ? image : `/${image}`}`;

  const eventSchema: Record<string, unknown> = {
    '@type': 'Event',
    name: heading,
    alternateName: 'Simhastha Kumbh Mela 2027 Nashik Trimbakeshwar',
    description,
    url: canonicalUrl,
    image: [absImage],
    startDate: '2026-10-31',
    endDate: '2028-07-24',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    inLanguage: lang,
    location: [
      {
        '@type': 'Place',
        name: 'Ramkund, Panchavati, Nashik',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Nashik',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'Place',
        name: 'Kushavarta Tirth, Trimbakeshwar',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Trimbakeshwar',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
      },
    ],
    organizer: {
      '@type': 'GovernmentOrganization',
      name: 'Nashik–Trimbakeshwar Kumbh Mela Authority (Government of Maharashtra)',
      url: 'https://simhasthamahakumbh.maharashtra.gov.in',
    },
    subEvent: KUMBH_OFFICIAL_MILESTONES.filter((m) => m.isAmritSnan).map((snan) => ({
      '@type': 'Event',
      name: snan.title[lang],
      startDate: snan.isoDate,
      endDate: snan.isoDate,
      location: {
        '@type': 'Place',
        name: snan.location[lang],
      },
    })),
  };

  const faqSchema: Record<string, unknown> = {
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: KUMBH_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q[lang],
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a[lang],
      },
    })),
  };

  return {
    title,
    description,
    heading,
    summary: description,
    image,
    eventSchema,
    faqSchema,
  };
}
