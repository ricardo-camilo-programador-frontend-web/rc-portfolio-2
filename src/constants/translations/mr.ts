import type { TranslationContent } from '../translation-types'

const translation: TranslationContent = {
  seo: {
    title: 'रिकार्डो कामिलो | फ्रंटएंड इंजिनिअर · Vue 3 & TypeScript',
    desc: 'Vue.js, React आणि TypeScript मध्ये ५+ वर्षांचा अनुभव असलेला फ्रंटएंड डेव्हलपर. जुन्या सिस्टिम्सचे आधुनिकीकरण आणि AI, चाचण्या व कोड रिव्ह्यूसह जलद डिलिव्हरी. रिमोट नोकरी आणि फ्रीलान्ससाठी उपलब्ध.',
  },
  errorBoundary: { title: 'काहीतरी चूक झाली.', retry: 'पुन्हा प्रयत्न करा' },
  nav: {
    work: 'पोर्टफोलिओ',
    about: 'बद्दल',
    services: 'सेवा',
    career: 'कारकीर्द',
    contact: 'संपर्क',
    menu: 'मेनू',
  },
  a11y: {
    skipToContent: 'मुख्य सामग्रीवर जा',
    selectLanguage: 'भाषा निवडा',
    languageSelection: 'भाषा निवड',
  },
  hero: {
    title: 'फ्रंटएंड इंजिनिअर',
    subtitle: 'Vue.js & TypeScript',
    desc: '५+ वर्षांपासून Vue.js, React आणि TypeScript वापरून इंटरफेस बनवत आहे. आता माझे स्वतःचे प्रॉडक्ट DIA बनवत फुल स्टॅककडे वाटचाल करत आहे.',
    cta: 'संवाद साधा',
    badge: 'रिमोट नोकरी आणि फ्रीलान्ससाठी उपलब्ध',
  },
  about: {
    quote: 'चांगले काम तपासले, पडताळले आणि पूर्ण केले जाते.',
    bio: 'मी रिकार्डो कामिलो, Vue.js, React आणि TypeScript मध्ये ५+ वर्षांचा अनुभव असलेला फ्रंटएंड डेव्हलपर. मी जुन्या (legacy) सिस्टिम्सचे आधुनिकीकरण करतो आणि DIA द्वारे फुल स्टॅककडे विस्तार करत आहे; हे Ruby on Rails आणि PostgreSQL वर मी बनवलेले आणि प्रोडक्शनमध्ये चालवत असलेले प्रॉडक्ट आहे.',
    details:
      'जलद डिलिव्हरीसाठी मी AI एजंट वापरतो, आणि प्रोडक्शनमध्ये जाणाऱ्या प्रत्येक ओळीचे पुनरावलोकन, चाचणी आणि जबाबदारी स्वतः घेतो.',
    stats: { exp: '५+ वर्षे', projects: '20+', eng: 'इंग्रजी C1' },
    statsLabels: { exp: 'अनुभव', projects: 'प्रकल्प', eng: 'प्रावीण्य' },
    portraitAlt: 'रिकार्डो कामिलोचे पोर्ट्रेट',
  },
  services: {
    s1: {
      title: 'Vue.js आणि React विकास',
      desc: 'Vue 3, Next.js आणि Nuxt सह मजबूत अॅप्लिकेशन्स. स्वच्छ कोड, चाचणी केलेले आणि स्केलसाठी तयार.',
    },
    s2: {
      title: 'लेगसी सिस्टम आधुनिकीकरण',
      desc: 'Vue 3 आणि TypeScript सारख्या आधुनिक स्टॅकमध्ये लेगसी सिस्टम मायग्रेट करण्याचे विशेषज्ञ.',
    },
    s3: {
      title: 'कार्यक्षमता आणि SEO',
      desc: 'वेगवान, सुलभ आणि सर्च इंजिनमध्ये सहज सापडणारी पाने.',
    },
  },
  skills: { title: 'तंत्रज्ञान', subtitle: 'आणि साधने' },
  work: {
    title: 'निवडक',
    subtitle: 'कामे',
    viewAll: 'पूर्ण GitHub पहा',
    viewProject: 'प्रोजेक्ट पहा',
    viewFullSize: 'पूर्ण आकार पहा',
    projectCategory: 'प्रकल्प श्रेणी',
    featured: 'मुख्य प्रकल्प',
    projects: {
      dia: 'माझा मुख्य प्रकल्प: स्वप्नांची डायरी आणि समुदाय, जो मुळातच खाजगी असतो. तो स्वप्नांमधील संबंध दाखवतो आणि AI द्वारे चिंतन देतो. Ruby on Rails आणि PostgreSQL वापरून बनवला, स्वयंचलित चाचण्या आणि CI सह.',
      'itu-pneus': 'टायर दुकानाची वेबसाइट, सेवा, ऑफर आणि संपर्कासह.',
      'edificio-canada': 'ब्राझीलमधील बेलो होरिझोंटे येथील निवासी इमारतीचे लँडिंग पेज.',
      'pomodoro-claw': 'पोमोडोरो टायमर, ज्यात प्रत्येक पूर्ण सत्रासाठी एक संग्रहणीय वस्तू मिळते.',
      'tree-ascension': 'Canvas वर बनवलेला idle टॉवर डिफेन्स गेम, ब्राउझरमध्ये खेळता येतो.',
      savana: 'दोन भाषांतील पेट शॉपचा सराव प्रकल्प, कार्ट आणि ग्लोबल स्टेटसह.',
      'breath-natural': 'रोपांच्या दुकानाचा सराव प्रकल्प, कार्ट, भाषांतरे आणि API डेटासह.',
      'food-hut': 'फूड डिलिव्हरी लँडिंग पेज, Figma डिझाइनवर आधारित सराव प्रकल्प.',
      ambrosia:
        'सफरचंदाच्या एका जातीवरील परस्परसंवादी लेख, Rust मध्ये लिहिलेला आणि WebAssembly मध्ये कंपाइल केलेला.',
    },
  },
  career: {
    title: 'व्यावसायिक',
    subtitle: 'इतिहास',
    present: 'वर्तमान',
    timeline: [
      {
        id: 1,
        period: 'नोव्हेंबर 2025 — सध्या',
        company: 'Consir Informática',
        role: 'फ्रंटएंड इंजिनियर',
        desc: 'जुन्या अंतर्गत प्रणालीचे Pinia आणि PWA सह Vue 3 आणि TypeScript वर स्थलांतर. मी रोज AI एजंट वापरतो, चाचण्या आणि CI च्या आधाराने.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'PWA'],
      },
      {
        id: 2,
        period: 'जुलै 2025 — नोव्हेंबर 2025',
        company: 'Consir Informática',
        role: 'मिड फ्रंटएंड इंजिनियर',
        desc: 'Vue.js आणि TypeScript सह व्यावसायिक प्रणालींचा विकास आणि देखभाल.',
        tags: ['Vue.js', 'TypeScript', 'Enterprise'],
      },
      {
        id: 3,
        period: 'जानेवारी 2025 — जुलै 2025',
        company: 'Freelance',
        role: 'फ्रंटएंड सल्लागार',
        desc: 'Itu Pneus आणि RvOne सारख्या ग्राहकांसाठी वेबसाइट आणि टूल्स, परफॉर्मन्स आणि SEO कडे लक्ष देऊन.',
        tags: ['Next.js 15', 'SEO', 'Consultancy'],
      },
      {
        id: 4,
        period: 'ऑक्टोबर 2021 — डिसेंबर 2024',
        company: 'Labi9 Tecnologia',
        role: 'फ्रंटएंड डेव्हलपर',
        desc: 'फिनटेक इकोसिस्टममध्ये 3+ वर्षे. React, Qwik आणि Nuxt सह जटिल इंटरफेस विकास.',
        tags: ['React', 'Nuxt', 'Fintech'],
      },
      {
        id: 5,
        period: '2019',
        company: 'SIALOG Software',
        role: 'टेक इंटर्न',
        desc: 'लॉजिस्टिक्ससाठी Ruby on Rails आणि JasperReports च्या पायाभूती.',
        tags: ['Ruby on Rails', 'Git'],
      },
    ],
  },
  certs: {
    title: 'मान्यता',
    subtitle: 'आणि प्रमाणपत्रे',
    proficiency: 'इंग्रजी प्राविण्य',
    certificate: 'EF SET प्रमाणपत्र',
    level: 'C1 प्रगत',
  },
  cta: {
    title: 'आपले',
    subtitle: 'डिजिटल उत्पादन अपग्रेड करा',
    desc: 'नोकरी किंवा प्रकल्प आहे का? तुम्हाला काय हवे ते सांगा, मी कशी मदत करू शकतो ते कळवेन.',
    button: 'मला ईमेल करा',
    whatsapp: 'WhatsApp',
    whatsappMessage:
      'नमस्कार Ricardo! तुमचा पोर्टफोलिओ पाहिला, एखाद्या नोकरी किंवा प्रोजेक्टबद्दल बोलायचे आहे.',
  },
  footer: {
    rights: 'सर्व हक्क राखीव.',
    links: 'फूटर दुवे',
    github: 'GitHub प्रोफाइल पहा',
    scrollTop: 'पानाच्या शीर्षस्थानी जा',
  },
}

export default translation
