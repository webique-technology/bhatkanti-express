import { CheckCircle2, Mail } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionWave } from '../components/SectionWaves';
import { UI } from '../data/i18n';
import type { Language } from '../types/content';

interface RefundPolicyPageProps {
  lang: Language;
  onNavigate?: (subpath: string) => void;
}

interface PolicyContent {
  title: string;
  lastUpdated: string;
  introParagraphs: string[];
  sec1Title: string;
  sec1Bullets: string[];
  sec2Title: string;
  sec2Bullets: string[];
  sec3Title: string;
  sec3Lead: string;
  sec3TableHeaders: [string, string];
  sec3TableRows: [string, string][];
  sec3Bullets: string[];
  sec4Title: string;
  sec4Body: string;
  sec5Title: string;
  sec5Body: string;
  sec6Title: string;
  sec6Bullets: string[];
  sec7Title: string;
  sec7Body: string;
  sec8Title: string;
  sec8Lead: string;
  sec8EmailLabel: string;
  sec8Email: string;
  sec8Note: string;
  sec9Title: string;
  sec9Paragraphs: string[];
}

const REFUND_POLICY_CONTENT: Record<Language, PolicyContent> = {
  mr: {
    title: 'परतावा आणि रद्दीकरण धोरण (Refund & Cancellation Policy)',
    lastUpdated: 'शेवटचे अद्यतन: १६ डिसेंबर २०२६',
    introParagraphs: [
      'भटकंती एक्सप्रेस हे एक प्रवास शोध (Travel Discovery) आणि व्यवसाय सूचीकरण (Business Listing) व्यासपीठ आहे. हे वापरकर्त्यांना पर्यटन स्थळे शोधण्यात आणि त्या ठिकाणी उपलब्ध असलेले व्यवसाय व सेवा जाणून घेण्यास मदत करते.',
      'हे धोरण केवळ भटकंती एक्सप्रेसला केलेल्या व्यवसाय सूचीकरण सदस्यत्व (Business Listing Subscription) पेमेंटसाठी लागू आहे.',
    ],
    sec1Title: '१. मासिक सदस्यत्व (Monthly Subscription)',
    sec1Bullets: [
      'पेमेंट पूर्ण झाल्यानंतर कोणताही परतावा (Refund) दिला जाणार नाही.',
      'सदस्यत्व वापरले असो किंवा न वापरले असो, हा नियम लागू राहील.',
    ],
    sec2Title: '२. ६ महिन्यांचे सदस्यत्व (6 Months Subscription)',
    sec2Bullets: [
      'पेमेंट पूर्ण झाल्यानंतर कोणताही परतावा (Refund) दिला जाणार नाही.',
      'सदस्यत्व वापरले असो किंवा न वापरले असो, हा नियम लागू राहील.',
    ],
    sec3Title: '३. १ वर्षाचे सदस्यत्व (1 Year Subscription)',
    sec3Lead:
      'वार्षिक सदस्यत्वासाठी, परताव्याची गणना सदस्यत्व सक्रिय झाल्याच्या तारखेपासून (Subscription Activation Date) रद्दीकरणाच्या कालावधीनुसार केली जाईल.',
    sec3TableHeaders: ['रद्दीकरण कालावधी (Cancellation Period)', 'परतावा टक्केवारी (Refund Percentage)'],
    sec3TableRows: [
      ['पहिले ३ महिने', '७०%'],
      ['३ महिन्यांनंतर ते ६ महिन्यांपर्यंत', '४५%'],
      ['६ महिन्यांनंतर', 'परतावा नाही (No Refund)'],
    ],
    sec3Bullets: [
      'परताव्याची गणना प्रत्यक्ष भरलेल्या सदस्यत्व रकमेवर केली जाईल.',
      'रद्दीकरणाची विनंती अधिकृत संपर्क ईमेलद्वारे सादर करणे आवश्यक आहे.',
      'रद्दीकरण विनंती प्राप्त झाल्यानंतर व्यवसाय नोंदणी (Listing) निष्क्रिय करण्याची प्रक्रिया केली जाईल.',
    ],
    sec4Title: '४. दुहेरी पेमेंट (Duplicate Payments)',
    sec4Body:
      'जर ग्राहकाने चुकून एकाच सदस्यत्वासाठी दुहेरी पेमेंट केले असेल, तर पडताळणीनंतर अतिरिक्त रक्कम परत (Refund) केली जाईल.',
    sec5Title: '५. तांत्रिक अडचणी (Technical Issues)',
    sec5Body:
      'जर पेमेंट प्राप्त झाले असेल परंतु भटकंती एक्सप्रेसकडील तांत्रिक अडचणीमुळे व्यवसाय नोंदणी सक्रिय करता आली नाही आणि ती समस्या सोडवता आली नाही, तर योग्य परतावा किंवा पर्यायी उपाय उपलब्ध करून दिला जाईल.',
    sec6Title: '६. प्रवास बुकिंग आणि व्यवसाय व्यवहार (Travel Bookings & Business Transactions)',
    sec6Bullets: [
      'भटकंती एक्सप्रेस कोणतेही प्रवास, हॉटेल, टूर किंवा इतर सेवांचे बुकिंग स्वीकारत नाही.',
      'भटकंती एक्सप्रेस ग्राहकांकडून कोणतेही बुकिंग पेमेंट किंवा व्यवहाराची रक्कम गोळा करत नाही.',
      'भटकंती एक्सप्रेस ग्राहकांच्या बुकिंगवर किंवा व्यवसाय व्यवहारांवर कोणतेही कमिशन आकारत नाही.',
      'सर्व आर्थिक व्यवहार थेट ग्राहक आणि संबंधित व्यवसाय मालक यांच्यातच होतात.',
      'बुकिंग पुष्टी, पेमेंट, रद्दीकरण, परतावा, सेवा वितरण आणि संबंधित सर्व जबाबदाऱ्या थेट ग्राहक आणि व्यवसाय मालक यांच्यातच हाताळल्या जातात.',
      'भटकंती एक्सप्रेस ग्राहकांना संबंधित व्यवसाय आणि सेवा शोधण्यासाठी केवळ व्यवसाय शोध व सूचीकरण व्यासपीठ उपलब्ध करून देते.',
    ],
    sec7Title: '७. परतावा प्रक्रिया कालावधी (Refund Processing Time)',
    sec7Body:
      'मंजूर झालेले सदस्यत्व परतावे सामान्यतः ७ ते १० कामकाजाच्या दिवसांत (Working Days) प्रक्रिया केले जातील. प्रत्यक्ष रक्कम जमा होण्याचा वेळ संबंधित बँक किंवा पेमेंट प्रदात्यावर अवलंबून असू शकतो.',
    sec8Title: '८. परतावा विनंत्या (Refund Requests)',
    sec8Lead: 'सदस्यत्व रद्दीकरण किंवा परताव्याशी संबंधित चौकशीसाठी:',
    sec8EmailLabel: 'ईमेल:',
    sec8Email: 'contact@bhatkantiexpress.com',
    sec8Note: 'वापरकर्त्यांनी त्यांचे व्यवसायाचे नाव, नोंदणीकृत मोबाइल क्रमांक आणि पेमेंट तपशील प्रदान करावा.',
    sec9Title: '९. धोरण अद्यतने (Policy Updates)',
    sec9Paragraphs: [
      'आवश्यकतेनुसार भटकंती एक्सप्रेस या धोरणात बदल किंवा अद्यतन करू शकते. सुधारित धोरणे वेबसाइटवर प्रकाशित केली जातील.',
      'या धोरणातील कोणतीही बाब लागू कायद्यांतर्गत ग्राहकांना उपलब्ध असलेले कोणतेही वैधानिक हक्क मर्यादित करत नाही.',
    ],
  },
  hi: {
    title: 'रिफंड एवं रद्दीकरण नीति (Refund & Cancellation Policy)',
    lastUpdated: 'अंतिम अद्यतन: 16 दिसंबर 2026',
    introParagraphs: [
      'भटकंती एक्सप्रेस एक यात्रा खोज (Travel Discovery) और व्यवसाय सूचीकरण (Business Listing) मंच है। यह उपयोगकर्ताओं को पर्यटन स्थलों को खोजने और उन स्थानों पर उपलब्ध व्यवसायों तथा सेवाओं की जानकारी प्राप्त करने में सहायता करता है।',
      'यह नीति केवल भटकंती एक्सप्रेस को किए गए व्यवसाय सूचीकरण सदस्यता (Business Listing Subscription) भुगतानों पर लागू होती है।',
    ],
    sec1Title: '1. मासिक सदस्यता (Monthly Subscription)',
    sec1Bullets: [
      'भुगतान पूर्ण होने के बाद कोई रिफंड नहीं दिया जाएगा।',
      'यह नियम सदस्यता के उपयोग किए जाने या न किए जाने, दोनों स्थितियों में लागू होता है।',
    ],
    sec2Title: '2. 6 माह की सदस्यता (6 Months Subscription)',
    sec2Bullets: [
      'भुगतान पूर्ण होने के बाद कोई रिफंड नहीं दिया जाएगा।',
      'यह नियम सदस्यता के उपयोग किए जाने या न किए जाने, दोनों स्थितियों में लागू होता है।',
    ],
    sec3Title: '3. 1 वर्ष की सदस्यता (1 Year Subscription)',
    sec3Lead:
      'वार्षिक सदस्यता के लिए, रिफंड की गणना सदस्यता सक्रिय होने की तिथि (Subscription Activation Date) से रद्दीकरण अवधि के अनुसार की जाएगी।',
    sec3TableHeaders: ['रद्दीकरण अवधि (Cancellation Period)', 'रिफंड प्रतिशत (Refund Percentage)'],
    sec3TableRows: [
      ['पहले 3 महीने', '70%'],
      ['3 महीने के बाद से 6 महीने तक', '45%'],
      ['6 महीने के बाद', 'कोई रिफंड नहीं (No Refund)'],
    ],
    sec3Bullets: [
      'रिफंड की गणना वास्तविक भुगतान की गई सदस्यता राशि पर की जाएगी।',
      'रद्दीकरण अनुरोध आधिकारिक संपर्क ईमेल के माध्यम से प्रस्तुत किया जाना आवश्यक है।',
      'रद्दीकरण अनुरोध प्राप्त होने के बाद लिस्टिंग निष्क्रिय (Deactivation) करने की प्रक्रिया पूरी की जाएगी।',
    ],
    sec4Title: '4. दोहरा भुगतान (Duplicate Payments)',
    sec4Body:
      'यदि कोई ग्राहक गलती से एक ही सदस्यता के लिए दो बार भुगतान कर देता है, तो सत्यापन के बाद अतिरिक्त भुगतान राशि रिफंड कर दी जाएगी।',
    sec5Title: '5. तकनीकी समस्याएँ (Technical Issues)',
    sec5Body:
      'यदि भुगतान प्राप्त हो गया है लेकिन भटकंती एक्सप्रेस की ओर से किसी तकनीकी समस्या के कारण व्यवसाय लिस्टिंग सक्रिय नहीं हो पाती है और समस्या का समाधान नहीं हो पाता है, तो उचित रिफंड या वैकल्पिक समाधान प्रदान किया जाएगा।',
    sec6Title: '6. यात्रा बुकिंग और व्यवसाय लेन-देन (Travel Bookings & Business Transactions)',
    sec6Bullets: [
      'भटकंती एक्सप्रेस किसी भी यात्रा, होटल, टूर या अन्य सेवा की बुकिंग स्वीकार नहीं करता है।',
      'भटकंती एक्सप्रेस ग्राहकों से कोई बुकिंग भुगतान या लेन-देन राशि एकत्र नहीं करता है।',
      'भटकंती एक्सप्रेस ग्राहकों की बुकिंग या व्यवसाय लेन-देन पर कोई कमीशन नहीं लेता है।',
      'सभी लेन-देन सीधे ग्राहक और संबंधित व्यवसाय स्वामी के बीच ही होते हैं।',
      'बुकिंग पुष्टि, भुगतान, रद्दीकरण, रिफंड, सेवा वितरण और संबंधित जिम्मेदारियाँ सीधे ग्राहक और व्यवसाय स्वामी के बीच ही संभाली जाती हैं।',
      'भटकंती एक्सप्रेस ग्राहकों को उपयुक्त व्यवसाय और सेवाएँ खोजने में सहायता हेतु केवल व्यवसाय खोज और सूचीकरण मंच प्रदान करता है।',
    ],
    sec7Title: '7. रिफंड प्रोसेसिंग समय (Refund Processing Time)',
    sec7Body:
      'स्वीकृत सदस्यता रिफंड सामान्यतः 7–10 कार्य दिवसों (Working Days) के भीतर प्रोसेस किए जाएंगे। वास्तविक क्रेडिट समय संबंधित बैंक या भुगतान प्रदाता पर निर्भर हो सकता है।',
    sec8Title: '8. रिफंड अनुरोध (Refund Requests)',
    sec8Lead: 'सदस्यता रद्दीकरण या रिफंड से संबंधित पूछताछ के लिए:',
    sec8EmailLabel: 'ईमेल:',
    sec8Email: 'contact@bhatkantiexpress.com',
    sec8Note: 'उपयोगकर्ताओं को अपना व्यवसाय नाम, पंजीकृत मोबाइल नंबर और भुगतान विवरण प्रदान करना चाहिए।',
    sec9Title: '9. नीति अद्यतन (Policy Updates)',
    sec9Paragraphs: [
      'भटकंती एक्सप्रेस आवश्यकता होने पर इस नीति को अद्यतन कर सकता है। संशोधित नीतियाँ वेबसाइट पर प्रकाशित की जाएंगी।',
      'इस नीति की कोई भी बात लागू कानून के अंतर्गत ग्राहकों को प्राप्त किसी भी वैधानिक अधिकार को सीमित नहीं करती है।',
    ],
  },
  en: {
    title: 'Refund & Cancellation Policy',
    lastUpdated: 'Last Updated: 16 December 2026',
    introParagraphs: [
      'Bhatkanti Express is a Travel Discovery and Business Listing Platform. It helps users discover destinations and explore businesses and services available at those locations.',
      'This policy applies only to Business Listing Subscription payments made to Bhatkanti Express.',
    ],
    sec1Title: '1. Monthly Subscription',
    sec1Bullets: [
      'No refund will be provided after payment completion.',
      'This applies whether the subscription is used or unused.',
    ],
    sec2Title: '2. 6 Months Subscription',
    sec2Bullets: [
      'No refund will be provided after payment completion.',
      'This applies whether the subscription is used or unused.',
    ],
    sec3Title: '3. 1 Year Subscription',
    sec3Lead:
      'For annual subscriptions, refunds will be calculated according to the cancellation period from the Subscription Activation Date.',
    sec3TableHeaders: ['Cancellation Period', 'Refund Percentage'],
    sec3TableRows: [
      ['First 3 Months', '70%'],
      ['After 3 Months up to 6 Months', '45%'],
      ['After 6 Months', 'No Refund'],
    ],
    sec3Bullets: [
      'Refund will be calculated on the actual subscription amount paid.',
      'Cancellation requests must be submitted through the official contact email.',
      'Listing deactivation will be processed after receiving the cancellation request.',
    ],
    sec4Title: '4. Duplicate Payments',
    sec4Body:
      'If a customer accidentally makes duplicate payments for the same subscription, the additional payment will be refunded after verification.',
    sec5Title: '5. Technical Issues',
    sec5Body:
      'If payment is received but the business listing cannot be activated due to a technical issue from Bhatkanti Express, and the issue cannot be resolved, an appropriate refund or alternative resolution will be provided.',
    sec6Title: '6. Travel Bookings & Business Transactions',
    sec6Bullets: [
      'Bhatkanti Express does not accept travel, hotel, tour or other service bookings.',
      'Bhatkanti Express does not collect booking payments or transaction amounts from customers.',
      'Bhatkanti Express does not charge any commission on customer bookings or business transactions.',
      'All transactions take place directly between the customer and the respective business owner.',
      'Booking confirmation, payments, cancellations, refunds, service delivery and related responsibilities are handled directly between the customer and business owner.',
      'Bhatkanti Express provides a business discovery and listing platform to help customers find relevant businesses and services.',
    ],
    sec7Title: '7. Refund Processing Time',
    sec7Body:
      'Approved subscription refunds will generally be processed within 7–10 working days. Actual credit time may depend on the bank or payment provider.',
    sec8Title: '8. Refund Requests',
    sec8Lead: 'For subscription cancellation or refund-related queries:',
    sec8EmailLabel: 'Email:',
    sec8Email: 'contact@bhatkantiexpress.com',
    sec8Note: 'Users should provide their Business Name, Registered Mobile Number and Payment Details.',
    sec9Title: '9. Policy Updates',
    sec9Paragraphs: [
      'Bhatkanti Express may update this policy when necessary. Revised policies will be published on the website.',
      'Nothing in this policy limits any statutory rights available to customers under applicable law.',
    ],
  },
};

