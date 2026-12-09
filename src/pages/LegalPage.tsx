import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionWave } from '../components/SectionWaves';
import { UI } from '../data/i18n';
import type { Language } from '../types/content';

interface LegalPageProps {
  lang: Language;
  mode: 'privacy' | 'terms';
}

const PRIVACY_SECTIONS: Record<Language, { heading: string; body: string }[]> = {
  mr: [
    {
      heading: '१. संकलित केलेली माहिती',
      body: 'भटकंती एक्सप्रेसवर सामान्य वाचनासाठी कोणतेही खाते उघडण्याची आवश्यकता नाही. जेव्हा तुम्ही संपर्क फॉर्म किंवा व्यवसायासाठी चौकशी फॉर्म भरता, तेव्हा केवळ तुम्ही स्वतः दिलेली माहिती (नाव, फोन क्रमांक, ईमेल आणि संदेश) संकलित केली जाते.',
    },
    {
      heading: '२. विश्लेषणे (Analytics) आणि UTM नोंदी',
      body: 'वाचकांना कोणते लेख आणि विभाग सर्वाधिक उपयुक्त ठरतात हे समजण्यासाठी आम्ही Google Analytics (GA4) आणि निनावी वाचन आकडेवारी वापरतो. यात वैयक्तिक संवेदनशील माहिती विकली किंवा अनावश्यकरीत्या सामायिक केली जात नाही.',
    },
    {
      heading: '३. व्यवसाय चौकशी डेटा गोपनीयता',
      body: 'भविष्यातील व्यवसाय निर्देशिकेत तुम्ही ज्या विशिष्ट व्यवसायासाठी चौकशी पाठवता, ती माहिती केवळ त्याच संबंधित व्यवसायाला आणि व्यासपीठाच्या लीड नोंदणीसाठी वापरली जाईल. कोणत्याही व्यवसायाला इतर व्यवसायांच्या लीड्स पाहण्याचा अधिकार असणार नाही.',
    },
  ],
  hi: [
    {
      heading: '१. एकत्रित की जाने वाली जानकारी',
      body: 'भटकंती एक्सप्रेस पर लेख और यात्रा गाइड पढ़ने के लिए किसी खाते की आवश्यकता नहीं है। जब आप संपर्क या व्यवसाय पूछताछ फॉर्म भरते हैं, तो केवल आपके द्वारा स्वेच्छा से दी गई संपर्क जानकारी दर्ज की जाती है।',
    },
    {
      heading: '२. एनालिटिक्स और UTM ट्रैकिंग',
      body: 'वेबसाइट की उपयोगिता और पाठक रुचि समझने के लिए Google Analytics (GA4) और सामान्य ट्रैफिक स्रोत (UTM) का उपयोग किया जाता है। हम उपयोगकर्ता डेटा किसी तृतीय पक्ष को बेचते नहीं हैं।',
    },
    {
      heading: '३. व्यवसाय पूछताछ डेटा सुरक्षा',
      body: 'भविष्य की व्यवसाय निर्देशिका में भेजी गई पूछताछ केवल उसी संबंधित व्यवसाय और मंच के रिकॉर्ड के लिए उपयोग की जाएगी। प्रत्येक व्यवसाय केवल अपनी लीड्स देख सकेगा।',
    },
  ],
  en: [
    {
      heading: '1. Information We Collect',
      body: 'Reading destination guides and blogs on Bhatkanti Express requires no account or login. We only receive personal contact details when you voluntarily submit a contact message, business listing request, or business enquiry form.',
    },
    {
      heading: '2. Analytics & Attribution',
      body: 'We use privacy-respecting web analytics (GA4 ready) and UTM parameters to understand which Maharashtra destination guides, languages, and Instagram Reels are most helpful to readers. We never sell personal reader data.',
    },
    {
      heading: '3. Business Enquiry Handling',
      body: 'When live independent business listings launch, enquiries submitted on a business profile are shared only with that specific independent provider and logged by the platform owner for subscription attribution. Businesses cannot access leads belonging to other businesses.',
    },
  ],
};

