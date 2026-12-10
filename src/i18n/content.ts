export type Lang = "en" | "ar";

export type TermKind = "cmd" | "out" | "ok";
export type TermLine = { text: string; kind: TermKind };
export type TermBlock = { cmd: string; out: TermLine[] };

const en = {
  meta: {
    title: "Mohamed Adel Zaki — Front-End Developer",
    description:
      "Front-End Developer specializing in React. I build modern, responsive and user-friendly web experiences.",
  },
  skip: "Skip to content",
  nav: {
    brand: "Mohamed Adel Zaki",
    work: "Work",
    about: "About",
    contact: "Contact",
    talk: "Let's talk",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    primary: "Primary",
    mobile: "Mobile",
    availability: "Available for select projects",
  },
  hero: {
    availability: "Available for select projects",
    roles: ["Front-End Developer", "React Developer"],
    titleLines: ["I build digital", "experiences with"],
    titleLine3Prefix: "depth & ",
    titleAccent: "motion.",
    sub: "I'm Mohamed Adel Zaki, a Front-End Developer specializing in React. I build modern, responsive, and user-friendly web experiences that help businesses and individuals establish a strong digital presence.",
    ctaWork: "View selected work",
    ctaTalk: "Let's talk",
    meta: [
      { key: "Focus", value: "Front-end & React" },
      { key: "Mode", value: "Remote · Worldwide" },
    ],
    scroll: "Scroll to explore",
  },
  terminal: {
    title: "mohamed-adel-zaki@portfolio: ~",
    aria: "Terminal showing Mohamed Adel Zaki's profile: Front-End Developer and React Developer, available for select projects.",
    script: [
      {
        cmd: "whoami",
        out: [
          { text: "mohamed adel zaki", kind: "ok" },
          { text: "front-end developer · react developer", kind: "out" },
        ],
      },
      {
        cmd: "cat stack.json",
        out: [
          { text: '{ "markup": ["html5", "css3"],', kind: "out" },
          { text: '  "code": ["javascript", "react"],', kind: "out" },
          { text: '  "ui": ["bootstrap"],', kind: "out" },
          { text: '  "tools": ["vite", "git/github"] }', kind: "out" },
        ],
      },
      {
        cmd: "status --now",
        out: [{ text: "● available for select projects", kind: "ok" }],
      },
    ] as TermBlock[],
  },
  marquee: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "React", "Vite", "Git/GitHub"],
  sections: {
    work: {
      index: "01",
      label: "Selected work",
      titleLead: "Projects with ",
      titleAccent: "purpose.",
      description:
        "A selection of front-end interfaces and experiments built with React, JavaScript and modern CSS.",
    },
    about: { index: "02", label: "About" },
    contact: { index: "03", label: "Contact" },
  },
  filters: { all: "All", web: "Web Apps", creative: "Creative", open: "Experiments" },
  categories: { web: "Web App", creative: "Creative", open: "Experiment" },
  projectActions: { live: "Live demo", github: "GitHub", more: "More on GitHub" },
  projects: {
    "koshary-house": {
      name: "KOSHARY HOUSE",
      tagline: "Egyptian restaurant experience",
      description:
        "A responsive Egyptian restaurant website with a searchable menu, persistent cart and validated checkout flow.",
    },
    sakany: {
      name: "SAKANY",
      tagline: "Student accommodation platform",
      description:
        "A bilingual housing platform for Egyptian students with property search and filters, Firebase authentication, favorites and inquiries.",
    },
    "madcore-fitness": {
      name: "Madcore Fitness",
      tagline: "Premium fitness club site",
      description:
        "A bold, responsive fitness club site with program filtering, trainer profiles, membership plans, testimonials and contact sections.",
    },
    "luxury-motors": {
      name: "Luxury Motors",
      tagline: "Luxury automotive showcase",
      description:
        "A luxury car experience for exploring a premium vehicle collection, with a refined, responsive interface.",
    },
    novella: {
      name: "NOVELLA",
      tagline: "Bilingual online bookstore",
      description:
        "A bilingual online bookstore powered by the Open Library API, with search, category filtering, pagination and saved favorites.",
    },
  },
  about: {
    titleLine1: "Front-end developer,",
    titleLine2Prefix: "",
    titleAccent: "React",
    titleLine2Suffix: " specialist.",
    lead: "I build responsive interfaces with React and modern CSS.",
    paragraphs: [
      "I'm a Front-End Developer and React Developer. I work with HTML5, CSS3, JavaScript, Bootstrap and Vite to build modern, responsive web experiences, and I use Git/GitHub to keep my work organized and collaborative.",
      "I care about clean structure, readable code and the small interaction details that make an interface feel effortless. When I'm not coding, I'm usually learning something new or refining an existing project.",
    ],
    profile: {
      name: "Mohamed Adel Zaki",
      role: "Front-End Developer",
      codeAria: "A small code snippet describing Mohamed Adel Zaki",
      rows: [
        { key: "Focus", value: "Front-end development" },
        { key: "Stack", value: "React · JavaScript · CSS" },
        { key: "Mode", value: "Remote · Worldwide" },
        { key: "Status", value: "Open to work" },
      ],
    },
    skillGroups: [
      { title: "Frontend", items: ["HTML5", "CSS3", "JavaScript"] },
      { title: "React & UI", items: ["React", "Bootstrap"] },
      { title: "Tooling", items: ["Vite", "Git/GitHub"] },
    ],
    principles: [
      {
        n: "01",
        title: "Performance is a feature",
        text: "Fast pages are a design decision. I aim for lightweight, efficient interfaces.",
      },
      {
        n: "02",
        title: "Responsive by default",
        text: "From small phones to wide screens, the layout should adapt without losing clarity.",
      },
      {
        n: "03",
        title: "Details compound",
        text: "The small decisions are what make an interface feel considered and easy to use.",
      },
    ],
    focus: [
      { value: "Markup", label: "HTML5 & CSS3" },
      { value: "React", label: "Component-driven UI" },
      { value: "Responsive", label: "Mobile-first layouts" },
      { value: "Git", label: "Version control" },
    ],
  },
  contact: {
    titleLine1: "Have an idea?",
    titleLine2Prefix: "Let's make it ",
    titleAccent: "real.",
    sub: "I'm open to front-end and React opportunities. Tell me what you're building and where you want it to go.",
    availability: "Available for select projects",
    watermark: "LET'S TALK",
  },
  footer: {
    copyright: "© 2026 Mohamed Adel Zaki",
    note: "Designed & built with intent",
    top: "Back to top",
  },
  langToggle: {
    label: "Switch language",
    en: "EN",
    ar: "AR",
    toArabic: "Switch to Arabic",
    toEnglish: "Switch to English",
  },
};

