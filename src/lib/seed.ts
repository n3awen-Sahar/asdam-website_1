import { db } from "@/lib/db";
import { createItem } from "@/lib/content";
import { setSettings } from "@/lib/content";
import { ensureDefaultAdmin } from "@/lib/auth";

const img = (name: string) => `/uploads/seed/${name}`;

function hasAnyItems(): boolean {
  const row = db.prepare(`SELECT COUNT(*) as c FROM items`).get() as {
    c: number;
  };
  return row.c > 0;
}

function seedSettings() {
  setSettings({
    "company.nameAr": "شركة اسدام الفنية للزجاج",
    "company.nameEn": "Asdam Technical Glass Company",
    "company.tagline": "Beyond Glass, Building Dreams",
    "company.founded": "1990",
    "company.yearsExperience": "30+",
    "company.founder": "المهندس سعد حامد الثبيتي",
    "company.about":
      "تفخر شركة اسدام الفنية للزجاج بتصنيع وتوريد منتجات عالية الجودة لعملائها. تنشط اسدام في السوق المحلي وبنت سمعة قوية في التوريد السريع لعدد كبير من العملاء بمنتجات متميزة، وحققت مكانة ممتازة في مجال الزجاج المعماري بفضل فريق عمل مدرَّب على أعلى معايير الخدمة والعناية والتسليم في الوقت المحدد.",
    "company.vision":
      "نسعى لأن نكون شركة معالجة الزجاج الشاملة «One Stop Shop» لقطاع البناء، ونقود السوق بمنتجات مبتكرة وخدمات متميزة تواكب رؤية المملكة 2030.",
    "company.mission":
      "نطمح للتميّز في تقديم أفضل المنتجات وأعلى جودة، ودعم فني احترافي للسوق المحلي والدولي في الوقت المناسب وبأسلوب مهني. هدفنا تقديم خدمات وقيم وثقة لجميع عملائنا.",
    "company.valuesTitle": "الثقة والجودة",
    "company.valuesText":
      "ثقتكم وجودتنا على نفس القدر من الأهمية؛ فالثقة كالزجاج – إن انكسرت مرة لن تعود كما كانت. لذلك نلتزم بتقديم منتجات عالية الأداء، والعناية الكاملة بالمواصفات والمتطلبات، والتسليم في الوقت المحدد.",

    "home.heroSubtitle":
      "أكثر من 30 عامًا نبني واجهات المملكة زجاجًا وثقة",
    "home.heroFallbackImage": img("proj-oscar-tower-jeddah-22.jpg"),
    "home.counter1Value": "1990",
    "home.counter1Label": "سنة التأسيس",
    "home.counter2Value": "+30",
    "home.counter2Label": "سنة خبرة",
    "home.counter3Value": "مصنع متكامل",
    "home.counter3Label": "بأحدث الأنظمة العالمية",
    "home.counter4Value": "2030",
    "home.counter4Label": "رؤية المملكة",

    "contact.address":
      "منطقة عسفان الصناعية، طريق الهجرة، عسفان، مكة المكرمة، المملكة العربية السعودية — مبنى رقم 3749، الرمز البريدي 25335",
    "contact.phone": "+966545047777",
    "contact.whatsapp": "966545047777",
    "contact.email": "saadco2002@gmail.com",
    "contact.mapEmbedUrl": "",
    "contact.workingHours": "الأحد – الخميس: 8 صباحًا – 5 مساءً",
  });
}