const TERMS_SECTIONS: Record<Language, { heading: string; body: string }[]> = {
  mr: [
    {
      heading: '१. व्यासपीठाची भूमिका — आम्ही ट्रॅव्हल एजन्सी नाही',
      body: 'भटकंती एक्सप्रेस हे केवळ महाराष्ट्र प्रवास माहिती, ब्लॉग आणि स्वतंत्र व्यवसाय शोध व्यासपीठ आहे. आम्ही टूर ऑपरेटर, ट्रॅव्हल एजंट, वैयक्तिक गाईड किंवा बुकिंग सेवा नाही. आम्ही स्वतः सहली आयोजित करत नाही किंवा बुकिंगवर कमिशन घेत नाही.',
    },
    {
      heading: '२. चौकशी म्हणजे निश्चित बुकिंग नाही',
      body: 'कोणत्याही व्यवसाय पानावरून पाठवलेली चौकशी ही केवळ प्राथमिक संपर्क विनंती असते—ती बुकिंगची पुष्टी नाही. दर, उपलब्धता, सेवा दर्जा आणि देयक यांबाबत प्रवासी थेट संबंधित स्वतंत्र सेवा पुरवठादाराशी व्यवहार करतात.',
    },
    {
      heading: '३. माहितीची अचूकता आणि प्रवास जबाबदारी',
      body: 'आमचे सर्व लेख अचूक व पडताळलेल्या माहितीवर आधारित ठेवण्याचा प्रयत्न असतो. तथापि मंदिरांच्या दर्शन वेळा, वनविभाग किंवा पुरातत्व खात्याचे प्रवेश शुल्क, हवामान आणि रस्त्यांची स्थिती बदलू शकते. प्रवासापूर्वी स्थानिक खात्री करणे प्रवाशाची जबाबदारी आहे.',
    },
    {
      heading: '४. नमुना नोंदी (Demo Listings)',
      body: 'सध्या निर्देशिका विभागात दाखवलेले सर्व व्यवसाय व टूर पॅकेजेस स्पष्टपणे “नमुना नोंद (Demo Preview)” म्हणून नमूद केले आहेत. कोणताही काल्पनिक व्यवसाय खरा म्हणून सादर केलेला नाही.',
    },
    {
      heading: '५. ऐच्छिक ग्राहक रेफरल सूट अटी (बेसिक २% · स्टँडर्ड ३% · प्रीमियम ४%)',
      body: 'भटकंती एक्सप्रेसवरील सदस्यत्व पॅकेजशी संबंधित ग्राहक सूट (बेसिक २%, स्टँडर्ड ३%, प्रीमियम ४%) ही पात्र प्रवास व्यवसायांसाठी (हॉटेल्स, रिसॉर्ट्स, होमस्टे, रेस्टॉरंट्स, कॅफे, कार/टॅक्सी रेंटल, टूर ऑपरेटर्स, ॲडव्हेंचर ॲक्टिव्हिटी व कॅम्पिंग) पूर्णपणे ऐच्छिक आहे. ही सूट श्रेणीनुसार संबंधित बुकिंग, बिल, भाडे, टूर पॅकेज किंवा ॲक्टिव्हिटी बुकिंगवर केवळ तेव्हाच लागू होते जेव्हा ग्राहक भटकंती एक्सप्रेसद्वारे संपर्क किंवा चौकशी करतो आणि संबंधित व्यवसाय मालक बुकिंग किंवा देयक पुष्टीवेळी तिची पात्रता मंजूर करतो. व्यवसायाच्या सहमतीशिवाय कोणतीही सूट हमी मानली जाणार नाही.',
    },
  ],
  hi: [
    {
      heading: '१. मंच की भूमिका — हम ट्रैवल एजेंसी नहीं हैं',
      body: 'भटकंती एक्सप्रेस एक स्वतंत्र महाराष्ट्र यात्रा सूचना, ब्लॉग और व्यवसाय खोज मंच है। हम कोई ट्रैवल एजेंसी, टूर ऑपरेटर या व्यक्तिगत गाइड सेवा नहीं हैं और न ही बुकिंग कमीशन लेते हैं।',
    },
    {
      heading: '२. पूछताछ पक्की बुकिंग नहीं है',
      body: 'किसी भी व्यवसाय पृष्ठ पर भेजी गई पूछताछ बुकिंग की पुष्टि नहीं है। यात्री शुल्क, उपलब्धता और सेवा शर्तों के लिए सीधे संबंधित स्वतंत्र सेवा प्रदाता से संवाद व लेन-देन करते हैं।',
    },
    {
      heading: '३. सूचना की सटीकता और यात्रा सावधानी',
      body: 'हम प्रामाणिक और सत्यापित जानकारी देने का प्रयास करते हैं, फिर भी दर्शन समय, वन/पुरातत्व प्रवेश शुल्क, मौसम और सड़क स्थिति बदल सकती है। यात्रा से पहले स्थानीय पुष्टि आवश्यक है।',
    },
    {
      heading: '४. नमूना प्रविष्टियाँ (Demo Listings)',
      body: 'निर्देशिका में वर्तमान में प्रदर्शित सभी होटल, पैकेज और सेवाएं स्पष्ट रूप से नमूना प्रविष्टि (Demo Preview) के रूप में चिह्नित हैं।',
    },
    {
      heading: '५. वैकल्पिक ग्राहक रेफरल छूट शर्तें (बेसिक २% · स्टैंडर्ड ३% · प्रीमियम ४%)',
      body: 'भटकंती एक्सप्रेस की सदस्यता योजनाओं से जुड़ी ग्राहक छूट (बेसिक २%, स्टैंडर्ड ३%, प्रीमियम ४%) पात्र यात्रा व्यवसायों (होटल, रिसॉर्ट्स, होमस्टे, रेस्टोरेंट, कैफ़े, कार/टैक्सी रेंटल, टूर ऑपरेटर, एडवेंचर एक्टिविटी एवं कैंपिंग प्रदाता) के लिए पूरी तरह वैकल्पिक है। यह छूट श्रेणी के अनुसार संबंधित बुकिंग, बिल, किराए, टूर पैकेज या एक्टिविटी बुकिंग पर केवल तभी लागू होती है जब ग्राहक भटकंती एक्सप्रेस के माध्यम से संपर्क/पूछताछ करता है और व्यवसाय स्वामी बुकिंग या भुगतान पुष्टि के समय पात्रता की पुष्टि व स्वीकृति देता है। व्यवसाय की सहमति के बिना कोई भी छूट गारंटीकृत नहीं है।',
    },
  ],
  en: [
    {
      heading: '1. Platform Role — Not a Travel Agency or Tour Operator',
      body: 'Bhatkanti Express is an independent Maharashtra travel information, heritage blogging, and business discovery platform. We do not operate tours, provide personal travel guides, arrange transport, or process bookings on commission.',
    },
    {
      heading: '2. Enquiries Are Not Confirmed Bookings',
      body: 'Submitting an enquiry form or clicking a WhatsApp/call link on a listed business page initiates direct communication with an independent third-party service provider. An enquiry is never a confirmed booking, and Bhatkanti Express is not a party to any transaction between travelers and listed businesses.',
    },
    {
      heading: '3. Information Accuracy & Travel Responsibility',
      body: 'We publish researched, factual guides without invented claims or fake reviews. However, temple darshan schedules, Forest Department / ASI entry fees, ferry timings, and road conditions change seasonally. Travelers should confirm current local rules prior to departure.',
    },
    {
      heading: '4. Demo / Sample Listings Disclosure',
      body: 'All businesses and packages currently displayed in the preview directory are clearly labeled as Demo / Sample Listings illustrating the upcoming subscription directory structure and do not represent real commercial entities.',
    },
    {
      heading: '5. Optional Customer Referral Discount Terms (Basic 2% · Standard 3% · Premium 4%)',
      body: 'Plan-linked customer discounts (Basic 2%, Standard 3%, Premium 4%) are strictly optional for eligible travel-related businesses—including Hotels, Resorts, Homestays, Restaurants, Cafes, Car/Taxi Rentals, Tour Operators, Adventure Activities, and Camping providers—and are never forced. Depending on the business category, the discount applies to the relevant stay booking, dining bill, rental charge, tour package, or activity booking only when the customer contacts or enquires through Bhatkanti Express and the business owner confirms eligibility and approves the discount during booking or payment confirmation. No discount is guaranteed unless agreed to by the business.',
    },
  ],
};

export function LegalPage({
  lang,
  mode,
  onNavigate,
}: LegalPageProps & { onNavigate?: (subpath: string) => void }) {
  const navT = UI[lang].nav;
  const t = UI[lang].legal;
  const sections = mode === 'privacy' ? PRIVACY_SECTIONS[lang] : TERMS_SECTIONS[lang];
  const title = mode === 'privacy' ? t.privacyTitle : t.termsTitle;

  return (
    <div className="bg-white">
      <section className="bg-paper-100 bg-topo-light pt-10 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {onNavigate && (
            <Breadcrumbs
              items={[{ label: navT.home, subpath: '/' }, { label: title }]}
              lang={lang}
              onNavigate={onNavigate}
              tone="light"
            />
          )}
          <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-600">
            {t.lastUpdated}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-ink-900">{title}</h1>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-paper-100" variant="curve" className="-mt-1" />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        {sections.map((section, idx) => (
          <section key={idx} className="p-6 rounded-2xl bg-paper-50 border border-paper-200 space-y-2.5">
            <h2 className="text-xl font-editorial font-bold text-ink-900">{section.heading}</h2>
            <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{section.body}</p>
          </section>
        ))}
      </article>
    </div>
  );
}