export type Copy = typeof en;

const ar: Copy = {
  meta: {
    title: "محمد عادل زكي — مطوّر واجهات أمامية",
    description:
      "مطوّر واجهات أمامية متخصص في React. أبني تجارب ويب حديثة ومتجاوبة وسهلة الاستخدام.",
  },
  skip: "انتقل إلى المحتوى",
  nav: {
    brand: "محمد عادل زكي",
    work: "العمل",
    about: "نبذة",
    contact: "التواصل",
    talk: "لنتحدث",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    primary: "التنقل الرئيسي",
    mobile: "قائمة الجوال",
    availability: "متاح لمشاريع مختارة",
  },
  hero: {
    availability: "متاح لمشاريع مختارة",
    roles: ["مطوّر واجهات أمامية", "مطوّر React"],
    titleLines: ["أبني تجارب", "رقمية بعمق"],
    titleLine3Prefix: "و",
    titleAccent: "حركة.",
    sub: "أنا محمد عادل زكي، مطوّر واجهات أمامية متخصص في React. أبني تجارب ويب حديثة ومتجاوبة وسهلة الاستخدام تساعد الشركات والأفراد على بناء حضور رقمي قوي.",
    ctaWork: "شاهد أعمالي",
    ctaTalk: "لنتحدث",
    meta: [
      { key: "التركيز", value: "الواجهات الأمامية وReact" },
      { key: "نمط العمل", value: "عن بُعد · من أي مكان" },
    ],
    scroll: "مرّر للاستكشاف",
  },
  terminal: {
    title: "mohamed-adel-zaki@portfolio: ~",
    aria: "نافذة طرفية تعرض ملف محمد عادل زكي: مطوّر واجهات أمامية ومطوّر React، متاح لمشاريع مختارة.",
    script: [
      {
        cmd: "whoami",
        out: [
          { text: "محمد عادل زكي", kind: "ok" },
          { text: "مطوّر واجهات أمامية · مطوّر React", kind: "out" },
        ],
      },
      {
        cmd: "cat stack.json",
        out: [
          { text: '{ "markup": ["html5", "css3"],', kind: "out" },
          { text: '  "code": ["javascript", "react"],', kind: "out" },
          { text: '  "ui": ["bootstrap"],', kind: "out" },
          { text: '  "tools": ["vite", "git/github"] }', kind: "out" },
        ],
      },
      {
        cmd: "status --now",
        out: [{ text: "● متاح لمشاريع مختارة", kind: "ok" }],
      },
    ],
  },
  marquee: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "React", "Vite", "Git/GitHub"],
  sections: {
    work: {
      index: "01",
      label: "أعمال مختارة",
      titleLead: "مشاريع ",
      titleAccent: "بهدف.",
      description:
        "مجموعة من واجهات الويب والتجارب الرقمية المبنية باستخدام React وJavaScript وCSS الحديثة.",
    },
    about: { index: "02", label: "نبذة" },
    contact: { index: "03", label: "التواصل" },
  },
  filters: { all: "الكل", web: "تطبيقات ويب", creative: "إبداعي", open: "تجارب" },
  categories: { web: "تطبيق ويب", creative: "إبداعي", open: "تجربة" },
  projectActions: { live: "عرض مباشر", github: "GitHub", more: "المزيد على GitHub" },
  projects: {
    "koshary-house": {
      name: "KOSHARY HOUSE",
      tagline: "تجربة مطعم مصري",
      description:
        "موقع متجاوب لمطعم مصري يضم قائمة قابلة للبحث، وسلة مشتريات محفوظة، وإتمام طلب مع التحقق من البيانات.",
    },
    sakany: {
      name: "سكني",
      tagline: "منصة سكن للطلاب",
      description:
        "منصة سكن ثنائية اللغة للطلاب المصريين، تتضمن البحث عن العقارات وتصفيتها، ومصادقة عبر Firebase، والمفضلة والاستفسارات.",
    },
    "madcore-fitness": {
      name: "Madcore Fitness",
      tagline: "موقع نادٍ رياضي متكامل",
      description:
        "موقع متجاوب لنادٍ رياضي يضم تصفية البرامج، وملفات المدربين، وخطط العضوية، وآراء الأعضاء، وأقسام التواصل.",
    },
    "luxury-motors": {
      name: "Luxury Motors",
      tagline: "معرض سيارات فاخر",
      description:
        "تجربة فاخرة لاستكشاف مجموعة من السيارات المميزة، بواجهة متجاوبة وأنيقة.",
    },
    novella: {
      name: "NOVELLA",
      tagline: "مكتبة إلكترونية ثنائية اللغة",
      description:
        "مكتبة إلكترونية ثنائية اللغة تعتمد على واجهة Open Library، وتضم البحث والتصفية حسب التصنيف وتقسيم الصفحات والمفضلة المحفوظة.",
    },
  },
  about: {
    titleLine1: "مطوّر واجهات أمامية،",
    titleLine2Prefix: "متخصص في ",
    titleAccent: "React",
    titleLine2Suffix: ".",
    lead: "أبني واجهات متجاوبة باستخدام React وCSS الحديثة.",
    paragraphs: [
      "أنا مطوّر واجهات أمامية ومطوّر React. أعمل باستخدام HTML5 وCSS3 وJavaScript وBootstrap وVite لبناء تجارب ويب حديثة ومتجاوبة، وأستخدم Git/GitHub لتنظيم العمل والتعاون عليه.",
      "أهتم بالبنية النظيفة والكود القابل للقراءة وتفاصيل التفاعل الصغيرة التي تجعل الواجهة سهلة الاستخدام. وعندما لا أكون أكتب الكود، أتعلّم شيئًا جديدًا أو أحسّن مشروعًا قائمًا.",
    ],
    profile: {
      name: "محمد عادل زكي",
      role: "مطوّر واجهات أمامية",
      codeAria: "مقتطف برمجي صغير يصف محمد عادل زكي",
      rows: [
        { key: "التركيز", value: "تطوير الواجهات الأمامية" },
        { key: "التقنيات", value: "React · JavaScript · CSS" },
        { key: "نمط العمل", value: "عن بُعد · من أي مكان" },
        { key: "الحالة", value: "متاح للعمل" },
      ],
    },
    skillGroups: [
      { title: "الواجهة", items: ["HTML5", "CSS3", "JavaScript"] },
      { title: "React والواجهات", items: ["React", "Bootstrap"] },
      { title: "الأدوات", items: ["Vite", "Git/GitHub"] },
    ],
    principles: [
      {
        n: "01",
        title: "الأداء ميزة",
        text: "الصفحات السريعة قرار تصميمي. أستهدف واجهات خفيفة وفعّالة.",
      },
      {
        n: "02",
        title: "التجاوب أولًا",
        text: "من الهواتف الصغيرة إلى الشاشات الواسعة، يجب أن يتكيّف التخطيط دون فقدان الوضوح.",
      },
      {
        n: "03",
        title: "التفاصيل تتراكم",
        text: "القرارات الصغيرة هي ما يجعل الواجهة مدروسة وسهلة الاستخدام.",
      },
    ],
    focus: [
      { value: "Markup", label: "HTML5 وCSS3" },
      { value: "React", label: "واجهات مبنية على المكوّنات" },
      { value: "Responsive", label: "تصميم يبدأ من الجوال" },
      { value: "Git", label: "إدارة الإصدارات" },
    ],
  },
  contact: {
    titleLine1: "لديك فكرة؟",
    titleLine2Prefix: "لنجعلها ",
    titleAccent: "واقعًا.",
    sub: "أنا متاح لفرص العمل في تطوير الواجهات الأمامية وReact. أخبرني بما تبني وإلى أين تريد أن تصل به.",
    availability: "متاح لمشاريع مختارة",
    watermark: "لنتحدث",
  },
  footer: {
    copyright: "© 2026 محمد عادل زكي",
    note: "صُمم وبُني بعناية",
    top: "العودة إلى الأعلى",
  },
  langToggle: {
    label: "تغيير اللغة",
    en: "EN",
    ar: "AR",
    toArabic: "التبديل إلى العربية",
    toEnglish: "التبديل إلى الإنجليزية",
  },
};

export const copy: Record<Lang, Copy> = { en, ar };