function seedProducts() {
  const products: Array<[string, Record<string, string>]> = [
    [
      "igu",
      {
        title: "زجاج معزول (IGU)",
        image: img("product-igu-45.jpg"),
        summary: "أفضل حل لعزل الحرارة والصوت بوحدات زجاجية مزدوجة.",
        description:
          "وحدات الزجاج المعزول من اسدام مصممة لتقليل انتقال الحرارة، الحماية من الأشعة الشمسية، عزل صوتي، وأمان عالٍ مع كفاءة طاقة متكاملة تناسب كل الفصول. تتوفر بخيارات Reflective مع Low-E مصفح، ووحدات عالية الأداء، وخيارات Reflective شفافة تناسب مناخ الخليج الحار.",
        applications:
          "واجهات المباني التجارية\nالفنادق والمجمعات السكنية\nالمشاريع التي تتطلب كفاءة طاقة عالية",
        specs:
          "السماكة القياسية: زجاجتان 6مم مع فراغ هوائي 12مم\nسماكة الزجاج المخصص: من 4مم إلى 15مم\nسماكة الوحدة الكلية: من 12مم إلى 52مم\nأقصى مقاس: 2500×3500مم\nأدنى مقاس: 350×250مم",
      },
    ],
    [
      "laminated",
      {
        title: "الزجاج المصفح الآمن (Laminated Safety Glass)",
        image: img("product-laminated-08.jpg"),
        summary: "طبقة أمان إضافية تمنع تناثر الزجاج عند الكسر.",
        description:
          "زجاج مكوّن من طبقتين أو أكثر مع طبقة PVB لاصقة بينهما، يوفر حماية أمنية عالية ومقاومة للصوت والأشعة فوق البنفسجية، ويحافظ على تماسك الزجاج حتى عند تعرضه للكسر.",
        applications:
          "الواجهات والدرابزين\nالمناور والأسقف الزجاجية\nالمشاريع التي تتطلب معايير أمان صارمة",
        specs: "",
      },
    ],
    [
      "decorative",
      {
        title: "الزجاج المزخرف (Decorative Glass)",
        image: img("product-decorative-42.jpg"),
        summary: "زجاج رملي (Sand Blasted) وزخارف Georgian Bar بألوان متعددة.",
        description:
          "يشمل الزجاج المصنفر (Sand Blasted) بنقشات متعددة، وزخارف Georgian Bar بألوان الذهبي والأبيض والأسود والشمبانيا، لإضافة طابع جمالي للواجهات والأبواب.",
        applications:
          "الأبواب الداخلية والمكتبية\nالفواصل الزجاجية\nالواجهات ذات الطابع التصميمي المميز",
        specs:
          "الأنواع المتاحة: Sand Blasted Glass\nGeorgian Bar Décor (Gold - White - Black - Champagne)",
      },
    ],
    [
      "pre-process",
      {
        title: "الزجاج قبل المعالجة (Pre-Process Glass)",
        image: img("product-pre-process-49.jpg"),
        summary: "قص وتشكيل وتلميع بدقة عالية لأي شكل أو تصميم.",
        description:
          "مركز معالجة متقدم يقوم بالقص بجميع الأشكال، الثقب، التخانق (Counter sinking)، صنفرة الحواف الداخلية والخارجية، التعريق (Seaming)، والتلميع حتى سماكة 19مم، مع نظام قص عالي الدقة يضمن منتجًا نهائيًا شبه خالٍ من الشوائب.",
        applications:
          "الأبواب والفواصل\nالأبواب بدون إطار (Frameless)\nأبواب وحواجز الحمامات\nواجهات العرض\nالمناور\nالتجميعات الزجاجية المعلقة\nالدرابزين والحواجز",
        specs: "التلميع: حتى سماكة 19مم\nالقص والثقب والتخانق: حتى سماكة 1مم",
      },
    ],
    [
      "htg",
      {
        title: "الزجاج المقسّى المعالج حراريًا (HTG)",
        image: img("product-htg-53.jpg"),
        summary: "زجاج مقسّى بالكامل بقوة تعادل 5 أضعاف الزجاج العادي.",
        description:
          "يُعالَج الزجاج بفرن تقسية LandGlass الأحدث تقنيًا لزيادة مقاومته للصدمات والأحمال الحرارية، ويتكسر عند الكسر إلى قطع صغيرة غير حادة، ويُصنَّف كزجاج أمان معتمد مناسب للواجهات والأبواب بدون إطارات. يتحمل حرارة تصل إلى 700 درجة مئوية.",
        applications:
          "الواجهات الزجاجية بدون إطار\nالأبواب\nالمناور والأسقف",
        specs:
          "السماكات: من 4مم إلى 19مم\nأقصى مقاس: 2500×4500مم\nأدنى مقاس: 350×250مم\nيتحمل حرارة تصل إلى 700°م\nقدرة تشغيل زجاج Jumbo حتى 3210×6000مم",
      },
    ],
  ];
  for (const [, data] of products) createItem("products", data);
}

