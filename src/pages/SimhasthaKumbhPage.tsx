import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BedDouble,
  BookOpen,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  ExternalLink,
  MapPin,
  PhoneCall,
  Plane,
  Share2,
  ShieldCheck,
  Store,
  Train,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ShareBar } from '../components/ShareBar';
import { BLOG_ARTICLES } from '../data/blogs';
import { DEMO_BUSINESSES } from '../data/businesses';
import { DESTINATIONS } from '../data/destinations';
import { UI } from '../data/i18n';
import { IMAGES } from '../data/images';
import {
  KUMBH_EMERGENCY_NUMBERS,
  KUMBH_FAQS,
  KUMBH_LAST_UPDATED_LABEL,
  KUMBH_OFFICIAL_MILESTONES,
  KUMBH_OFFICIAL_SOURCES,
  KUMBH_PENDING_ANNOUNCEMENTS,
  KUMBH_RELATED_BLOG_SLUGS,
  KUMBH_RELATED_DESTINATION_SLUGS,
  KUMBH_SACRED_PLACES,
  KUMBH_SUBPATH,
  KUMBH_TRAVEL_MODES,
} from '../data/kumbhMela2027';
import type { Language } from '../types/content';
import { buildBusinessProfilePath } from '../utils/router';

interface SimhasthaKumbhPageProps {
  lang: Language;
  onNavigate: (subpath: string) => void;
}

