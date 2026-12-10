import type { Language, LocalizedText } from '../types/content';

export type FaqCategoryId = 'travelers' | 'businesses' | 'platform';

export interface FaqEntry {
  id: string;
  category: FaqCategoryId;
  question: LocalizedText;
  answer: LocalizedText;
}

export const FAQ_CATEGORIES: { id: FaqCategoryId; label: LocalizedText }[] = [
  {
    id: 'travelers',
    label: {
      mr: 'प्रवाशांसाठी',
      hi: 'यात्रियों के लिए',
      en: 'For Travelers',
    },
  },
  {
    id: 'businesses',
    label: {
      mr: 'व्यवसाय मालकांसाठी',
      hi: 'व्यवसाय स्वामियों के लिए',
      en: 'For Business Owners',
    },
  },
  {
    id: 'platform',
    label: {
      mr: 'सुरक्षा व मदत',
      hi: 'सुरक्षा व सहायता',
      en: 'Safety & Support',
    },
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'what-is-bhatkanti',
    category: 'travelers',
    question: {
      mr: 'भटकंती एक्सप्रेस म्हणजे काय? ही ट्रॅव्हल एजन्सी आहे का?',
      hi: 'भटकंती एक्सप्रेस क्या है? क्या यह कोई ट्रैवल एजेंसी है?',
      en: 'What is Bhatkanti Express? Is it a travel agency?',
    },
    answer: {
      mr: 'भटकंती एक्सप्रेस हे महाराष्ट्रातील पर्यटनस्थळे, ऐतिहासिक किल्ले, मंदिरे आणि निसर्गरम्य ठिकाणांची माहिती देणारे स्वतंत्र प्रवास व्यासपीठ आहे. आम्ही ट्रॅव्हल एजन्सी किंवा बुकिंग मध्यस्थ नाही; आम्ही प्रवाशांना थेट स्थानिक हॉटेल्स, रेस्टॉरंट्स, ट्रॅव्हल ऑपरेटर्स आणि ॲडव्हेंचर/कॅम्पिंग सेवांशी ०% कमिशनवर जोडतो.',
      hi: 'भटकंती एक्सप्रेस महाराष्ट्र के पर्यटन स्थलों, ऐतिहासिक किलों, मंदिरों और प्रकृति की जानकारी देने वाला एक स्वतंत्र यात्रा मंच है। हम ट्रैवल एजेंसी या बुकिंग एजेंट नहीं हैं; हम यात्रियों को सीधे स्थानीय होटल, रेस्तरां, ट्रैवल ऑपरेटर और एडवेंचर/कैंपिंग सेवाओं से ०% कमीशन पर जोड़ते हैं।',
      en: 'Bhatkanti Express is an independent Maharashtra travel discovery platform offering heritage guides, destination information, and a direct business directory. We are not a travel agency or commission broker—we connect travelers directly with independent hotels, restaurants, cab/tour operators, and adventure/camping hosts at 0% booking commission.',
    },
  },
  {
    id: 'how-to-enquire',
    category: 'travelers',
    question: {
      mr: 'हॉटेल, रेस्टॉरंट टेबल, टॅक्सी किंवा कॅम्पिंगसाठी चौकशी कशी करावी?',
      hi: 'होटल, रेस्तरां टेबल, टैक्सी या कैंपिंग के लिए पूछताछ कैसे करें?',
      en: 'How do I enquire for a hotel, restaurant table, cab, or camping activity?',
    },
    answer: {
      mr: 'कोणत्याही व्यवसाय प्रोफाइल पानावर गेल्यावर तुम्ही थेट कॉल, व्हॉट्सॲप किंवा चौकशी फॉर्मद्वारे संपर्क साधू शकता. चौकशी पाठवल्याने ती थेट संबंधित व्यवसाय मालकापर्यंत पोहोचते आणि दर व उपलब्धतेबाबत तुम्ही थेट त्यांच्याशी निश्चिती करू शकता.',
      hi: 'किसी भी व्यवसाय प्रोफाइल पृष्ठ पर जाकर आप सीधे कॉल, व्हाट्सऐप या पूछताछ फॉर्म के माध्यम से संपर्क कर सकते हैं। आपकी पूछताछ सीधे संबंधित व्यवसाय स्वामी तक पहुँचती है, जिससे आप दरें और उपलब्धता सीधे तय कर सकते हैं।',
      en: 'Open any business profile page and connect directly via Call, WhatsApp, or the structured Enquiry Form. Your enquiry goes straight to the independent business owner so you can confirm availability, inclusions, and live tariffs directly.',
    },
  },
  {
    id: 'traveler-charges',
    category: 'travelers',
    question: {
      mr: 'प्रवाशांना भटकंती एक्सप्रेस वापरण्यासाठी काही शुल्क लागते का?',
      hi: 'क्या यात्रियों को भटकंती एक्सप्रेस उपयोग करने के लिए कोई शुल्क देना होता है?',
      en: 'Do travelers pay any fee or commission to use Bhatkanti Express?',
    },
    answer: {
      mr: 'नाही. प्रवाशांसाठी सर्व पर्यटन मार्गदर्शिका, ब्लॉग लेख आणि व्यवसायांशी थेट संपर्क पूर्णपणे मोफत आहे. कोणतेही लॉगिन किंवा बुकिंग कमिशन आकारले जात नाही.',
      hi: 'नहीं। यात्रियों के लिए सभी पर्यटन गाइड, ब्लॉग और व्यवसायों से सीधा संपर्क पूरी तरह निःशुल्क है। कोई लॉगिन या बुकिंग कमीशन नहीं लिया जाता।',
      en: 'No. Exploring Maharashtra destination guides, reading blogs, and contacting listed businesses is completely free for travelers, with zero commission and no account required.',
    },
  },
  {
    id: 'customer-discount',
    category: 'travelers',
    question: {
      mr: 'व्यवसाय प्रोफाइलवर दाखवलेली २% ते ४% ग्राहक सूट कशी मिळते?',
      hi: 'व्यवसाय प्रोफाइल पर दिखाई गई २% से ४% ग्राहक छूट कैसे मिलती है?',
      en: 'How does the optional 2%–4% customer referral discount work?',
    },
    answer: {
      mr: 'पात्र व्यवसायांसाठी सदस्यत्व पॅकेजनुसार २% (बेसिक), ३% (स्टँडर्ड) किंवा ४% (प्रीमियम) ऐच्छिक रेफरल सूट सुविधा उपलब्ध आहे. प्रवाशाने भटकंती एक्सप्रेसद्वारे संपर्क साधल्यास व संबंधित व्यवसाय मालकाने बुकिंग/बिलावेळी संमती दिल्यास ही सूट लागू होते.',
      hi: 'पात्र व्यवसायों के लिए पैकेज के अनुसार २% (बेसिक), ३% (स्टैंडर्ड) या ४% (प्रीमियम) वैकल्पिक रेफरल छूट विकल्प उपलब्ध है। जब यात्री भटकंती एक्सप्रेस के माध्यम से संपर्क करता है और व्यवसाय स्वामी बुकिंग/बिल के समय पुष्टि करता है, तब यह छूट लागू होती है।',
      en: 'Eligible businesses may optionally offer a plan-linked referral discount—2% (Basic), 3% (Standard), or 4% (Premium)—when you contact them via Bhatkanti Express. Participation is optional and always subject to confirmation by the business owner at booking or billing.',
    },
  },
  {
    id: 'which-businesses-can-list',
    category: 'businesses',
    question: {
      mr: 'कोणत्या प्रकारचे व्यवसाय भटकंती एक्सप्रेसवर नोंदणी करू शकतात?',
      hi: 'किस प्रकार के व्यवसाय भटकंती एक्सप्रेस पर पंजीकरण कर सकते हैं?',
      en: 'Which types of businesses can register on Bhatkanti Express?',
    },
    answer: {
      mr: 'महाराष्ट्रातील हॉटेल्स, रिसॉर्ट्स, होमस्टे, रेस्टॉरंट्स, कॅफे, ढाबे, टॅक्सी व कार रेंटल सेवा, टूर ऑपरेटर्स तसेच कॅम्पिंग साइट्स, ट्रेकिंग, वॉटर स्पोर्ट्स, ग्लॅम्पिंग आणि ॲडव्हेंचर अनुभव देणारे सर्व स्वतंत्र व्यवसाय नोंदणी करू शकतात.',
      hi: 'महाराष्ट्र के होटल, रिसॉर्ट्स, होमस्टे, रेस्तरां, कैफ़े, ढाबे, टैक्सी व कार रेंटल सेवाएँ, टूर ऑपरेटर तथा कैंपिंग साइट्स, ट्रेकिंग, वॉटर स्पोर्ट्स, ग्लैम्पिंग और एडवेंचर अनुभव प्रदाता सभी स्वतंत्र व्यवसाय पंजीकरण कर सकते हैं।',
      en: 'Independent Maharashtra hospitality and travel businesses across four core categories can list: Hotels, Resorts & Homestays; Restaurants, Cafes & Dhabas; Tours, Travels & Cab Services; and Adventure, Trekking, Water Sports & Camping providers.',
    },
  },
  {
    id: 'subscription-plans',
    category: 'businesses',
    question: {
      mr: 'व्यवसाय नोंदणीसाठी पॅकेजेस आणि दर काय आहेत?',
      hi: 'व्यवसाय पंजीकरण के लिए पैकेज और शुल्क क्या हैं?',
      en: 'What are the subscription plans and pricing for listing a business?',
    },
    answer: {
      mr: 'आमचे ३ पारदर्शक पॅकेजेस आहेत — बेसिक (₹499/महिना, ₹2,499/६ महिने, ₹4,990/वर्ष), स्टँडर्ड (₹999/महिना, ₹4,999/६ महिने, ₹9,990/वर्ष) आणि प्रीमियम (₹1,499/महिना, ₹7,499/६ महिने, ₹14,990/वर्ष). पहिल्या २० मंजूर व्यवसायांसाठी ३ महिन्यांची मोफत पायलट नोंदणीही उपलब्ध आहे आणि कोणतेही बुकिंग कमिशन नाही.',
      hi: 'हमारे ३ पारदर्शी पैकेज हैं — बेसिक (₹499/माह, ₹2,499/६ माह, ₹4,990/वर्ष), स्टैंडर्ड (₹999/माह, ₹4,999/६ माह, ₹9,990/वर्ष) और प्रीमियम (₹1,499/माह, ₹7,499/६ माह, ₹14,990/वर्ष)। पहले २० स्वीकृत व्यवसायों के लिए ३ माह का निःशुल्क पायलट भी उपलब्ध है और ०% बुकिंग कमीशन है।',
      en: 'We offer three transparent fixed-subscription plans with 0% booking commission: Basic (₹499/mo · ₹2,499/6 mo · ₹4,990/yr), Standard (₹999/mo · ₹4,999/6 mo · ₹9,990/yr), and Premium (₹1,499/mo · ₹7,499/6 mo · ₹14,990/yr). A 3-month Free Pilot is also open for the first 20 approved businesses.',
    },
  },
  {
    id: 'instagram-story-posts',
    category: 'businesses',
    question: {
      mr: 'पॅकेजमध्ये इंस्टाग्राम स्टोरी पोस्टची सुविधा कशी दिली जाते?',
      hi: 'पैकेज में इंस्टाग्राम स्टोरी पोस्ट की सुविधा कैसे मिलती है?',
      en: 'How many Instagram Story posts are included in each billing cycle?',
    },
    answer: {
      mr: 'व्यवसाय मालकाने मासिक पॅकेज घेतल्यास महिन्यातून १ दिवस इंस्टाग्राम स्टोरी पोस्ट, ६ महिन्यांचे पॅकेज घेतल्यास ६ महिन्यांत ३ इंस्टाग्राम स्टोरी पोस्ट, आणि १ वर्षाचे पॅकेज घेतल्यास १२ महिन्यांत एकूण ७ इंस्टाग्राम स्टोरी पोस्ट भटकंती एक्सप्रेसच्या अधिकृत इंस्टाग्राम पेजवर केल्या जातात.',
      hi: 'मासिक पैकेज लेने पर महीने में १ दिन इंस्टाग्राम स्टोरी पोस्ट, ६ महीने के पैकेज में ६ महीने में ३ इंस्टाग्राम स्टोरी पोस्ट और १ साल के पैकेज में १२ महीने में कुल ७ इंस्टाग्राम स्टोरी पोस्ट भटकंती एक्सप्रेस के आधिकारिक इंस्टाग्राम पेज पर साझा की जाती हैं।',
      en: 'Instagram Story promotion scales with your chosen billing cycle: Monthly plans include 1 Instagram Story post per month (1 day/month), 6-Month plans include 3 Story posts over 6 months, and 1-Year plans include 7 Story posts over 12 months on the official Bhatkanti Express Instagram channel.',
    },
  },
  {
    id: 'lead-delivery',
    category: 'businesses',
    question: {
      mr: 'ग्राहकांची चौकशी व्यवसाय मालकापर्यंत कशी पोहोचते?',
      hi: 'ग्राहकों की पूछताछ व्यवसाय स्वामी तक कैसे पहुँचती है?',
      en: 'How do business owners receive and track customer enquiries?',
    },
    answer: {
      mr: 'जेव्हा प्रवासी तुमच्या प्रोफाइलवरून चौकशी पाठवतो, तेव्हा तिचा तपशील तुमच्या नोंदणीकृत ईमेलवर आणि व्हॉट्सॲपवर पाठवला जातो. तसेच तुम्ही चौकशी ट्रॅकर पानावरून तुमच्या व्यवसायाच्या एकूण भेटी व चौकश्यांचा अहवाल पाहू शकता.',
      hi: 'जब कोई यात्री आपकी प्रोफाइल से पूछताछ भेजता है, तो विवरण आपके पंजीकृत ईमेल और व्हाट्सऐप पर भेजा जाता है। साथ ही आप पूछताछ ट्रैकर पृष्ठ पर अपनी प्रोफाइल विज़िट और लीड्स की रिपोर्ट भी देख सकते हैं।',
      en: 'Every enquiry submitted on your profile is delivered directly to your registered Email and WhatsApp, and logged in our Enquiry Tracker so you can review your profile visits and incoming leads anytime.',
    },
  },
  {
    id: 'adventure-safety',
    category: 'platform',
    question: {
      mr: 'कॅम्पिंग, ट्रेकिंग आणि ॲडव्हेंचर ॲक्टिव्हिटीसाठी सुरक्षिततेची खात्री कशी करावी?',
      hi: 'कैंपिंग, ट्रेकिंग और एडवेंचर गतिविधियों के लिए सुरक्षा कैसे सुनिश्चित करें?',
      en: 'What safety precautions should travelers check before booking adventure or camping?',
    },
    answer: {
      mr: 'प्रत्येक ॲडव्हेंचर व कॅम्पिंग प्रोफाइलवर संबंधित ॲक्टिव्हिटीची सुरक्षा सूचना, वय व फिटनेस आवश्यकता आणि समाविष्ट सुविधा दिलेल्या असतात. तरीही सहलीपूर्वी हवामान, प्रमाणित मार्गदर्शक, लाइफ जॅकेट/सुरक्षा साधने व स्थानिक वनविभाग नियमांची थेट आयोजकांकडून खात्री करून घ्यावी.',
      hi: 'प्रत्येक एडवेंचर और कैंपिंग प्रोफाइल पर गतिविधि के सुरक्षा निर्देश, आयु व फिटनेस आवश्यकता और शामिल सुविधाएँ दी जाती हैं। फिर भी यात्रा से पहले मौसम, प्रमाणित गाइड, लाइफ जैकेट/सेफ्टी गियर और स्थानीय नियमों की पुष्टि सीधे आयोजक से अवश्य करें।',
      en: 'Each Adventure & Camping profile displays activity-specific safety notes, age and fitness guidance, and inclusions provided by the host. Travelers should still verify live weather conditions, certified instructors, safety gear, and local forest or marine regulations directly with the operator before participating.',
    },
  },
  {
    id: 'contact-support',
    category: 'platform',
    question: {
      mr: 'माहिती सुधारणा, नवीन ठिकाण सुचवणे किंवा मदतीसाठी संपर्क कसा साधावा?',
      hi: 'जानकारी सुधार, नए स्थान का सुझाव या सहायता के लिए कैसे संपर्क करें?',
      en: 'How can I suggest a destination, report an update, or contact support?',
    },
    answer: {
      mr: 'तुम्ही आमच्या “संपर्क” (Contact) पानावरील फॉर्मद्वारे थेट संदेश पाठवू शकता किंवा भटकंती एक्सप्रेसच्या अधिकृत Instagram, Facebook आणि YouTube चॅनेलवरून आमच्याशी जोडू शकता.',
      hi: 'आप हमारे “संपर्क” (Contact) पृष्ठ के फॉर्म द्वारा सीधे संदेश भेज सकते हैं या भटकंती एक्सप्रेस के आधिकारिक Instagram, Facebook और YouTube चैनल के माध्यम से हमसे जुड़ सकते हैं।',
      en: 'You can send us a message anytime via the Contact page form, or reach out through the official Bhatkanti Express Instagram, Facebook, and YouTube channels.',
    },
  },
];

export function buildFaqPageJsonLd(lang: Language, pageUrl: string): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    url: pageUrl,
    inLanguage: lang,
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question[lang],
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer[lang],
      },
    })),
  };
}