function seedProjects() {
  const projects: Record<string, string>[] = [
    {
      title: "Oscar Tower",
      image: img("proj-oscar-tower-jeddah-22.jpg"),
      city: "جدة",
      client: "Oscar Tower - King AbdulAziz Road",
      system: "Silicon Joint",
      year: "2020 – 2021",
      description: "برج تجاري بواجهة زجاجية منحنية على طريق الملك عبدالعزيز.",
    },
    {
      title: "Downey Medical Center",
      image: img("proj-downey-medical-center-14.jpg"),
      city: "أبها",
      client: "Downey Medical Center",
      system: "Silicon Joint",
      year: "2013 – 2014",
      description: "مركز طبي بواجهة زجاجية منحنية بدرجات الأخضر.",
    },
    {
      title: "المحطة المركزية للحجز - الخطوط السعودية",
      image: img("proj-saudi-airlines-jeddah-16.jpg"),
      city: "جدة",
      client: "Saudi Airlines",
      system: "Silicon Joint",
      year: "2013 – 2014",
      description: "مبنى الحجز المركزي للخطوط الجوية السعودية بجدة.",
    },
    {
      title: "Hira Asquer",
      image: img("proj-hira-asquer-18.jpg"),
      city: "",
      client: "Hira Asquer (Zone)",
      system: "Silicon Joint",
      year: "2023 – 2024",
      description: "مجمع تجاري ورياضي بواجهات زجاجية حديثة.",
    },
    {
      title: "فندق يمانية (Yamaniah Hotel)",
      image: img("proj-yamaniah-hotel-abha-20.jpg"),
      city: "أبها",
      client: "Yamaniah Hotel",
      system: "Curtain Wall",
      year: "2023 – 2024",
      description: "واجهة Curtain Wall لفندق يمانية بأبها.",
    },
    {
      title: "مبنى فندقي - أبها",
      image: img("proj-hotel-building-abha-1-24.jpg"),
      city: "أبها",
      client: "",
      system: "Silicon Joint",
      year: "2008 – 2009",
      description: "مبنى فندقي بواجهات زجاجية منحنية.",
    },
    {
      title: "مبنى فندقي - أبها (2)",
      image: img("proj-hotel-building-abha-2-26.jpg"),
      city: "أبها",
      client: "",
      system: "Silicon Joint with Cladding",
      year: "2010 – 2011",
      description: "مبنى فندقي بواجهات زجاجية وكسوة خارجية.",
    },
    {
      title: "فيلا خاصة - الطائف",
      image: img("pair-oscartower-villa-68-b.jpg"),
      city: "الطائف",
      client: "فيلا خاصة",
      system: "",
      year: "",
      description: "فيلا سكنية خاصة بواجهات زجاجية كلاسيكية.",
    },
    {
      title: "Jeddah Square",
      image: img("pair-jeddahsquare-bankqutaibi-69-a.jpg"),
      city: "جدة",
      client: "طريق الملك عبدالعزيز",
      system: "",
      year: "",
      description: "مجمع تجاري بواجهة زجاجية على طريق الملك عبدالعزيز بجدة.",
    },
    {
      title: "بنك القطيبي",
      image: img("pair-jeddahsquare-bankqutaibi-69-b.jpg"),
      city: "عدن، اليمن",
      client: "Bank AlQutaibi",
      system: "",
      year: "",
      description: "مبنى بنك القطيبي بمدينة عدن، فرع دولي لأعمال اسدام.",
    },
    {
      title: "فندق دار الضيافة",
      image: img("pair-daraldyafah-sultansquare-70-a.jpg"),
      city: "مكة المكرمة",
      client: "Dar Aldyafah Hotel",
      system: "",
      year: "",
      description: "واجهة فندقية زجاجية بمكة المكرمة.",
    },
    {
      title: "Sultan Square",
      image: img("pair-daraldyafah-sultansquare-70-b.jpg"),
      city: "",
      client: "شارع الأمير سلطان",
      system: "",
      year: "",
      description: "مجمع تجاري على شارع الأمير سلطان.",
    },
    {
      title: "مبنى بن بارق",
      image: img("pair-binbariq-binjubran-71-a.jpg"),
      city: "أبها",
      client: "Bin Bariq Building",
      system: "",
      year: "",
      description: "مبنى تجاري بواجهات زجاجية زرقاء بأبها.",
    },
    {
      title: "مبنى بن جبران",
      image: img("pair-binbariq-binjubran-71-b.jpg"),
      city: "أبها",
      client: "Bin Jubran Building",
      system: "",
      year: "",
      description: "مبنى أسطواني بواجهة زجاجية منحنية بأبها.",
    },
    {
      title: "مبنى تجاري - شارع الأمير سلطان",
      image: img("pair-commercialprince-kalghamdi-72-a.jpg"),
      city: "",
      client: "Commercial Building",
      system: "",
      year: "",
      description: "مبنى تجاري بواجهة زجاجية زرقاء مزخرفة.",
    },
    {
      title: "مبنى الغامدي",
      image: img("pair-commercialprince-kalghamdi-72-b.jpg"),
      city: "",
      client: "K. AlGhamdi Building - شارع فلسطين",
      system: "",
      year: "",
      description: "مبنى تجاري بواجهة زجاجية عاكسة على شارع فلسطين.",
    },
  ];
  for (const p of projects) createItem("projects", p);
}