const COPY = {
  mr: {
    kicker: 'शासन-प्रमाणित तीर्थयात्रा मार्गदर्शिका · नाशिक व त्र्यंबकेश्वर',
    title: 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभमेळा २०२७',
    subtitle:
      'महाराष्ट्र शासन, नाशिक–त्र्यंबकेश्वर कुंभमेळा प्राधिकरण (NTKMA), जिल्हा प्रशासन व त्र्यंबकेश्वर देवस्थान यांच्या अधिकृत माहितीवर आधारित संपूर्ण वेळापत्रक, अमृत स्नान तारखा, तीर्थस्थळे, प्रवास, सुविधा व सुरक्षा मार्गदर्शिका.',
    durationLabel: 'अधिकृत कालावधी',
    durationValue: '३१ ऑक्टोबर २०२६ – २४ जुलै २०२८',
    peakLabel: 'प्रमुख अमृत स्नान',
    peakValue: '२ ऑगस्ट · ३१ ऑगस्ट · ११–१२ सप्टेंबर २०२७',
    updatedLabel: 'अद्यतनित तारीख',
    officialPortalBtn: 'अधिकृत शासकीय पोर्टल पहा',
    jumpSnanBtn: 'अमृत स्नान तारखा पहा',
    navLabels: {
      overview: 'इतिहास व महत्त्व',
      dates: 'तारखा व अमृत स्नान',
      places: 'प्रमुख तीर्थस्थळे',
      travel: 'प्रवास माहिती',
      facilities: 'निवास व सुविधा',
      safety: 'सुरक्षा मार्गदर्शक',
      faqs: 'नेहमीचे प्रश्न',
      sources: 'अधिकृत स्रोत',
    },
    historyKicker: '०१ · परंपरा व आध्यात्मिक महत्त्व',
    historyTitle: 'सिंहस्थ कुंभमेळ्याचा इतिहास व धार्मिक महत्त्व',
    historyP1:
      'नाशिक आणि त्र्यंबकेश्वर येथे दर सुमारे १२ वर्षांनी गुरू ग्रह (बृहस्पती) सिंह राशीत प्रवेश करतो तेव्हा ‘सिंहस्थ कुंभमेळा’ साजरा केला जातो. या खगोलीय योगामुळेच नाशिक–त्र्यंबकेश्वर कुंभमेळ्याला ‘सिंहस्थ’ असे विशेष नाव प्राप्त झाले आहे.',
    historyP2:
      'दक्षिण गंगा म्हणून ओळखल्या जाणाऱ्या पवित्र गोदावरी नदीच्या उगमस्थानी (ब्रह्मगिरी, त्र्यंबकेश्वर) आणि पंचवटीतील रामकुंड घाटावर एकाच पर्वकाळात हा महापर्व पार पडतो. परंपरेनुसार नाशिक येथे वैष्णव आखाडे तर त्र्यंबकेश्वर येथे शैव आखाडे प्रमुख स्नान करतात. महाराष्ट्र शासनाने प्रशासकीय स्तरावर पारंपरिक शाही स्नानासाठी ‘अमृत स्नान’ ही संज्ञा अधिकृत केली आहे.',
    datesKicker: '०२ · अधिकृत वेळापत्रक',
    datesTitle: 'अधिकृत तारखा आणि अमृत स्नान वेळापत्रक (२०२६–२०२८)',
    datesIntro:
      'महाराष्ट्र शासन व नाशिक–त्र्यंबकेश्वर कुंभमेळा प्राधिकरणाने जाहीर केलेल्या अधिकृत ध्वजारोहण, तीन मुख्य अमृत स्नान व ध्वजावतरण तारखा खालीलप्रमाणे आहेत.',
    amritTag: 'अमृत स्नान',
    parvaNote:
      'टीप: मुख्य अमृत स्नानांव्यतिरिक्त संपूर्ण सिंहस्थ कालावधीतील एकादशी, पौर्णिमा व अमावास्या या पर्वदिनी गोदावरी स्नान व दर्शन सुरू असते.',
    pendingTitle: 'अद्याप अधिकृतपणे जाहीर न झालेली माहिती',
    pendingIntro:
      'प्रवाशांच्या अचूक माहितीसाठी खालील तपशील अद्याप शासन किंवा प्रशासनाकडून अंतिम स्वरूपात जाहीर झालेले नाहीत. अधिकृत अधिसूचना येताच हे पान अद्यतनित केले जाईल:',
    placesKicker: '०३ · प्रमुख धार्मिक स्थळे',
    placesTitle: 'नाशिक व त्र्यंबकेश्वरमधील प्रमुख तीर्थस्थळे',
    placesIntro:
      'कुंभमेळा काळात स्नान आणि दर्शनासाठी नाशिक व त्र्यंबकेश्वर परिसरातील खालील ऐतिहासिक व धार्मिक स्थळांना सर्वाधिक भाविक भेट देतात.',
    readGuide: 'संपूर्ण मार्गदर्शिका पहा',
    travelKicker: '०४ · प्रवास व दळणवळण',
    travelTitle: 'नाशिक व त्र्यंबकेश्वर येथे कसे पोहोचाल?',
    travelIntro:
      'केंद्र व राज्य शासनामार्फत रेल्वे, विमानतळ व रस्ते पायाभूत सुविधांचे विस्तारीकरण सुरू आहे. खाली फक्त प्रमाणित प्रवास माहिती दिली आहे.',
    facilitiesKicker: '०५ · निवास, साधुग्राम आणि नागरी सुविधा',
    facilitiesTitle: 'निवास व्यवस्था, साधुग्राम व भाविकांसाठी सुविधा',
    stayCardTitle: 'हॉटेल्स, होमस्टे, धर्मशाळा व साधुग्राम',
    stayCardPoints: [
      'नाशिक शहर, पंचवटी, त्र्यंबकेश्वर रोड व इगतपुरी परिसरात विविध हॉटेल्स, रिसॉर्ट्स, होमस्टे व धर्मशाळा उपलब्ध आहेत.',
      'आखाडे व साधू-महंतांसाठी तपोवन व त्र्यंबकेश्वर परिसरात पारंपरिक ‘साधुग्राम’ नियोजित केले जाते.',
      'अमृत स्नान तारखांजवळ निवासस्थानांची मोठी मागणी असल्याने केवळ अधिकृत व प्रमाणित स्रोतांमधूनच आगाऊ चौकशी करावी.',
    ],
    civicCardTitle: 'नागरी व आरोग्य सुविधा नियोजन',
    civicCardPoints: [
      'नाशिक महानगरपालिका (NMC) व NTKMA मार्फत पिण्याचे शुद्ध पाणी, स्वच्छतागृहे, कचरा व्यवस्थापन व गोदावरी घाट सुविधांचे नियोजन सुरू आहे.',
      'गर्दी व्यवस्थापनासाठी सीसीटीव्ही व एआय-आधारित देखरेख प्रणाली, पादचारी मार्ग व प्राथमिक आरोग्य शिबिरांची उभारणी प्रस्तावित आहे.',
    ],
    safetyKicker: '०६ · सुरक्षा मार्गदर्शक',
    safetyTitle: 'भाविकांसाठी महत्त्वाच्या सुरक्षा सूचना',
    safetyTips: [
      'अमृत स्नान दिवशी केवळ पोलीस व प्रशासनाने ठरवलेल्या अधिकृत पादचारी मार्गांचाच वापर करा; बॅरिकेड्स ओलांडू नका.',
      'वृद्ध भाविक व लहान मुलांच्या खिशात किंवा ओळखपत्रावर कुटुंबाचा संपर्क क्रमांक व निवासाचा पत्ता लिहून ठेवा.',
      'पावसाळी हंगाम (ऑगस्ट–सप्टेंबर २०२७) लक्षात घेता रेनकोट, घसरण-रोधक पादत्राणे, पिण्याचे पाणी व आवश्यक औषधे सोबत ठेवा.',
      'गोदावरी नदीकाठी प्रशासनाच्या सुरक्षा सूचनांचे पालन करा आणि फक्त नेमून दिलेल्या सुरक्षित घाटांवरच स्नान करा.',
      'अफवांवर विश्वास ठेवू नका; वाहतूक व स्नान वेळेसाठी फक्त अधिकृत शासकीय संकेतस्थळ व स्थानिक पोलीस सूचना तपासा.',
    ],
    faqKicker: '०७ · नेहमी विचारले जाणारे प्रश्न (FAQs)',
    faqTitle: 'सिंहस्थ कुंभमेळा २०२७ बाबत महत्त्वाचे प्रश्न',
    sourcesKicker: '०८ · अधिकृत शासकीय संदर्भ',
    sourcesTitle: 'अधिकृत शासकीय संकेतस्थळे व पडताळणी स्रोत',
    sourcesIntro:
      'या पानावरील माहिती केवळ खालील अधिकृत शासकीय व देवस्थान स्रोतांवर आधारित आहे. प्रवासापूर्वी ताज्या अधिसूचनांसाठी संबंधित अधिकृत संकेतस्थळाला नक्की भेट द्या.',
    visitPortal: 'अधिकृत वेबसाइट',
    sidebarPlanKicker: 'नाशिक–त्र्यंबकेश्वर प्रवास नियोजन',
    sidebarPlanTitle: 'निवास आणि प्रवास सेवा शोधा',
    sidebarPlanDesc:
      'सिंहस्थ यात्रेसाठी नाशिक व त्र्यंबकेश्वर परिसरातील हॉटेल्स, होमस्टे आणि कॅब/ट्रॅव्हल ऑपरेटर्स थेट तपासा.',
    sidebarHotels: 'नाशिकमधील हॉटेल्स व रिसॉर्ट्स',
    sidebarTravel: 'नाशिक कॅब व ट्रॅव्हल सेवा',
    sidebarContactsTitle: 'महत्त्वाचे आपत्कालीन क्रमांक',
    sidebarHelplineNote:
      'सिंहस्थ २०२७ साठी स्वतंत्र टोल-फ्री कुंभ हेल्पलाइन अद्याप अधिकृतपणे जाहीर झालेली नाही.',
    sidebarShareTitle: 'ही माहिती शेअर करा',
    sidebarShareDesc: 'कुटुंब व प्रवासी मित्रांसोबत प्रमाणित कुंभ २०२७ मार्गदर्शिका शेअर करा.',
    sidebarListKicker: 'हॉटेल किंवा ट्रॅव्हल व्यवसायासाठी',
    sidebarListTitle: 'तुमचा व्यवसाय नोंदवा',
    sidebarListDesc:
      'नाशिक–त्र्यंबकेश्वरमध्ये हॉटेल, होमस्टे, धर्मशाळा किंवा कॅब सेवा आहे? कुंभ यात्रेकरूंपर्यंत थेट पोहोचण्यासाठी आजच नोंदणी करा.',
    sidebarListBtn: 'व्यवसाय नोंदवा (List Business)',
    internalHubKicker: 'भटकंती एक्सप्रेसवर आणखी पहा',
    internalHubTitle: 'नाशिक–त्र्यंबकेश्वर पर्यटन स्थळे, प्रवास लेख व स्थानिक सेवा',
    destGroupTitle: 'जवळची प्रमुख पर्यटन व धार्मिक स्थळे',
    blogGroupTitle: 'संबंधित प्रवास लेख व मार्गदर्शिका',
    bizGroupTitle: 'नाशिक जिल्ह्यातील निवास व प्रवास सेवा',
    disclaimerNote:
      'सूचना: भटकंती एक्सप्रेस हे स्वतंत्र माहितीपूर्ण प्रवास पोर्टल आहे. कोणतीही अधिकृत सरकारी नोंदणी, तिकीट किंवा ई-पास विक्री येथे केली जात नाही.',
  },
  hi: {
    kicker: 'सरकारी प्रमाणित तीर्थयात्रा मार्गदर्शिका · नाशिक व त्र्यंबकेश्वर',
    title: 'नाशिक–त्र्यंबकेश्वर सिंहस्थ कुंभ मेला २०२७',
    subtitle:
      'महाराष्ट्र सरकार, नाशिक–त्र्यंबकेश्वर कुंभ मेला प्राधिकरण (NTKMA), जिला प्रशासन एवं त्र्यंबकेश्वर देवस्थान के आधिकारिक स्रोतों पर आधारित संपूर्ण तिथियाँ, अमृत स्नान कार्यक्रम, प्रमुख तीर्थस्थल, यात्रा, सुविधाएँ व सुरक्षा गाइड।',
    durationLabel: 'आधिकारिक अवधि',
    durationValue: '३१ अक्टूबर २०२६ – २४ जुलाई २०२८',
    peakLabel: 'प्रमुख अमृत स्नान',
    peakValue: '२ अगस्त · ३१ अगस्त · ११–१२ सितंबर २०२७',
    updatedLabel: 'अंतिम अद्यतन',
    officialPortalBtn: 'आधिकारिक सरकारी पोर्टल देखें',
    jumpSnanBtn: 'अमृत स्नान तिथियाँ देखें',
    navLabels: {
      overview: 'इतिहास व महत्व',
      dates: 'तिथियाँ व अमृत स्नान',
      places: 'प्रमुख तीर्थस्थल',
      travel: 'यात्रा जानकारी',
      facilities: 'निवास व सुविधाएँ',
      safety: 'सुरक्षा निर्देश',
      faqs: 'सामान्य प्रश्न',
      sources: 'आधिकारिक स्रोत',
    },
    historyKicker: '०१ · परंपरा एवं आध्यात्मिक महत्व',
    historyTitle: 'सिंहस्थ कुंभ मेले का इतिहास और धार्मिक महत्व',
    historyP1:
      'नाशिक और त्र्यंबकेश्वर में लगभग हर १२ वर्ष में जब गुरु ग्रह (बृहस्पति) सिंह राशि में प्रवेश करते हैं, तब ‘सिंहस्थ कुंभ मेला’ आयोजित होता है। इसी खगोलीय योग के कारण इसे ‘सिंहस्थ’ कहा जाता है।',
    historyP2:
      'दक्षिण गंगा कहलाने वाली पावन गोदावरी नदी के उद्गम स्थल (ब्रह्मगिरि, त्र्यंबकेश्वर) और पंचवटी के रामकुंड घाट पर एक साथ यह महापर्व संपन्न होता है। परंपरा के अनुसार नाशिक में वैष्णव अखाड़े और त्र्यंबकेश्वर में शैव अखाड़े प्रमुख स्नान करते हैं। महाराष्ट्र शासन द्वारा प्रशासनिक स्तर पर पारंपरिक शाही स्नान के लिए ‘अमृत स्नान’ संज्ञा उपयोग में लाई जा रही है।',
    datesKicker: '०२ · आधिकारिक समय सारिणी',
    datesTitle: 'आधिकारिक तिथियाँ और अमृत स्नान कार्यक्रम (२०२६–२०२८)',
    datesIntro:
      'महाराष्ट्र सरकार और नाशिक–त्र्यंबकेश्वर कुंभ मेला प्राधिकरण द्वारा घोषित ध्वजारोहण, तीन मुख्य अमृत स्नान एवं ध्वजावतरण की प्रमाणित तिथियाँ नीचे दी गई हैं।',
    amritTag: 'अमृत स्नान',
    parvaNote:
      'नोट: मुख्य अमृत स्नान के अतिरिक्त संपूर्ण सिंहस्थ पर्वकाल में प्रत्येक एकादशी, पूर्णिमा और अमावस्या पर गोदावरी स्नान एवं दर्शन जारी रहता है।',
    pendingTitle: 'अभी तक आधिकारिक रूप से घोषित नहीं की गई जानकारी',
    pendingIntro:
      'सटीक और विश्वसनीय जानकारी के लिए नीचे दिए गए विवरण प्रशासन द्वारा अभी अंतिम रूप से जारी नहीं किए गए हैं। आधिकारिक अधिसूचना जारी होते ही यह पृष्ठ अद्यतन किया जाएगा:',
    placesKicker: '०३ · प्रमुख धार्मिक स्थल',
    placesTitle: 'नाशिक एवं त्र्यंबकेश्वर के प्रमुख तीर्थस्थल',
    placesIntro:
      'कुंभ मेला यात्रा के दौरान पवित्र स्नान और दर्शन के लिए नाशिक व त्र्यंबकेश्वर क्षेत्र के ये ऐतिहासिक स्थल प्रमुख आकर्षण हैं।',
    readGuide: 'पूरी गाइड पढ़ें',
    travelKicker: '०४ · यात्रा एवं परिवहन',
    travelTitle: 'नाशिक और त्र्यंबकेश्वर कैसे पहुँचें?',
    travelIntro:
      'केंद्र एवं राज्य सरकार द्वारा रेलवे, हवाई अड्डे और सड़क बुनियादी ढाँचे का विस्तार किया जा रहा है। नीचे केवल प्रमाणित यात्रा जानकारी दी गई है।',
    facilitiesKicker: '०५ · निवास, साधुग्राम एवं नागरिक सुविधाएँ',
    facilitiesTitle: 'ठहरने की व्यवस्था, साधुग्राम और यात्री सुविधाएँ',
    stayCardTitle: 'होटल, होमस्टे, धर्मशाला एवं साधुग्राम',
    stayCardPoints: [
      'नाशिक शहर, पंचवटी, त्र्यंबकेश्वर रोड और इगतपुरी क्षेत्र में होटल, रिसॉर्ट्स, होमस्टे तथा धर्मशालाएँ उपलब्ध हैं।',
      'अखाड़ों एवं संतों के लिए तपोवन तथा त्र्यंबकेश्वर क्षेत्र में पारंपरिक ‘साधुग्राम’ स्थापित किया जाता है।',
      'अमृत स्नान तिथियों पर अत्यधिक भीड़ के कारण केवल सत्यापित व आधिकारिक स्रोतों से ही अग्रिम बुकिंग की जाँच करें।',
    ],
    civicCardTitle: 'नागरिक एवं स्वास्थ्य व्यवस्था योजना',
    civicCardPoints: [
      'नाशिक महानगरपालिका (NMC) व NTKMA द्वारा शुद्ध पेयजल, शौचालय, स्वच्छता एवं गोदावरी घाट सुविधाओं का विकास किया जा रहा है।',
      'भीड़ प्रबंधन के लिए सीसीटीवी व एआई-आधारित निगरानी प्रणाली, पैदल मार्ग तथा चिकित्सा शिविरों की योजना बनाई गई है।',
    ],
    safetyKicker: '०६ · सुरक्षा निर्देश',
    safetyTitle: 'श्रद्धालुओं के लिए प्रमुख सुरक्षा सुझाव',
    safetyTips: [
      'अमृत स्नान दिवसों पर केवल पुलिस व प्रशासन द्वारा निर्धारित पैदल मार्गों का ही पालन करें और बैरिकेड्स न लांघें।',
      'वरिष्ठ नागरिकों व बच्चों के पास परिवार का मोबाइल नंबर और ठहरने का पता लिखा पहचान पत्र अवश्य रखें।',
      'मानसून अवधि (अगस्त–सितंबर २०२७) को देखते हुए रेनकोट, मजबूत फुटवियर, पेयजल और आवश्यक दवाइयाँ साथ रखें।',
      'गोदावरी तट पर प्रशासन के सुरक्षा निर्देशों का पालन करें और केवल चिह्नित सुरक्षित घाटों पर ही स्नान करें।',
      'अफवाहों पर ध्यान न दें; यातायात व स्नान समय के लिए केवल आधिकारिक सरकारी पोर्टल और स्थानीय पुलिस सूचना देखें।',
    ],
    faqKicker: '०७ · सामान्य प्रश्न (FAQs)',
    faqTitle: 'सिंहस्थ कुंभ मेला २०२७ से जुड़े प्रमुख प्रश्न',
    sourcesKicker: '०८ · आधिकारिक सरकारी संदर्भ',
    sourcesTitle: 'आधिकारिक सरकारी वेबसाइटें और प्रमाणित स्रोत',
    sourcesIntro:
      'इस पृष्ठ की संपूर्ण जानकारी केवल नीचे दिए गए आधिकारिक सरकारी व देवस्थान स्रोतों पर आधारित है। यात्रा से पूर्व नवीनतम अधिसूचनाओं के लिए संबंधित पोर्टल अवश्य देखें।',
    visitPortal: 'आधिकारिक पोर्टल',
    sidebarPlanKicker: 'नाशिक–त्र्यंबकेश्वर यात्रा नियोजन',
    sidebarPlanTitle: 'होटल और ट्रैवल सेवाएँ खोजें',
    sidebarPlanDesc:
      'सिंहस्थ यात्रा के लिए नाशिक व त्र्यंबकेश्वर क्षेत्र के होटल, होमस्टे और कैब/ट्रैवल ऑपरेटर सीधे देखें।',
    sidebarHotels: 'नाशिक के होटल और रिसॉर्ट्स',
    sidebarTravel: 'नाशिक कैब और ट्रैवल सेवाएँ',
    sidebarContactsTitle: 'महत्वपूर्ण आपातकालीन नंबर',
    sidebarHelplineNote:
      'सिंहस्थ २०२७ के लिए समर्पित टोल-फ्री कुंभ हेल्पलाइन नंबर अभी आधिकारिक रूप से घोषित नहीं हुआ है।',
    sidebarShareTitle: 'इस गाइड को शेयर करें',
    sidebarShareDesc: 'परिवार और सह-यात्रियों के साथ प्रमाणित कुंभ २०२७ गाइड साझा करें।',
    sidebarListKicker: 'होटल व ट्रैवल व्यवसायों के लिए',
    sidebarListTitle: 'अपना व्यवसाय जोड़ें',
    sidebarListDesc:
      'क्या आपका नाशिक–त्र्यंबकेश्वर में होटल, होमस्टे, धर्मशाला या कैब व्यवसाय है? श्रद्धालुओं तक सीधे पहुँचने के लिए अभी सूचीबद्ध करें।',
    sidebarListBtn: 'व्यवसाय जोड़ें (List Business)',
    internalHubKicker: 'भटकंती एक्सप्रेस पर और देखें',
    internalHubTitle: 'नाशिक–त्र्यंबकेश्वर पर्यटन स्थल, यात्रा ब्लॉग व स्थानीय सेवाएँ',
    destGroupTitle: 'प्रमुख धार्मिक एवं पर्यटन स्थल',
    blogGroupTitle: 'संबंधित यात्रा लेख व गाइड',
    bizGroupTitle: 'नाशिक जिले के निवास व यात्रा विकल्प',
    disclaimerNote:
      'सूचना: भटकंती एक्सप्रेस एक स्वतंत्र सूचनात्मक यात्रा पोर्टल है। यहाँ कोई भी सरकारी पंजीकरण, टिकट या ई-पास जारी नहीं किया जाता।',
  },
  en: {
    kicker: 'Verified Pilgrimage Reference · Nashik & Trimbakeshwar',
    title: 'Nashik–Trimbakeshwar Simhastha Kumbh Mela 2027',
    subtitle:
      'Verified guide based exclusively on Government of Maharashtra, Nashik–Trimbakeshwar Kumbh Mela Authority (NTKMA), district administration, and Trimbakeshwar Devasthan sources — covering official dates, Amrit Snan, sacred sites, travel, facilities, safety, and FAQs.',
    durationLabel: 'Official Mela Cycle',
    durationValue: '31 Oct 2026 – 24 Jul 2028',
    peakLabel: 'Official Amrit Snan Dates',
    peakValue: '2 Aug · 31 Aug · 11–12 Sep 2027',
    updatedLabel: 'Last Updated',
    officialPortalBtn: 'Visit Official Govt Portal',
    jumpSnanBtn: 'View Amrit Snan Dates',
    navLabels: {
      overview: 'History & Significance',
      dates: 'Dates & Amrit Snan',
      places: 'Sacred Places',
      travel: 'Travel Guide',
      facilities: 'Stay & Facilities',
      safety: 'Safety Guidelines',
      faqs: 'FAQs',
      sources: 'Official Sources',
    },
    historyKicker: '01 · Heritage & Significance',
    historyTitle: 'History & Spiritual Significance of Simhastha Kumbh',
    historyP1:
      'The Simhastha Kumbh Mela at Nashik and Trimbakeshwar is observed roughly once every 12 years when Jupiter (Brihaspati) enters Leo (Simha Rashi). This specific celestial alignment gives the festival its distinct name, “Simhastha.”',
    historyP2:
      'Held simultaneously along the sacred Godavari River — revered as Dakshin Ganga — the pilgrimage spans both Trimbakeshwar (near the river’s origin at Brahmagiri) and Ramkund in Panchavati, Nashik. By tradition, Vaishnava Akhadas bathe at Ramkund in Nashik while Shaiva Akhadas gather at Kushavarta Tirth in Trimbakeshwar. At the administrative level, the Government of Maharashtra officially uses the term “Amrit Snan” for the royal bathing days.',
    datesKicker: '02 · Verified Calendar',
    datesTitle: 'Official Dates & Amrit Snan Schedule (2026–2028)',
    datesIntro:
      'Below are the officially announced ceremonial dates and three peak Amrit Snan dates released by the Government of Maharashtra and the Nashik–Trimbakeshwar Kumbh Mela Authority.',
    amritTag: 'Amrit Snan',
    parvaNote:
      'Note: Beyond the three primary Amrit Snan dates, auspicious Parva Snans continue on every Ekadashi, Purnima, and Amavasya throughout the 2026–2028 Simhastha period.',
    pendingTitle: 'Information Pending Official Announcement',
    pendingIntro:
      'To avoid speculation or unverified claims, the following operational details have not yet been formally released by the administration. This page will be updated as soon as official government notifications are published:',
    placesKicker: '03 · Sacred Geography',
    placesTitle: 'Key Religious Places in Nashik & Trimbakeshwar',
    placesIntro:
      'Devotees visiting for the Simhastha Kumbh typically combine holy bathing along the Godavari with darshan across these major historic temples and sacred hills.',
    readGuide: 'Read Full Guide',
    travelKicker: '04 · Connectivity & Transit',
    travelTitle: 'How to Reach Nashik & Trimbakeshwar',
    travelIntro:
      'Central and Maharashtra state agencies are executing rail, airport, and highway upgrades ahead of peak 2027 arrivals. Below is the verified connectivity information.',
    facilitiesKicker: '05 · Accommodation & Civic Arrangements',
    facilitiesTitle: 'Accommodation, Sadhugram & Pilgrim Facilities',
    stayCardTitle: 'Hotels, Homestays, Dharmashalas & Sadhugram',
    stayCardPoints: [
      'Independent hotels, resorts, homestays, and dharmashalas operate across Nashik city, Panchavati, Trimbakeshwar Road, and nearby Igatpuri.',
      'Dedicated “Sadhugram” campgrounds are planned in the Tapovan (Nashik) and Trimbakeshwar zones primarily for Akhadas and ascetics.',
      'Demand peaks sharply around August–September 2027; verify availability directly with established properties or official portals.',
    ],
    civicCardTitle: 'Municipal & Crowd-Safety Infrastructure',
    civicCardPoints: [
      'Nashik Municipal Corporation (NMC) and NTKMA are developing upgraded ghat approaches, drinking water networks, sanitation zones, and solid-waste management.',
      'Crowd management plans incorporate CCTV and AI-assisted monitoring, pedestrian corridors, and temporary medical aid posts.',
    ],
    safetyKicker: '06 · Safety Advisories',
    safetyTitle: 'Essential Pilgrim Safety Guidelines',
    safetyTips: [
      'On Amrit Snan days, follow designated one-way pedestrian corridors marked by Nashik Police and never cross barricades.',
      'Ensure elderly family members and children carry a waterproof card with family phone numbers and local stay details.',
      'August–September falls during the Maharashtra monsoon: pack rain gear, non-slip footwear, drinking water, and personal medicines.',
      'Bathe strictly within demarcated safe ghat zones and follow river-safety instructions issued by lifeguards and volunteers.',
      'Rely exclusively on official NTKMA and Nashik Police notifications for peak-day traffic diversions and bathing timings.',
    ],
    faqKicker: '07 · Frequently Asked Questions',
    faqTitle: 'Simhastha Kumbh Mela 2027 FAQs',
    sourcesKicker: '08 · Verified References',
    sourcesTitle: 'Official Government Portals & Sources',
    sourcesIntro:
      'Every verified date and administrative detail on this page is sourced from the official portals below. Always check these portals for live notices prior to travel.',
    visitPortal: 'Official Website',
    sidebarPlanKicker: 'Plan Your Nashik–Trimbakeshwar Trip',
    sidebarPlanTitle: 'Find Stays & Travel Services',
    sidebarPlanDesc:
      'Explore verified hotels, homestays, and local cab/travel operators across Nashik and Trimbakeshwar.',
    sidebarHotels: 'Hotels & Resorts in Nashik',
    sidebarTravel: 'Cabs & Travel Services in Nashik',
    sidebarContactsTitle: 'Important Emergency Contacts',
    sidebarHelplineNote:
      'Dedicated 2027 Simhastha Kumbh toll-free helpline is pending official announcement.',
    sidebarShareTitle: 'Share This Guide',
    sidebarShareDesc: 'Share verified Simhastha Kumbh 2027 dates and guidance with family and fellow pilgrims.',
    sidebarListKicker: 'For Hotels & Travel Operators',
    sidebarListTitle: 'List Your Business',
    sidebarListDesc:
      'Run a hotel, homestay, dharmashala, or cab service in Nashik or Trimbakeshwar? Reach Kumbh pilgrims directly on Bhatkanti Express.',
    sidebarListBtn: 'List Your Business',
    internalHubKicker: 'Explore More on Bhatkanti Express',
    internalHubTitle: 'Nashik–Trimbakeshwar Guides, Travel Blogs & Local Services',
    destGroupTitle: 'Connected Destinations',
    blogGroupTitle: 'Related Travel Articles',
    bizGroupTitle: 'Nashik District Stays & Travel Services',
    disclaimerNote:
      'Note: Bhatkanti Express is an independent travel information platform. We do not issue government e-passes, official permits, or tent-city bookings.',
  },
};