export function RefundPolicyPage({ lang, onNavigate }: RefundPolicyPageProps) {
  const navT = UI[lang].nav;
  const content = REFUND_POLICY_CONTENT[lang];

  return (
    <div className="bg-white">
      <section className="bg-paper-100 bg-topo-light pt-10 pb-12 sm:pb-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {onNavigate && (
            <Breadcrumbs
              items={[{ label: navT.home, subpath: '/' }, { label: content.title }]}
              lang={lang}
              onNavigate={onNavigate}
              tone="light"
            />
          )}
          <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-600">
            {content.lastUpdated}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-ink-900 leading-tight">
            {content.title}
          </h1>
          <div className="space-y-2.5 pt-1 text-sm sm:text-base text-ink-700 leading-relaxed">
            {content.introParagraphs.map((paragraph, idx) => (
              <p key={idx} className={idx === 1 ? 'font-medium text-ink-900' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <SectionWave fillClass="fill-white" bgClass="bg-paper-100" variant="curve" className="-mt-1" />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6 sm:space-y-8">
        {/* 1. Monthly Subscription */}
        <section className="p-6 sm:p-7 rounded-2xl bg-paper-50 border border-paper-200 space-y-3">
          <h2 className="text-xl font-editorial font-bold text-ink-900">{content.sec1Title}</h2>
          <ul className="space-y-2 text-sm sm:text-base text-ink-700 leading-relaxed">
            {content.sec1Bullets.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-sahyadri-800 shrink-0 mt-1" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 2. 6 Months Subscription */}
        <section className="p-6 sm:p-7 rounded-2xl bg-paper-50 border border-paper-200 space-y-3">
          <h2 className="text-xl font-editorial font-bold text-ink-900">{content.sec2Title}</h2>
          <ul className="space-y-2 text-sm sm:text-base text-ink-700 leading-relaxed">
            {content.sec2Bullets.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-sahyadri-800 shrink-0 mt-1" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. 1 Year Subscription */}
        <section className="p-6 sm:p-7 rounded-2xl bg-paper-50 border border-paper-200 space-y-4">
          <h2 className="text-xl font-editorial font-bold text-ink-900">{content.sec3Title}</h2>
          <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{content.sec3Lead}</p>

          <div className="overflow-x-auto rounded-xl border border-paper-200 bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-sahyadri-900 text-white text-xs sm:text-sm font-semibold uppercase tracking-wide">
                  <th scope="col" className="px-4 sm:px-5 py-3.5">
                    {content.sec3TableHeaders[0]}
                  </th>
                  <th scope="col" className="px-4 sm:px-5 py-3.5 text-right sm:text-left">
                    {content.sec3TableHeaders[1]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-200 text-sm sm:text-base text-ink-900">
                {content.sec3TableRows.map(([period, pct], idx) => (
                  <tr key={idx} className="hover:bg-paper-50/70 transition-colors">
                    <td className="px-4 sm:px-5 py-3.5 font-medium text-ink-900">{period}</td>
                    <td className="px-4 sm:px-5 py-3.5 font-semibold text-sahyadri-800 text-right sm:text-left tabular-nums">
                      {pct}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="space-y-2 text-sm sm:text-base text-ink-700 leading-relaxed">
            {content.sec3Bullets.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-sahyadri-800 shrink-0 mt-1" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Duplicate Payments */}
        <section className="p-6 sm:p-7 rounded-2xl bg-paper-50 border border-paper-200 space-y-2.5">
          <h2 className="text-xl font-editorial font-bold text-ink-900">{content.sec4Title}</h2>
          <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{content.sec4Body}</p>
        </section>

        {/* 5. Technical Issues */}
        <section className="p-6 sm:p-7 rounded-2xl bg-paper-50 border border-paper-200 space-y-2.5">
          <h2 className="text-xl font-editorial font-bold text-ink-900">{content.sec5Title}</h2>
          <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{content.sec5Body}</p>
        </section>

        {/* 6. Travel Bookings & Business Transactions */}
        <section className="p-6 sm:p-7 rounded-2xl bg-paper-50 border border-paper-200 space-y-3">
          <h2 className="text-xl font-editorial font-bold text-ink-900">{content.sec6Title}</h2>
          <ul className="space-y-2 text-sm sm:text-base text-ink-700 leading-relaxed">
            {content.sec6Bullets.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-1" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 7. Refund Processing Time */}
        <section className="p-6 sm:p-7 rounded-2xl bg-paper-50 border border-paper-200 space-y-2.5">
          <h2 className="text-xl font-editorial font-bold text-ink-900">{content.sec7Title}</h2>
          <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{content.sec7Body}</p>
        </section>

        {/* 8. Refund Requests */}
        <section className="p-6 sm:p-7 rounded-2xl bg-paper-50 border border-paper-200 space-y-3">
          <h2 className="text-xl font-editorial font-bold text-ink-900">{content.sec8Title}</h2>
          <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{content.sec8Lead}</p>
          <div className="inline-flex flex-wrap items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-paper-200 text-sm sm:text-base">
            <Mail className="w-4 h-4 text-terracotta-600 shrink-0" aria-hidden="true" />
            <span className="font-semibold text-ink-900">{content.sec8EmailLabel}</span>
            <a
              href={`mailto:${content.sec8Email}`}
              className="font-semibold text-sahyadri-800 hover:text-terracotta-600 underline underline-offset-2 transition-colors"
            >
              {content.sec8Email}
            </a>
          </div>
          <p className="text-sm sm:text-base text-ink-700 leading-relaxed">{content.sec8Note}</p>
        </section>

        {/* 9. Policy Updates */}
        <section className="p-6 sm:p-7 rounded-2xl bg-paper-50 border border-paper-200 space-y-2.5">
          <h2 className="text-xl font-editorial font-bold text-ink-900">{content.sec9Title}</h2>
          <div className="space-y-2.5 text-sm sm:text-base text-ink-700 leading-relaxed">
            {content.sec9Paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