function seedCertificates() {
  const certs: Record<string, string>[] = [
    {
      title: "ISO 9001:2015 — نظام إدارة الجودة",
      image: img("cert-iso9001-1.jpg"),
      issuer: "ABS Global (معتمدة من IAF وEGAC)",
      registrationNo: "KSA918QMS",
      scope:
        "توريد وتركيب وصيانة أنظمة الألمنيوم والزجاج، توريد جميع أنواع الزجاج (Single، IG، Laminated) والطباعة الرقمية. تاريخ الانتهاء النهائي للشهادة: 21/06/2029.",
      issueDate: "22/06/2026",
      validUntil: "21/06/2027",
    },
    {
      title: "شهادة Guardian Glass — Select Advantage Certified Processor",
      image: img("cert-guardian-76.jpg"),
      issuer: "Saudi Guardian International Float Glass Co.",
      registrationNo: "HA010226",
      scope:
        "معالجة منتجات SunGuard SN وDS وHP وClimaGuard بسماكات 4، 6، 8مم، معالجة ميكانيكية وحرارية وزجاج معزول",
      issueDate: "01-02-2026",
      validUntil: "01-08-2026",
    },
    {
      title: "شهادة AGC Obeikan — Pre-processing & Heat Treatment",
      image: img("cert-agc-obeikan-75.jpg"),
      issuer: "AGC Obeikan",
      registrationNo: "",
      scope:
        "معالجة منتجات Sunlux وStopray Smart وiPlus Solid وStopray Ace وStopray Vision (معالجة أولية وحرارية)",
      issueDate: "أغسطس 2025",
      validUntil: "أغسطس 2026",
    },
    {
      title: "السجل التجاري",
      image: img("cert-cr-77.jpg"),
      issuer: "وزارة التجارة السعودية",
      registrationNo: "4042100320 (الرقم الوطني الموحد: 7008982048)",
      scope: "شركة ذات مسؤولية محدودة (شخص واحد) — الحالة: نشط",
      issueDate: "02/05/2019",
      validUntil: "سنوي (يُجدَّد تلقائيًا)",
    },
    {
      title: "شهادة تسجيل ضريبة القيمة المضافة (VAT)",
      image: img("cert-vat-80.jpg"),
      issuer: "هيئة الزكاة والضريبة والجمارك",
      registrationNo: "300448898500003",
      scope: "تسجيل ضريبي فعّال — فترة ضريبية ربع سنوية",
      issueDate: "25/08/2017",
      validUntil: "ساري",
    },
    {
      title: "ترخيص منشأة صناعية",
      image: img("cert-industrial-82.jpg"),
      issuer: "وزارة الصناعة والثروة المعدنية",
      registrationNo: "411222786",
      scope: "شركة اسدام العالمية — عسفان، منطقة مكة المكرمة — حالة المنشأة: الإنتاج",
      issueDate: "10-10-2019",
      validUntil: "26-09-2027",
    },
    {
      title: "تصريح بيئي",
      image: img("cert-environmental-84.jpg"),
      issuer: "المركز الوطني للرقابة على الالتزام البيئي",
      registrationNo: "EPOPP-2024-019588",
      scope: "نشاط: صناعة زجاج المرايا — عسفان، مكة المكرمة — حالة المشروع: التشغيل",
      issueDate: "09/01/2025",
      validUntil: "09/01/2028",
    },
    {
      title: "رخصة نشاط تجاري (بلدي)",
      image: img("cert-balady-85.jpg"),
      issuer: "أمانة العاصمة المقدسة — بلدية عسفان الفرعية",
      registrationNo: "42013829000",
      scope: "مصنع صناعة زجاج المرايا — مساحة المحل: 12,719 م²",
      issueDate: "",
      validUntil: "1448/01/01هـ",
    },
    {
      title: "ترخيص الدفاع المدني",
      image: img("cert-civildefense-86.jpg"),
      issuer: "المديرية العامة للدفاع المدني — سلامة",
      registrationNo: "7-000593104",
      scope: "مصنع فرع شركة اسدام العالمية — عسفان، الجموم، مكة المكرمة",
      issueDate: "1447/01/11هـ",
      validUntil: "1448/01/01هـ",
    },
  ];
  for (const c of certs) createItem("certificates", c);
}