export function SimhasthaKumbhPage({ lang, onNavigate }: SimhasthaKumbhPageProps) {
  const t = UI[lang];
  const C = COPY[lang];
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const relatedDestinations = useMemo(
    () =>
      KUMBH_RELATED_DESTINATION_SLUGS.map((slug) =>
        DESTINATIONS.find((d) => d.slug === slug),
      ).filter((d): d is (typeof DESTINATIONS)[number] => Boolean(d)),
    [],
  );

  const relatedBlogs = useMemo(
    () =>
      KUMBH_RELATED_BLOG_SLUGS.map((slug) =>
        BLOG_ARTICLES.find((a) => a.slug === slug),
      ).filter((a): a is (typeof BLOG_ARTICLES)[number] => Boolean(a)),
    [],
  );

  const nashikBusinesses = useMemo(
    () => DEMO_BUSINESSES.filter((b) => b.district === 'nashik').slice(0, 4),
    [],
  );

  const breadcrumbs = [
    { label: t.nav.home, subpath: '/' },
    {
      label:
        lang === 'mr'
          ? 'सिंहस्थ कुंभ २०२७'
          : lang === 'hi'
            ? 'सिंहस्थ कुंभ २०२७'
            : 'Simhastha Kumbh 2027',
    },
  ];

  const jumpSections = [
    { id: 'history', label: C.navLabels.overview },
    { id: 'dates', label: C.navLabels.dates },
    { id: 'places', label: C.navLabels.places },
    { id: 'travel', label: C.navLabels.travel },
    { id: 'facilities', label: C.navLabels.facilities },
    { id: 'safety', label: C.navLabels.safety },
    { id: 'faqs', label: C.navLabels.faqs },
    { id: 'sources', label: C.navLabels.sources },
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white">
      {/* =====================================================================
          1. EDITORIAL HERO SECTION
      ====================================================================== */}
      <section className="relative w-full bg-sahyadri-950 text-white overflow-hidden">
        <img
          src={IMAGES.panchavatiGhats}
          alt={C.title}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sahyadri-950 via-sahyadri-950/75 to-sahyadri-950/55" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14 space-y-6">
          <Breadcrumbs items={breadcrumbs} lang={lang} onNavigate={onNavigate} tone="dark" />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ochre-400">
              {C.kicker}
            </p>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight text-white">
              {C.title}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-white/88 leading-relaxed">
              {C.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('dates')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-terracotta-600 hover:bg-terracotta-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{C.jumpSnanBtn}</span>
              </button>
              <a
                href="https://simhasthamahakumbh.maharashtra.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/12 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold transition-colors"
              >
                <span>{C.officialPortalBtn}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Operational Verification Strip */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-ochre-400">
                {C.durationLabel}
              </dt>
              <dd className="text-sm sm:text-base font-semibold text-white mt-1 tabular-nums">
                {C.durationValue}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-ochre-400">
                {C.peakLabel}
              </dt>
              <dd className="text-sm sm:text-base font-semibold text-white mt-1 tabular-nums">
                {C.peakValue}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-ochre-400">
                {C.updatedLabel}
              </dt>
              <dd className="text-sm sm:text-base font-semibold text-white mt-1 inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-ochre-400 shrink-0" aria-hidden="true" />
                <span>{KUMBH_LAST_UPDATED_LABEL[lang]}</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* =====================================================================
          2. SECTION JUMP NAVIGATION BAR
      ====================================================================== */}
      <div className="border-b border-paper-200 bg-paper-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Kumbh Mela sections"
            className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar"
          >
            {jumpSections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-ink-700 bg-white border border-paper-200 hover:border-sahyadri-800 hover:text-sahyadri-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {sec.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* =====================================================================
          3. MAIN EDITORIAL BODY + STICKY ACTION SIDEBAR
      ====================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main Editorial Column */}
          <article className="lg:col-span-8 space-y-14">
            {/* 01. History & Significance */}
            <section id="history" className="scroll-mt-24 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-600">
                {C.historyKicker}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                {C.historyTitle}
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-ink-700 leading-relaxed max-w-3xl">
                <p>{C.historyP1}</p>
                <p>{C.historyP2}</p>
              </div>
            </section>

            {/* 02. Official Dates & Amrit Snan */}
            <section id="dates" className="scroll-mt-24 pt-10 border-t border-paper-200 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-600">
                  {C.datesKicker}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                  {C.datesTitle}
                </h2>
                <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{C.datesIntro}</p>
              </div>

              <div className="space-y-3">
                {KUMBH_OFFICIAL_MILESTONES.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-4 sm:p-5 transition-colors ${
                      item.isAmritSnan
                        ? 'bg-terracotta-50/50 border-terracotta-200'
                        : 'bg-paper-50 border-paper-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="text-sm sm:text-base font-bold text-sahyadri-950 tabular-nums">
                          {item.dateDisplay[lang]}
                        </span>
                        {item.isAmritSnan && (
                          <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-terracotta-600 text-white">
                            {C.amritTag}
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-medium text-ink-600">{item.tithi[lang]}</span>
                    </div>
                    <h3 className="font-editorial text-lg font-bold text-ink-900 mt-2">
                      {item.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-sahyadri-800 mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.location[lang]}</span>
                    </p>
                    <p className="text-xs sm:text-sm text-ink-700 leading-relaxed mt-1.5">
                      {item.note[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-ink-600 leading-relaxed bg-paper-50 border border-paper-200 rounded-xl p-4">
                {C.parvaNote}
              </p>

              {/* Consolidated "Not Yet Officially Announced" Box */}
              <div className="rounded-xl border border-amber-300/80 bg-amber-50/70 p-5 sm:p-6 space-y-3">
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    className="w-5 h-5 text-amber-800 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <h3 className="font-editorial text-lg font-bold text-ink-900">
                      {C.pendingTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                      {C.pendingIntro}
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 pl-7 list-disc text-xs sm:text-sm text-ink-800 leading-relaxed">
                  {KUMBH_PENDING_ANNOUNCEMENTS.map((item, idx) => (
                    <li key={idx}>{item[lang]}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 03. Sacred Religious Places */}
            <section id="places" className="scroll-mt-24 pt-10 border-t border-paper-200 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-600">
                  {C.placesKicker}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                  {C.placesTitle}
                </h2>
                <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{C.placesIntro}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {KUMBH_SACRED_PLACES.map((place) => (
                  <div
                    key={place.id}
                    className="rounded-xl border border-paper-200 bg-white p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-terracotta-600 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{place.location[lang]}</span>
                      </p>
                      <h3 className="font-editorial text-lg font-bold text-ink-900">
                        {place.name[lang]}
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                        {place.summary[lang]}
                      </p>
                    </div>
                    {place.destinationSlug && (
                      <a
                        href={`/${lang}/destinations/${place.destinationSlug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/destinations/${place.destinationSlug}`);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sahyadri-800 hover:text-terracotta-600 transition-colors pt-1"
                      >
                        <span>{C.readGuide}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* 04. Travel Information */}
            <section id="travel" className="scroll-mt-24 pt-10 border-t border-paper-200 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-600">
                  {C.travelKicker}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                  {C.travelTitle}
                </h2>
                <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{C.travelIntro}</p>
              </div>

              <div className="space-y-4">
                {KUMBH_TRAVEL_MODES.map((mode) => {
                  const Icon =
                    mode.id === 'rail' ? Train : mode.id === 'air' ? Plane : Car;
                  return (
                    <div
                      key={mode.id}
                      className="rounded-xl border border-paper-200 bg-paper-50/70 p-5 sm:p-6 space-y-3"
                    >
                      <h3 className="font-editorial text-lg sm:text-xl font-bold text-ink-900 flex items-center gap-2.5">
                        <Icon className="w-5 h-5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                        <span>{mode.title[lang]}</span>
                      </h3>
                      <ul className="space-y-2 text-xs sm:text-sm text-ink-700 leading-relaxed">
                        {mode.verifiedPoints.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{pt[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 05. Accommodation & Facilities */}
            <section
              id="facilities"
              className="scroll-mt-24 pt-10 border-t border-paper-200 space-y-6"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-600">
                  {C.facilitiesKicker}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                  {C.facilitiesTitle}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-xl border border-paper-200 bg-white p-5 sm:p-6 space-y-3">
                  <h3 className="font-editorial text-lg font-bold text-ink-900 flex items-center gap-2">
                    <BedDouble className="w-5 h-5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                    <span>{C.stayCardTitle}</span>
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-ink-700 leading-relaxed">
                    {C.stayCardPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-paper-200 bg-white p-5 sm:p-6 space-y-3">
                  <h3 className="font-editorial text-lg font-bold text-ink-900 flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-sahyadri-800 shrink-0" aria-hidden="true" />
                    <span>{C.civicCardTitle}</span>
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-ink-700 leading-relaxed">
                    {C.civicCardPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-sahyadri-800 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 06. Safety Guidelines */}
            <section id="safety" className="scroll-mt-24 pt-10 border-t border-paper-200 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-600">
                  {C.safetyKicker}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                  {C.safetyTitle}
                </h2>
              </div>

              <ul className="space-y-2.5 text-sm text-ink-700 leading-relaxed">
                {C.safetyTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="w-4 h-4 text-sahyadri-800 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 07. FAQs */}
            <section id="faqs" className="scroll-mt-24 pt-10 border-t border-paper-200 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-600">
                  {C.faqKicker}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                  {C.faqTitle}
                </h2>
              </div>

              <div className="divide-y divide-paper-200 border border-paper-200 rounded-xl bg-white overflow-hidden">
                {KUMBH_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={idx}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-paper-50 transition-colors cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-semibold text-ink-900 leading-snug">
                          {faq.q[lang]}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-sahyadri-800 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-xs sm:text-sm text-ink-700 leading-relaxed">
                          {faq.a[lang]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 08. Official Government Sources */}
            <section id="sources" className="scroll-mt-24 pt-10 border-t border-paper-200 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-600">
                  {C.sourcesKicker}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
                  {C.sourcesTitle}
                </h2>
                <p className="text-sm text-ink-700 leading-relaxed">{C.sourcesIntro}</p>
              </div>

              <div className="divide-y divide-paper-200 border border-paper-200 rounded-xl bg-white overflow-hidden">
                {KUMBH_OFFICIAL_SOURCES.map((src) => (
                  <div
                    key={src.id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-bold text-ink-900">
                        {src.name[lang]}
                      </h3>
                      <p className="text-xs font-medium text-sahyadri-800">{src.authority[lang]}</p>
                      <p className="text-xs text-ink-600 leading-relaxed">
                        {src.description[lang]}
                      </p>
                    </div>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-paper-50 hover:bg-sahyadri-800 text-sahyadri-900 hover:text-white border border-paper-200 text-xs font-semibold transition-colors whitespace-nowrap self-start sm:self-center shrink-0"
                    >
                      <span>{C.visitPortal}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>

              <p className="text-xs text-ink-600 leading-relaxed pt-1">{C.disclaimerNote}</p>
            </section>
          </article>

          {/* Sticky Action Sidebar: 1) Highlighted Hotels & Travel -> 2) Important Contacts -> 3) Share -> 4) List Your Business */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {/* 1. Highlighted Hotels & Travel CTA Card (Top) */}
            <div className="rounded-2xl bg-sahyadri-950 text-white p-6 space-y-4 shadow-md">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ochre-400">
                  {C.sidebarPlanKicker}
                </p>
                <h2 className="font-editorial text-xl font-bold leading-snug">
                  {C.sidebarPlanTitle}
                </h2>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {C.sidebarPlanDesc}
                </p>
              </div>
              <div className="space-y-2.5 pt-1">
                <a
                  href={`/${lang}/hotels-resorts?district=nashik`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/hotels-resorts?district=nashik');
                  }}
                  className="flex items-center justify-between gap-2 px-4 py-3.5 rounded-xl bg-terracotta-600 hover:bg-terracotta-700 text-white text-sm font-bold transition-colors shadow-xs"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <BedDouble className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{C.sidebarHotels}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={`/${lang}/travel-services?district=nashik`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/travel-services?district=nashik');
                  }}
                  className="flex items-center justify-between gap-2 px-4 py-3.5 rounded-xl bg-ochre-400 hover:bg-white text-sahyadri-950 text-sm font-bold transition-colors shadow-xs"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Car className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{C.sidebarTravel}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* 2. Important Contacts Card */}
            <div className="rounded-2xl border border-paper-200 bg-paper-50 p-5 sm:p-6 space-y-3.5">
              <h2 className="font-editorial text-lg font-bold text-ink-900 flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
                <span>{C.sidebarContactsTitle}</span>
              </h2>
              <div className="space-y-2">
                {KUMBH_EMERGENCY_NUMBERS.map((item) => (
                  <a
                    key={item.number}
                    href={`tel:${item.number}`}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white border border-paper-200 hover:border-sahyadri-800 transition-colors"
                  >
                    <span className="text-xs sm:text-sm text-ink-700 leading-snug">
                      {item.label[lang]}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-sahyadri-900 tabular-nums shrink-0">
                      {item.number}
                    </span>
                  </a>
                ))}
              </div>
              <p className="text-[11px] text-ink-600 leading-relaxed pt-0.5">
                {C.sidebarHelplineNote}
              </p>
            </div>

            {/* 3. Share Guide Card */}
            <div className="rounded-2xl border border-paper-200 bg-white p-5 sm:p-6 space-y-3">
              <div className="space-y-1">
                <h2 className="font-editorial text-lg font-bold text-ink-900 flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-sahyadri-800 shrink-0" aria-hidden="true" />
                  <span>{C.sidebarShareTitle}</span>
                </h2>
                <p className="text-xs text-ink-600 leading-relaxed">{C.sidebarShareDesc}</p>
              </div>
              <div className="[&>div]:border-t-0 [&>div]:pt-0">
                <ShareBar lang={lang} title={C.title} path={`/${lang}${KUMBH_SUBPATH}`} />
              </div>
            </div>

            {/* 4. List Your Business Card */}
            <div className="rounded-2xl border border-terracotta-200 bg-terracotta-50/60 p-5 sm:p-6 space-y-3">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta-700">
                  {C.sidebarListKicker}
                </p>
                <h2 className="font-editorial text-lg font-bold text-ink-900 flex items-center gap-2">
                  <Store className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span>{C.sidebarListTitle}</span>
                </h2>
                <p className="text-xs text-ink-700 leading-relaxed">{C.sidebarListDesc}</p>
              </div>
              <a
                href={`/${lang}/list-your-business`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/list-your-business');
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-sahyadri-900 hover:bg-sahyadri-950 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <span>{C.sidebarListBtn}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>

      {/* =====================================================================
          4. INTERNAL LINKING HUB — DESTINATIONS, BLOGS & NASHIK LISTINGS
      ====================================================================== */}
      <section className="bg-paper-50 border-t border-paper-200 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-600">
              {C.internalHubKicker}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-ink-900">
              {C.internalHubTitle}
            </h2>
          </div>

          {/* Connected Nashik & Trimbakeshwar Destinations */}
          {relatedDestinations.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-sahyadri-900 flex items-center gap-2">
                <Compass className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
                <span>{C.destGroupTitle}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {relatedDestinations.map((dest) => (
                  <a
                    key={dest.slug}
                    href={`/${lang}/destinations/${dest.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/destinations/${dest.slug}`);
                    }}
                    className="group rounded-2xl overflow-hidden bg-white border border-paper-200 hover:border-sahyadri-700/50 transition-all card-hover-lift block"
                  >
                    <div className="aspect-[16/10] bg-paper-200 overflow-hidden">
                      <img
                        src={dest.coverImage}
                        alt={dest.name[lang]}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <h4 className="font-editorial text-base font-bold text-ink-900 group-hover:text-sahyadri-800 transition-colors">
                        {dest.name[lang]}
                      </h4>
                      <p className="text-xs text-ink-600 line-clamp-2 leading-relaxed">
                        {dest.tagline[lang]}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Related Blogs + Nashik Businesses */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {relatedBlogs.length > 0 && (
              <div className="lg:col-span-5 space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-sahyadri-900 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span>{C.blogGroupTitle}</span>
                </h3>
                <div className="divide-y divide-paper-200 rounded-2xl border border-paper-200 bg-white overflow-hidden">
                  {relatedBlogs.map((art) => (
                    <a
                      key={art.slug}
                      href={`/${lang}/blog/${art.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${art.slug}`);
                      }}
                      className="block p-4 hover:bg-paper-50 transition-colors space-y-1"
                    >
                      <h4 className="font-editorial text-base font-bold text-ink-900 hover:text-sahyadri-800 leading-snug">
                        {art.title[lang]}
                      </h4>
                      <p className="text-xs text-ink-600 line-clamp-2">{art.deck[lang]}</p>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {nashikBusinesses.length > 0 && (
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-sahyadri-900 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
                  <span>{C.bizGroupTitle}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {nashikBusinesses.map((biz) => {
                    const directPath = buildBusinessProfilePath(lang, biz.slug);
                    return (
                      <a
                        key={biz.id}
                        href={directPath}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/businesses/${biz.slug}`);
                        }}
                        className="group rounded-xl border border-paper-200 bg-white p-4 hover:border-sahyadri-700/50 transition-all flex items-start gap-3.5"
                      >
                        <img
                          src={biz.coverImage}
                          alt={biz.name[lang]}
                          loading="lazy"
                          className="w-16 h-16 rounded-lg object-cover shrink-0 bg-paper-100"
                        />
                        <div className="min-w-0 space-y-1">
                          <h4 className="font-editorial text-sm sm:text-base font-bold text-ink-900 group-hover:text-sahyadri-800 leading-snug line-clamp-1">
                            {biz.name[lang]}
                          </h4>
                          <p className="text-xs text-ink-600 flex items-center gap-1 truncate">
                            <MapPin className="w-3 h-3 text-terracotta-600 shrink-0" aria-hidden="true" />
                            <span className="truncate">{biz.location[lang]}</span>
                          </p>
                          <p className="text-xs text-ink-500 line-clamp-1">
                            {biz.shortSummary[lang]}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
