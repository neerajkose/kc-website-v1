import { ADDRESS, EMAIL, PHONE } from './content'

export const LANG_STORAGE_KEY = 'kc_lang'

export const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'mr', label: 'मराठी' },
]

export const t = {
  en: {
    brand: 'Kose Construction',
    brand_badge: 'JCB Services',
    nav_home: 'Home',
    nav_about: 'About',
    nav_services: 'Services',
    nav_why: 'Why Us',
    nav_gallery: 'Gallery',
    nav_contact: 'Contact',

    hero_h1: 'Trusted JCB & Construction Services in Betul',
    hero_sub:
      'We provide professional excavation, land leveling, well digging, stop dam construction, pond development, and building material supply services across Madhya Pradesh.',
    cta_call: 'Call Now',
    cta_whatsapp: 'WhatsApp Inquiry',
    cta_quote: 'Get Free Quote',

    about_title: 'About Us',
    about_p:
      'We are a trusted team providing reliable JCB and construction solutions in Betul and nearby areas. Skilled operators, modern equipment, and a professional approach help us deliver quality work every time.',
    about_cards: [
      { title: 'Experience', desc: 'Strong local experience across projects.' },
      { title: 'Professional Team', desc: 'Skilled operators and dedicated staff.' },
      { title: 'Quality Focus', desc: 'Clean work, safe execution, reliable results.' },
    ],

    services_title: 'Services',
    services_desc: 'Explore our complete range of JCB, construction, and material supply services.',
    s_jcb: { title: 'JCB Services', desc: 'Excavation and equipment services for all site needs.' },
    s_kuwa: { title: 'Kuwa Khudai (Well Digging)', desc: 'Well digging work with experienced operators.' },
    s_well50: { title: '50 Feet Well Digging', desc: 'Well digging up to 50 feet (site dependent).' },
    s_level: { title: 'Land Leveling', desc: 'Accurate land leveling for farms and plots.' },
    s_excavation: { title: 'Excavation Work', desc: 'Trenching, foundation excavation, and site work.' },
    s_stopDam: { title: 'Stop Dam Construction', desc: 'Stop dam work for water conservation.' },
    s_earthenDam: { title: 'Earthen Dam Construction', desc: 'Earthen dam construction and shaping.' },
    s_doha: { title: 'Doha Model Work', desc: 'Doha model work for water and land management.' },
    s_pond: { title: 'Talab (Pond) Construction', desc: 'Pond development and earthwork solutions.' },
    s_construction: { title: 'Construction Work', desc: 'General construction work for your projects.' },
    s_material: { title: 'Building Material Supply', desc: 'Reliable supply of quality building materials.' },
    s_sand: { title: 'Reta (Sand) Supply', desc: 'Sand supply for construction and plastering.' },
    s_gravel: { title: 'Gitti (Gravel) Supply', desc: 'Gravel supply in required sizes.' },
    s_murrom: { title: 'Murrom Supply', desc: 'Murrom supply for filling and leveling work.' },
    s_bricks: { title: 'Bricks Supply', desc: 'Bricks supply for residential and commercial works.' },
    s_allMaterial: { title: 'All Types of Building Material Supply', desc: 'End-to-end supply for all material needs.' },

    why_title: 'Why Choose Us',
    why_cards: [
      { title: 'Experienced Team', desc: 'Skilled operators with on-ground experience.' },
      { title: 'Reliable Service', desc: 'Clear communication and dependable support.' },
      { title: 'Affordable Pricing', desc: 'Fair pricing with value-focused work.' },
      { title: 'Quality Work', desc: 'Professional finish and strong workmanship.' },
      { title: 'On-Time Completion', desc: 'We respect timelines and deliver on schedule.' },
      { title: 'Modern Equipment', desc: 'Well-maintained equipment for efficient work.' },
    ],

    gallery_title: 'Gallery',
    gallery_desc: 'A glimpse of our projects and equipment.',
    filter_all: 'All',
    filter_jcb: 'JCB Machines',
    filter_excavation: 'Excavation',
    filter_level: 'Land Leveling',
    filter_pond: 'Pond Work',
    filter_material: 'Material Supply',
    g_jcb_1: 'JCB machine on site',
    g_jcb_2: 'JCB equipment work',
    g_exc_1: 'Excavation work',
    g_exc_2: 'Earthwork excavation',
    g_level_1: 'Land leveling project',
    g_pond_1: 'Pond development work',
    g_material_1: 'Building material supply',
    g_material_2: 'Construction material delivery',

    contact_title: 'Contact',
    contact_info: 'Contact Information',
    form_title: 'Send an Inquiry',
    name: 'Name',
    mobile: 'Mobile Number',
    email: 'Email',
    service: 'Service Required',
    message: 'Message',
    submit: 'Submit Inquiry',
    sending: 'Sending…',
    success: 'Thank you! Your inquiry has been sent.',
    failure:
      'Unable to send inquiry right now. Please try again, or contact us directly at ' + EMAIL + ' or call ' + PHONE + '.',
    offline: 'Unable to send inquiry. Please check your connection and try again.',
    map_title: 'Find Us',
    address_label: 'Address',
    phone_label: 'Phone',
    email_label: 'Email',

    footer_about:
      'Trusted JCB and construction services in Betul and nearby areas. Call us for reliable excavation, water structure work, and building material supply.',
    quick_links: 'Quick Links',
    copyright: '© 2026 Kose Construction. All Rights Reserved.',

    seo_title: 'Kose Construction - Trusted Construction & Excavation in Betul, Madhya Pradesh',
    seo_desc:
      'Professional JCB services, excavation, land leveling, well digging, stop dam construction, pond development, and building material supply in Betul, Madhya Pradesh. Contact Kose Construction for reliable construction solutions.',
    seo_keywords:
      'JCB service Betul, construction work Betul, land leveling Madhya Pradesh, building material supply Betul, excavation services, well digging, stop dam construction, pond construction, Kose Construction',
    address_value: ADDRESS,
  },
  hi: {
    brand: 'कोसे कंस्ट्रक्शन',
    brand_badge: 'जेसीबी सर्विसेज',
    nav_home: 'होम',
    nav_about: 'हमारे बारे में',
    nav_services: 'सेवाएं',
    nav_why: 'क्यों चुनें',
    nav_gallery: 'गैलरी',
    nav_contact: 'संपर्क',

    hero_h1: 'बेतुल में भरोसेमंद JCB व निर्माण सेवाएं',
    hero_sub:
      'हम मध्य प्रदेश में उत्खनन, भूमि समतलीकरण, कुआँ खुदाई, स्टॉप डैम निर्माण, तालाब विकास और बिल्डिंग मटेरियल सप्लाई की प्रोफेशनल सेवाएं प्रदान करते हैं।',
    cta_call: 'अभी कॉल करें',
    cta_whatsapp: 'व्हाट्सएप पूछताछ',
    cta_quote: 'फ्री कोटेशन',

    about_title: 'हमारे बारे में',
    about_p:
      'हम बेतुल व आसपास के क्षेत्रों में भरोसेमंद JCB और निर्माण समाधान प्रदान करने वाली अनुभवी टीम हैं। कुशल ऑपरेटर, आधुनिक उपकरण और प्रोफेशनल कार्यशैली के साथ हम गुणवत्ता का काम करते हैं।',
    about_cards: [
      { title: 'अनुभव', desc: 'स्थानीय प्रोजेक्ट्स में मजबूत अनुभव।' },
      { title: 'प्रोफेशनल टीम', desc: 'कुशल ऑपरेटर और समर्पित स्टाफ।' },
      { title: 'क्वालिटी', desc: 'साफ काम, सुरक्षित कार्य और विश्वसनीय परिणाम।' },
    ],

    services_title: 'सेवाएं',
    services_desc: 'हमारी JCB, निर्माण और सामग्री सप्लाई सेवाओं की पूरी रेंज देखें।',
    s_jcb: { title: 'JCB सेवाएं', desc: 'साइट के सभी कामों के लिए JCB सेवा।' },
    s_kuwa: { title: 'कुआँ खुदाई', desc: 'अनुभवी ऑपरेटर के साथ कुआँ खुदाई कार्य।' },
    s_well50: { title: '50 फीट कुआँ खुदाई', desc: '50 फीट तक कुआँ खुदाई (साइट पर निर्भर)।' },
    s_level: { title: 'भूमि समतलीकरण', desc: 'खेत व प्लॉट के लिए सटीक लेवलिंग।' },
    s_excavation: { title: 'उत्खनन कार्य', desc: 'खुदाई, फाउंडेशन और साइट वर्क।' },
    s_stopDam: { title: 'स्टॉप डैम निर्माण', desc: 'जल संरक्षण हेतु स्टॉप डैम कार्य।' },
    s_earthenDam: { title: 'मिट्टी डैम निर्माण', desc: 'मिट्टी डैम निर्माण व शेपिंग।' },
    s_doha: { title: 'डोहा मॉडल कार्य', desc: 'जल व भूमि प्रबंधन हेतु डोहा मॉडल कार्य।' },
    s_pond: { title: 'तालाब निर्माण', desc: 'तालाब विकास और अर्थवर्क समाधान।' },
    s_construction: { title: 'निर्माण कार्य', desc: 'जनरल कंस्ट्रक्शन कार्य।' },
    s_material: { title: 'बिल्डिंग मटेरियल सप्लाई', desc: 'गुणवत्ता सामग्री की भरोसेमंद सप्लाई।' },
    s_sand: { title: 'रेता (सैंड) सप्लाई', desc: 'निर्माण/प्लास्टर के लिए रेत सप्लाई।' },
    s_gravel: { title: 'गिट्टी (ग्रेवल) सप्लाई', desc: 'जरूरी साइज में गिट्टी सप्लाई।' },
    s_murrom: { title: 'मुर्रम सप्लाई', desc: 'भराव व लेवलिंग कार्य हेतु मुर्रम सप्लाई।' },
    s_bricks: { title: 'ईंट सप्लाई', desc: 'रेसिडेंशियल व कमर्शियल के लिए ईंट सप्लाई।' },
    s_allMaterial: { title: 'सभी प्रकार की सामग्री सप्लाई', desc: 'सभी जरूरतों के लिए एंड-टू-एंड सप्लाई।' },

    why_title: 'हमें क्यों चुनें',
    why_cards: [
      { title: 'अनुभवी टीम', desc: 'कुशल ऑपरेटर और ऑन-ग्राउंड अनुभव।' },
      { title: 'भरोसेमंद सेवा', desc: 'स्पष्ट कम्युनिकेशन और सपोर्ट।' },
      { title: 'उचित कीमत', desc: 'फेयर प्राइसिंग और वैल्यू-फोकस्ड काम।' },
      { title: 'क्वालिटी वर्क', desc: 'प्रोफेशनल फिनिश और मजबूत काम।' },
      { title: 'समय पर', desc: 'टाइमलाइन का सम्मान और ऑन-टाइम डिलीवरी।' },
      { title: 'आधुनिक उपकरण', desc: 'अच्छी तरह मेंटेन किए हुए उपकरण।' },
    ],

    gallery_title: 'गैलरी',
    gallery_desc: 'हमारे प्रोजेक्ट्स और उपकरणों की झलक।',
    filter_all: 'सभी',
    filter_jcb: 'JCB मशीनें',
    filter_excavation: 'उत्खनन',
    filter_level: 'लेवलिंग',
    filter_pond: 'तालाब कार्य',
    filter_material: 'सामग्री सप्लाई',
    g_jcb_1: 'साइट पर JCB मशीन',
    g_jcb_2: 'JCB उपकरण कार्य',
    g_exc_1: 'उत्खनन कार्य',
    g_exc_2: 'अर्थवर्क खुदाई',
    g_level_1: 'भूमि समतलीकरण प्रोजेक्ट',
    g_pond_1: 'तालाब विकास कार्य',
    g_material_1: 'बिल्डिंग मटेरियल सप्लाई',
    g_material_2: 'कंस्ट्रक्शन सामग्री डिलीवरी',

    contact_title: 'संपर्क',
    contact_info: 'संपर्क जानकारी',
    form_title: 'पूछताछ भेजें',
    name: 'नाम',
    mobile: 'मोबाइल नंबर',
    email: 'ईमेल',
    service: 'सेवा',
    message: 'मैसेज',
    submit: 'सबमिट',
    sending: 'भेजा जा रहा है…',
    success: 'धन्यवाद! आपकी पूछताछ भेज दी गई है।',
    failure:
      'अभी पूछताछ भेजना संभव नहीं है। कृपया दोबारा प्रयास करें, या सीधे ' + EMAIL + ' पर संपर्क करें या ' + PHONE + ' पर कॉल करें।',
    offline: 'इंटरनेट कनेक्शन चेक करें और फिर प्रयास करें।',
    map_title: 'लोकेशन',
    address_label: 'पता',
    phone_label: 'फोन',
    email_label: 'ईमेल',

    footer_about:
      'बेतुल और आसपास भरोसेमंद JCB व निर्माण सेवाएं। उत्खनन, जल संरचना कार्य और बिल्डिंग मटेरियल के लिए कॉल करें।',
    quick_links: 'क्विक लिंक',
    copyright: '© 2026 Kose Construction. All Rights Reserved.',

    seo_title: 'Kose Construction - Trusted Construction & Excavation in Betul, Madhya Pradesh',
    seo_desc:
      'Professional JCB services, excavation, land leveling, well digging, stop dam construction, pond development, and building material supply in Betul, Madhya Pradesh. Contact Kose Construction for reliable construction solutions.',
    seo_keywords:
      'JCB service Betul, construction work Betul, land leveling Madhya Pradesh, building material supply Betul, excavation services, well digging, stop dam construction, pond construction, Kose Construction',
    address_value: ADDRESS,
  },
  mr: {
    brand: 'कोसे कन्स्ट्रक्शन',
    brand_badge: 'जेसीबी सर्व्हिसेस',
    nav_home: 'होम',
    nav_about: 'आमच्याबद्दल',
    nav_services: 'सेवा',
    nav_why: 'का निवडावे',
    nav_gallery: 'गॅलरी',
    nav_contact: 'संपर्क',

    hero_h1: 'बेतूलमध्ये विश्वासार्ह JCB व बांधकाम सेवा',
    hero_sub:
      'आम्ही मध्य प्रदेशमध्ये उत्खनन, जमीन समतलीकरण, विहीर खोदाई, स्टॉप डॅम बांधकाम, तलाव विकास आणि बिल्डिंग मटेरियल सप्लाय सेवा देतो.',
    cta_call: 'कॉल करा',
    cta_whatsapp: 'व्हॉट्सअॅप चौकशी',
    cta_quote: 'मोफत कोट',

    about_title: 'आमच्याबद्दल',
    about_p:
      'आम्ही बेतूल आणि आसपासच्या भागात विश्वासार्ह JCB आणि बांधकाम उपाय देणारी अनुभवी टीम आहोत. कुशल ऑपरेटर, आधुनिक उपकरणे आणि प्रोफेशनल कामामुळे दर्जेदार परिणाम मिळतात.',
    about_cards: [
      { title: 'अनुभव', desc: 'स्थानिक प्रोजेक्ट्समध्ये मजबूत अनुभव.' },
      { title: 'प्रोफेशनल टीम', desc: 'कुशल ऑपरेटर आणि समर्पित स्टाफ.' },
      { title: 'दर्जा', desc: 'सुरक्षित अंमलबजावणी आणि विश्वासार्ह काम.' },
    ],

    services_title: 'सेवा',
    services_desc: 'आमच्या JCB, बांधकाम आणि मटेरियल सप्लाय सेवांची संपूर्ण यादी.',
    s_jcb: { title: 'JCB सेवा', desc: 'साइटवरील सर्व कामांसाठी JCB सेवा.' },
    s_kuwa: { title: 'विहीर खोदाई', desc: 'अनुभवी ऑपरेटरसह विहीर खोदाई काम.' },
    s_well50: { title: '50 फूट विहीर खोदाई', desc: '50 फूटपर्यंत विहीर खोदाई (साइटवर अवलंबून).' },
    s_level: { title: 'जमीन समतलीकरण', desc: 'शेती/प्लॉटसाठी अचूक लेव्हलिंग.' },
    s_excavation: { title: 'उत्खनन काम', desc: 'ट्रेंचिंग, फाउंडेशन आणि साइट काम.' },
    s_stopDam: { title: 'स्टॉप डॅम बांधकाम', desc: 'जलसंधारणासाठी स्टॉप डॅम काम.' },
    s_earthenDam: { title: 'माती डॅम बांधकाम', desc: 'माती डॅम बांधकाम व शेपिंग.' },
    s_doha: { title: 'डोहा मॉडेल काम', desc: 'पाणी/जमीन व्यवस्थापनासाठी डोहा मॉडेल.' },
    s_pond: { title: 'तलाव (पॉंड) बांधकाम', desc: 'तलाव विकास आणि अर्थवर्क.' },
    s_construction: { title: 'बांधकाम काम', desc: 'सामान्य बांधकाम काम.' },
    s_material: { title: 'बिल्डिंग मटेरियल सप्लाय', desc: 'दर्जेदार मटेरियलची विश्वसनीय सप्लाय.' },
    s_sand: { title: 'रेती (सँड) सप्लाय', desc: 'बांधकाम/प्लास्टरसाठी रेती सप्लाय.' },
    s_gravel: { title: 'गिट्टी (ग्रॅव्हल) सप्लाय', desc: 'गरजेनुसार गिट्टी सप्लाय.' },
    s_murrom: { title: 'मुरूम सप्लाय', desc: 'भराव/लेव्हलिंगसाठी मुरूम सप्लाय.' },
    s_bricks: { title: 'वीट सप्लाय', desc: 'घर/कमर्शियलसाठी वीट सप्लाय.' },
    s_allMaterial: { title: 'सर्व प्रकारचे मटेरियल सप्लाय', desc: 'सर्व गरजांसाठी एंड-टू-एंड सप्लाय.' },

    why_title: 'आम्हालाच का निवडावे',
    why_cards: [
      { title: 'अनुभवी टीम', desc: 'कुशल ऑपरेटर आणि अनुभव.' },
      { title: 'विश्वासार्ह सेवा', desc: 'योग्य संवाद आणि सपोर्ट.' },
      { title: 'परवडणारी किंमत', desc: 'फेअर प्रायसिंग आणि मूल्यपूर्ण काम.' },
      { title: 'दर्जेदार काम', desc: 'प्रोफेशनल फिनिश आणि मजबूत काम.' },
      { title: 'वेळेत पूर्ण', desc: 'टाइमलाइनचा आदर आणि वेळेत डिलिव्हरी.' },
      { title: 'आधुनिक उपकरणे', desc: 'सुसज्ज व मेंटेन केलेली उपकरणे.' },
    ],

    gallery_title: 'गॅलरी',
    gallery_desc: 'आमच्या प्रोजेक्ट्स आणि उपकरणांची झलक.',
    filter_all: 'सर्व',
    filter_jcb: 'JCB मशीन',
    filter_excavation: 'उत्खनन',
    filter_level: 'लेव्हलिंग',
    filter_pond: 'तलाव काम',
    filter_material: 'मटेरियल सप्लाय',
    g_jcb_1: 'साइटवर JCB मशीन',
    g_jcb_2: 'JCB काम',
    g_exc_1: 'उत्खनन काम',
    g_exc_2: 'अर्थवर्क उत्खनन',
    g_level_1: 'जमीन समतलीकरण प्रोजेक्ट',
    g_pond_1: 'तलाव विकास काम',
    g_material_1: 'बिल्डिंग मटेरियल सप्लाय',
    g_material_2: 'कंस्ट्रक्शन मटेरियल डिलिव्हरी',

    contact_title: 'संपर्क',
    contact_info: 'संपर्क माहिती',
    form_title: 'चौकशी पाठवा',
    name: 'नाव',
    mobile: 'मोबाइल नंबर',
    email: 'ईमेल',
    service: 'सेवा',
    message: 'मेसेज',
    submit: 'सबमिट',
    sending: 'पाठवत आहोत…',
    success: 'धन्यवाद! तुमची चौकशी पाठवली आहे.',
    failure:
      'सध्या चौकशी पाठवता येत नाही. कृपया पुन्हा प्रयत्न करा किंवा ' + EMAIL + ' वर संपर्क करा किंवा ' + PHONE + ' ला कॉल करा.',
    offline: 'इंटरनेट कनेक्शन तपासा आणि पुन्हा प्रयत्न करा.',
    map_title: 'लोकेशन',
    address_label: 'पत्ता',
    phone_label: 'फोन',
    email_label: 'ईमेल',

    footer_about:
      'बेतूल आणि आसपास विश्वासार्ह JCB व बांधकाम सेवा. उत्खनन, जलसंधारण काम आणि मटेरियल सप्लायसाठी कॉल करा.',
    quick_links: 'क्विक लिंक्स',
    copyright: '© 2026 Kose Construction & JCB Services. All Rights Reserved.',

    seo_title: 'Kose Construction & JCB Services - Trusted Construction & Excavation in Betul, Madhya Pradesh',
    seo_desc:
      'Professional JCB services, excavation, land leveling, well digging, stop dam construction, pond development, and building material supply in Betul, Madhya Pradesh. Contact Kose Construction for reliable construction solutions.',
    seo_keywords:
      'JCB service Betul, construction work Betul, land leveling Madhya Pradesh, building material supply Betul, excavation services, well digging, stop dam construction, pond construction, Kose Construction',
    address_value: ADDRESS,
  },
}

export function getDict(lang) {
  if (lang && t[lang]) return t[lang]
  return t.en
}