function seedPartners() {
  const approved = [
    "Guardian Glass",
    "Obekan Glass Company",
    "ALUPCO",
    "Jotun",
    "Somfy",
  ];
  const rawMaterial = [
    "Dow Corning",
    "Momentive",
    "AL7 - MEIPA Srl",
    "PPG Industries",
    "FENZI",
    "AGC",
    "Saint-Gobain",
    "PROFIL-GLASS",
    "Sika",
    "INTRACO",
  ];
  for (const name of approved) {
    createItem("partners", { name, category: "مصنّع معتمد", logo: "" });
  }
  for (const name of rawMaterial) {
    createItem("partners", { name, category: "شريك مواد خام", logo: "" });
  }
}

function seedMachines() {
  const machines: Record<string, string>[] = [
    {
      name: "خط تقسية LandGlass",
      image: img("machines-62-62-b.jpg"),
      description:
        "فرن تقسية بأحدث التقنيات لمعالجة الزجاج الحراري بأقل تشوه وقابلية لمعالجة زجاج Low-E الثلاثي.",
    },
    {
      name: "خط IG أوتوماتيكي",
      image: img("machines-60-60-b.jpg"),
      description: "خط إنتاج آلي متكامل لتصنيع وحدات الزجاج المعزول (IGU).",
    },
    {
      name: "ماكينة ثني السبيسر الأوتوماتيكية",
      image: img("machines-60-60-a.jpg"),
      description: "لتشكيل إطارات السبيسر بدقة عالية لوحدات الزجاج المعزول.",
    },
    {
      name: "ماكينة تعبئة المادة الماصة للرطوبة",
      image: img("machines-61-61-b.jpg"),
      description: "تعبئة أوتوماتيكية للمادة الماصة للرطوبة (Desiccant) داخل السبيسر.",
    },
    {
      name: "شفاطات رفع الزجاج",
      image: img("machines-61-61-a.jpg"),
      description: "أنظمة شفط ورفع آمنة لمناولة الألواح الزجاجية الكبيرة.",
    },
    {
      name: "ماكينة تحديد الحواف (مفردة)",
      image: img("machines-62-62-a.jpg"),
      description: "تشطيب وصقل حواف الزجاج بدقة عالية.",
    },
    {
      name: "ماكينة تحديد الحواف (مزدوجة)",
      image: img("machines-63-63-a.jpg"),
      description: "خط تحديد حواف مزدوج لزيادة الإنتاجية.",
    },
    {
      name: "ماكينة الغسيل والتجفيف",
      image: img("machines-63-63-b.jpg"),
      description: "غسيل وتجفيف الألواح الزجاجية قبل مراحل المعالجة النهائية.",
    },
    {
      name: "ماكينة الرمل الآلية (Sandblasting)",
      image: img("machines-64-64-a.jpg"),
      description: "لإنتاج الزجاج المزخرف والمصنفر بنقشات متعددة.",
    },
    {
      name: "خط القص الأوتوماتيكي (مقاس Jumbo)",
      image: img("machines-64-64-b.jpg"),
      description: "قص دقيق لألواح الزجاج الكبيرة بمقاسات Jumbo.",
    },
    {
      name: "ماكينة التعريق CNC",
      image: img("machines-65-65-b.jpg"),
      description: "تشكيل وتعريق الحواف بدقة عبر تحكم رقمي CNC.",
    },
    {
      name: "روبوت التغليف الأوتوماتيكي",
      image: img("machines-66-66-a.jpg"),
      description: "لحام وتغليف حواف وحدات الزجاج المعزول آليًا لضمان إحكام العزل.",
    },
  ];
  for (const m of machines) createItem("machines", m);
}

function seedFeatures() {
  const features: Record<string, string>[] = [
    { title: "الجودة", description: "منتجات عالية الأداء وفق أعلى معايير الجودة العالمية." },
    { title: "الابتكار", description: "أحدث الأنظمة والتقنيات العالمية في تصنيع الزجاج." },
    { title: "التسليم السريع", description: "التزام كامل بالمواعيد المتفق عليها لكل مشروع." },
    { title: "الثقة", description: "أكثر من 30 عامًا من العلاقات الممتدة مع كبرى الجهات." },
    { title: "الاعتماد", description: "مصنّع معتمد من Guardian Glass وObekan Glass وALUPCO وJotun وSomfy." },
    { title: "فريق احترافي", description: "كوادر فنية مدرَّبة على أعلى معايير الخدمة والعناية بالتفاصيل." },
  ];
  for (const f of features) createItem("features", f);
}

export function runSeedIfNeeded() {
  ensureDefaultAdmin(
    process.env.ADMIN_USERNAME || "admin",
    process.env.ADMIN_DEFAULT_PASSWORD || "Asdam@2026"
  );

  if (hasAnyItems()) return;

  seedSettings();
  seedProducts();
  seedProjects();
  seedCertificates();
  seedPartners();
  seedMachines();
  seedFeatures();
}
