{
  const WASLA_GOVERNORATES = [
    "عدن",
    "حضرموت",
    "صنعاء",
    "مأرب",
    "شبوة",
    "المهرة",
    "يافع",
    "أبين",
    "لحج",
    "الضالع",
    "تعز",
    "إب",
    "الحديدة",
    "الجوف",
    "البيضاء",
    "ذمار",
    "عمران",
    "صعدة",
    "حجة",
    "المحويت",
    "ريمة",
    "سيئون",
    "سقطرى",
  ];
  const applyGovernorates = () => {
    for (const select of document.querySelectorAll("select")) {
      if (select.name === "gov" || select.id === "snapshot-city-filter") {
        const current = select.value;
        const first = select.id === "snapshot-city-filter" ? '<option value="">كل المدن</option>' : "";
        select.innerHTML = first + WASLA_GOVERNORATES.map((gov) => `<option>${gov}</option>`).join("");
        if (WASLA_GOVERNORATES.includes(current)) select.value = current;
      }
    }
    for (const fieldset of document.querySelectorAll("fieldset")) {
      if (fieldset.querySelector('input[type="radio"][name="gov"]')) {
        fieldset.innerHTML =
          '<legend>المحافظة</legend>' +
          '<label class="op"><input type="radio" name="gov" value="" checked><span>الكل</span></label>' +
          WASLA_GOVERNORATES.map((gov) =>
            `<label class="op"><input type="radio" name="gov" value="${gov}"><span>${gov}</span></label>`,
          ).join("");
      }
    }
    const areaTrack = document.querySelector("#areas .track");
    if (areaTrack) {
      areaTrack.innerHTML = WASLA_GOVERNORATES.map((gov) =>
        `<a class="area" href="#all?gov=${encodeURIComponent(gov)}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg><b>${gov}</b><span>المتاجر: قريبًا</span></a>`,
      ).join("");
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", applyGovernorates);
  else applyGovernorates();
  const STORES = [
    {
      s: "jamr",
      n: "مشاوي الجمر",
      d: "مشاوي على الفحم وولائم",
      c: "restaurants",
      g: "صنعاء",
      ships: true,
      online: false,
      off: 5,
      rate: 5,
      at: 1798136405,
      featured: true,
      verified: true,
      products: false,
      logo: "img/28.webp",
      p: [],
    },
    {
      s: "haraz",
      n: "بن حراز",
      d: "بن يمني مختص من المزارع",
      c: "coffee",
      g: "صنعاء",
      ships: true,
      online: true,
      off: 5,
      rate: 5,
      at: 1798132805,
      featured: true,
      verified: true,
      products: false,
      logo: "img/29.webp",
      p: [],
    },
    {
      s: "zumurrud",
      n: "زمرّد للمجوهرات",
      d: "خواتم وسلاسل فضة وذهب",
      c: "gold",
      g: "تعز",
      ships: false,
      online: false,
      off: 5,
      rate: 4,
      at: 1798125605,
      featured: true,
      verified: true,
      products: true,
      logo: "img/31.webp",
      p: [
        "خاتم توباز أزرق",
        "خاتم ذهبي مرصّع",
        "سلسلة فيغارو رجالية",
        "خاتم لؤلؤ",
        "قلادة قلب تُفتح",
        "طقم ثلاثة خواتم",
        "قلادة مستطيلة للنقش",
      ],
    },
    {
      s: "nasim",
      n: "فندق نسيم",
      d: "غرف وأجنحة بإطلالة بحرية",
      c: "hotels",
      g: "الغيضة",
      ships: false,
      online: false,
      off: 10,
      rate: null,
      at: 1798122005,
      featured: true,
      verified: true,
      products: false,
      logo: "img/32.webp",
      p: [],
    },
    {
      s: "darmalak",
      n: "دار ملاك",
      d: "أثاث منزلي بتصاميم عصرية",
      c: "furniture",
      g: "صنعاء",
      ships: true,
      online: false,
      off: 10,
      rate: 4.5,
      at: 1798096805,
      featured: true,
      verified: true,
      products: true,
      logo: "img/9.webp",
      p: [
        "كنبة جلد كابتونيه",
        "كنبة مخمل كحلي",
        "كرسي مخمل أخضر",
        "كرسي جلد بإطار معدني",
        "كرسي طعام خشبي",
        "طاولة زجاج دائرية",
        "طاولة وسط بمستويين",
        "طاولة وسط مع رف",
      ],
    },
    {
      s: "safar",
      n: "سفر ستور",
      d: "حقائب سفر وظهر",
      c: "shoes",
      g: "صنعاء",
      ships: false,
      online: true,
      off: 12,
      rate: null,
      at: 1798071604,
      featured: true,
      verified: false,
      products: true,
      logo: "img/45.webp",
      p: ["حقيبة سفر كبيرة", "حقيبة مقصورة"],
    },
    {
      s: "wasm",
      n: "وسم",
      d: "حقائب وأحذية جلدية",
      c: "shoes",
      g: "عدن",
      ships: true,
      online: false,
      off: 15,
      rate: 4.7,
      at: 1798147205,
      featured: false,
      verified: true,
      products: true,
      logo: "img/25.webp",
      p: [
        "حقيبة يد عنابي",
        "حقيبة كتف صغيرة",
        "حذاء نسائي بكعب عريض",
        "حذاء رجالي بيج",
        "حقيبة بمقبض دائري",
        "حذاء رجالي سهل اللبس",
        "حقيبة تسوق سوداء",
        "حذاء شمواه رملي",
      ],
    },
    {
      s: "nabd",
      n: "نبض تك",
      d: "سماعات وشواحن وملحقات",
      c: "phones",
      g: "الحديدة",
      ships: true,
      online: false,
      off: 5,
      rate: null,
      at: 1798143605,
      featured: false,
      verified: false,
      products: true,
      logo: "img/26.webp",
      p: [
        "سماعة رأس سلكية",
        "سماعة بلوتوث بيضاء",
        "مكبر صوت محمول",
        "شاحن لاسلكي",
        "شاحن مكتبي 5 منافذ",
        "سماعات رف خشبية",
        "كيبل USB-C مجدول",
        "شاحن حائط بمنفذين",
      ],
    },
    {
      s: "daw",
      n: "ضوء للإنارة",
      d: "ثريات وإنارة منزلية",
      c: "electric",
      g: "إب",
      ships: true,
      online: false,
      off: 10,
      rate: null,
      at: 1798140005,
      featured: false,
      verified: false,
      products: true,
      logo: "img/27.webp",
      p: [
        "ثريا كروية زجاج",
        "مصباح طاولة سيراميك",
        "ثلاث معلقات زجاج",
        "مصباح مكعب إسمنتي",
        "معلقة خرسانية",
        "مصباح أرضي بذراع",
      ],
    },
    {
      s: "shams",
      n: "شمس للطاقة",
      d: "منظومات شمسية وتركيب",
      c: "solar",
      g: "شبوة",
      ships: true,
      online: false,
      off: 5,
      rate: null,
      at: 1798129205,
      featured: false,
      verified: false,
      products: false,
      logo: "img/30.webp",
      p: [],
    },
    {
      s: "matbakhi",
      n: "مطبخي",
      d: "أواني وأدوات مطبخ",
      c: "kitchenware",
      g: "المكلا",
      ships: false,
      online: false,
      off: 5,
      rate: null,
      at: 1798118405,
      featured: false,
      verified: true,
      products: true,
      logo: "img/33.webp",
      p: [
        "قدر حديد مطلي",
        "مقلاة حديد حمراء",
        "غلاية كهربائية زجاج",
        "قارورة نحاس",
        "قدر ستانلس بغطاء",
        "مقلاة حديد سوداء",
        "كأس كريستال",
      ],
    },
    {
      s: "basma",
      n: "عيادة بسمة",
      d: "تقويم وزراعة وتجميل أسنان",
      c: "dental",
      g: "عدن",
      ships: false,
      online: false,
      off: 15,
      rate: null,
      at: 1798114805,
      featured: false,
      verified: true,
      products: false,
      logo: "img/34.webp",
      p: [],
    },
    {
      s: "doan",
      n: "عسل دوعن",
      d: "سدر وسمر من وادي دوعن",
      c: "honey",
      g: "سيئون",
      ships: true,
      online: true,
      off: 5,
      rate: null,
      at: 1798111204,
      featured: false,
      verified: true,
      products: false,
      logo: "img/35.webp",
      p: [],
    },
    {
      s: "imar",
      n: "الإعمار للمقاولات",
      d: "بناء وتشطيب وإشراف هندسي",
      c: "contractors",
      g: "مأرب",
      ships: false,
      online: false,
      off: 5,
      rate: null,
      at: 1798107604,
      featured: false,
      verified: false,
      products: false,
      logo: "img/36.webp",
      p: [],
    },
    {
      s: "lamma",
      n: "مطعم لمّة",
      d: "فلافل ومقبلات وفطور",
      c: "restaurants",
      g: "عدن",
      ships: true,
      online: false,
      off: 20,
      rate: null,
      at: 1798100404,
      featured: false,
      verified: true,
      products: false,
      logo: "img/37.webp",
      p: [],
    },
    {
      s: "rukn",
      n: "ركن القهوة",
      d: "قهوة مقطرة ومشروبات",
      c: "coffee",
      g: "المكلا",
      ships: true,
      online: false,
      off: 10,
      rate: null,
      at: 1798096804,
      featured: false,
      verified: false,
      products: false,
      logo: "img/38.webp",
      p: [],
    },
    {
      s: "shahd",
      n: "مناحل الشهد",
      d: "عسل سدر وشمع طبيعي",
      c: "honey",
      g: "شبوة",
      ships: false,
      online: true,
      off: 15,
      rate: null,
      at: 1798093204,
      featured: false,
      verified: true,
      products: false,
      logo: "img/39.webp",
      p: [],
    },
    {
      s: "diyafa",
      n: "أجنحة الضيافة",
      d: "أجنحة مفروشة للعائلات",
      c: "hotels",
      g: "المكلا",
      ships: true,
      online: false,
      off: 20,
      rate: null,
      at: 1798089604,
      featured: false,
      verified: true,
      products: false,
      logo: "img/40.webp",
      p: [],
    },
    {
      s: "rawabi",
      n: "شقق الروابي",
      d: "شقق يومية وشهرية",
      c: "hotels",
      g: "إب",
      ships: true,
      online: false,
      off: 5,
      rate: null,
      at: 1798086004,
      featured: false,
      verified: false,
      products: false,
      logo: "img/41.webp",
      p: [],
    },
    {
      s: "tayyar",
      n: "تيار للطاقة",
      d: "ألواح ومضخات زراعية",
      c: "solar",
      g: "الحديدة",
      ships: false,
      online: false,
      off: 10,
      rate: null,
      at: 1798082404,
      featured: false,
      verified: true,
      products: false,
      logo: "img/42.webp",
      p: [],
    },
    {
      s: "marsa",
      n: "مرسى للشحن",
      d: "شحن بحري وتخليص جمركي",
      c: "delivery",
      g: "عدن",
      ships: true,
      online: false,
      off: 5,
      rate: null,
      at: 1798078804,
      featured: false,
      verified: true,
      products: false,
      logo: "img/43.webp",
      p: [],
    },
    {
      s: "lail",
      n: "مفروشات ليل",
      d: "كنب مخمل وجلسات",
      c: "furniture",
      g: "عدن",
      ships: true,
      online: false,
      off: 25,
      rate: null,
      at: 1798075204,
      featured: false,
      verified: true,
      products: true,
      logo: "img/44.webp",
      p: ["كنبة مخمل كحلي", "كرسي جلد", "طاولة وسط"],
    },
    {
      s: "rannan",
      n: "رنّان",
      d: "صوتيات وإكسسوارات",
      c: "phones",
      g: "سيئون",
      ships: true,
      online: true,
      off: 18,
      rate: null,
      at: 1798068003,
      featured: false,
      verified: true,
      products: true,
      logo: "img/46.webp",
      p: ["مكبر صوت محمول", "سماعة بلوتوث"],
    },
  ];
  const L = (() => {
      const BRAND = "وصلة";
      const LIMIT = 20;
      const MIN_OFF = 5;
      const PRICES = { listing: "50 دولار سنويًا", products: "100 دولار سنويًا", banner: "30 دولار أسبوعيًا" };
      const BASE_GROUPS = {
        food: { name: "مأكولات ومشروبات" },
        fashion: { name: "أزياء وجمال" },
        online: { name: "متاجر أونلاين" },
        tech: { name: "تقنية وطاقة" },
        home: { name: "منزل وأثاث" },
        health: { name: "صحة ورياضة" },
        cars: { name: "سيارات ونقل" },
        travel: { name: "سفر ومناسبات" },
        build: { name: "بناء وعقار" },
        edu: { name: "تعليم وتدريب" },
        business: { name: "شركات وأعمال" },
        more: { name: "أنشطة أخرى" },
      };
      const BASE_ACTS = {
        restaurants: ["food", "مطاعم"],
        cafes: ["food", "مقاهٍ"],
        bakery: ["food", "مخابز وحلويات"],
        honey: ["food", "عسل"],
        coffee: ["food", "بن وقهوة"],
        spices: ["food", "بهارات ومكسرات"],
        dates: ["food", "تمور"],
        grocery: ["food", "بقالات وسوبرماركت"],
        meat: ["food", "لحوم ودواجن"],
        fish: ["food", "أسماك"],
        fruits: ["food", "خضار وفواكه"],
        catering: ["food", "مطابخ وولائم"],
        homefood: ["food", "أكل بيتي"],
        water: ["food", "مياه ومشروبات"],
        menswear: ["fashion", "ملابس رجالية"],
        maawiz: ["fashion", "معاوز وشالات"],
        womenswear: ["fashion", "ملابس نسائية"],
        abayas: ["fashion", "عبايات"],
        kidswear: ["fashion", "ملابس أطفال"],
        shoes: ["fashion", "أحذية وحقائب"],
        perfume: ["fashion", "عطور وبخور"],
        beauty: ["fashion", "تجميل وعناية"],
        salons: ["fashion", "صالونات وحلاقة"],
        gold: ["fashion", "ذهب ومجوهرات"],
        silver: ["fashion", "فضة وعقيق"],
        watches: ["fashion", "ساعات ونظارات"],
        tailors: ["fashion", "خياطة وتطريز"],
        fabrics: ["fashion", "أقمشة"],
        furniture: ["home", "أثاث"],
        carpets: ["home", "مفارش وسجاد"],
        curtains: ["home", "ستائر"],
        kitchenware: ["home", "أدوات منزلية"],
        appliances: ["home", "أجهزة كهربائية"],
        cleaning: ["home", "تنظيف ومكافحة حشرات"],
        laundry: ["home", "مغاسل ملابس"],
        moving: ["home", "نقل عفش"],
        phones: ["tech", "جوالات وملحقات"],
        computers: ["tech", "كمبيوتر ولابتوب"],
        solar: ["tech", "طاقة شمسية وبطاريات"],
        generators: ["tech", "مولدات"],
        software: ["tech", "برمجة ومواقع"],
        cameras: ["tech", "كاميرات مراقبة"],
        networks: ["tech", "إنترنت وشبكات"],
        repair: ["tech", "صيانة أجهزة"],
        games: ["tech", "ألعاب إلكترونية"],
        cards: ["tech", "بطاقات وشحن"],
        contractors: ["build", "مقاولات"],
        materials: ["build", "مواد بناء"],
        decor: ["build", "ديكور"],
        engineering: ["build", "مكاتب هندسية"],
        plumbing: ["build", "سباكة"],
        electric: ["build", "كهرباء"],
        aluminium: ["build", "ألمنيوم وحدادة"],
        carpentry: ["build", "نجارة"],
        ac: ["build", "تكييف وتبريد"],
        paint: ["build", "دهانات"],
        realestate: ["build", "عقارات"],
        wells: ["build", "حفر آبار ومضخات"],
        hospitals: ["health", "مستشفيات"],
        clinics: ["health", "عيادات"],
        dental: ["health", "أسنان"],
        pharmacy: ["health", "صيدليات"],
        labs: ["health", "مختبرات وأشعة"],
        optics: ["health", "بصريات"],
        medical: ["health", "مستلزمات طبية"],
        herbal: ["health", "أعشاب وعطارة"],
        gyms: ["health", "نوادٍ رياضية"],
        sports: ["health", "مستلزمات رياضية"],
        schools: ["edu", "مدارس"],
        universities: ["edu", "جامعات"],
        institutes: ["edu", "معاهد"],
        languages: ["edu", "لغات"],
        kindergarten: ["edu", "روضات وحضانات"],
        training: ["edu", "تدريب ودورات"],
        tutors: ["edu", "دروس خصوصية"],
        books: ["edu", "مكتبات وقرطاسية"],
        carsales: ["cars", "معارض سيارات"],
        parts: ["cars", "قطع غيار"],
        garages: ["cars", "ورش وصيانة"],
        tires: ["cars", "إطارات وزيوت"],
        rental: ["cars", "تأجير سيارات"],
        motorcycles: ["cars", "دراجات نارية"],
        transport: ["cars", "نقل ركاب"],
        carcare: ["cars", "غسيل وزينة سيارات"],
        hotels: ["travel", "فنادق"],
        apartments: ["travel", "شقق مفروشة"],
        agencies: ["travel", "سفر وطيران"],
        umrah: ["travel", "حج وعمرة"],
        halls: ["travel", "قاعات أفراح"],
        events: ["travel", "تنظيم حفلات"],
        photography: ["travel", "تصوير"],
        flowers: ["travel", "ورود وهدايا"],
        parks: ["travel", "منتزهات واستراحات"],
        delivery: ["business", "شحن وتوصيل"],
        import: ["business", "استيراد وتصدير"],
        customs: ["business", "تخليص جمركي"],
        wholesale: ["business", "جملة وتوزيع"],
        factories: ["business", "مصانع"],
        marketing: ["business", "دعاية وتسويق"],
        printing: ["business", "طباعة وتغليف"],
        design: ["business", "تصميم"],
        law: ["business", "محاماة"],
        accounting: ["business", "محاسبة واستشارات"],
        exchange: ["business", "صرافة وتحويلات"],
        insurance: ["business", "تأمين"],
        jobs: ["business", "توظيف"],
        translation: ["business", "ترجمة"],
        security: ["business", "أمن وحراسة"],
        equipment: ["business", "معدات ثقيلة"],
        toys: ["more", "ألعاب أطفال"],
        gifts: ["more", "هدايا وتغليف"],
        crafts: ["more", "حِرف وتراث يمني"],
        agriculture: ["more", "زراعة ومشاتل"],
        livestock: ["more", "مواشٍ ودواجن"],
        bees: ["more", "مستلزمات نحل"],
        pets: ["more", "حيوانات أليفة"],
        charity: ["more", "جمعيات ومبادرات"],
        used: ["more", "مستعمل"],
        onlineshop: ["online", "متجر إلكتروني متنوع"],
        other: ["more", "نشاط آخر"],
      };
      const BASE_GOVS = ["عدن", "حضرموت", "صنعاء", "مأرب", "شبوة", "المهرة", "يافع", "أبين", "لحج", "الضالع", "تعز", "إب", "الحديدة", "الجوف", "البيضاء", "ذمار", "عمران", "صعدة", "حجة", "المحويت", "ريمة", "سيئون", "سقطرى"];
      const box = (globalThis.waslaLists ??= {
        groups: { ...BASE_GROUPS },
        acts: { ...BASE_ACTS },
        govs: [...BASE_GOVS],
        turn: 0,
      });
      const GROUPS = box.groups,
        ACTS = box.acts,
        GOVS = box.govs;
      const listsTurn = () => box.turn;
      const FIXED = ["online", "more", "onlineshop", "other"];
      const actOf = (k) => ACTS[k] ?? ["more", "نشاط آخر"];
      function applyLists(l) {
        const g = { ...BASE_GROUPS },
          a = { ...BASE_ACTS };
        for (const [k, n] of Object.entries(l.groups ?? {}))
          if (n === null) delete g[k];
          else g[k] = { name: n };
        for (const [k, v] of Object.entries(l.acts ?? {}))
          if (v === null) delete a[k];
          else a[k] = v;
        const last = g.more;
        delete g.more;
        g.more = last;
        for (const [to, from] of [
          [GROUPS, g],
          [ACTS, a],
        ]) {
          for (const k of Object.keys(to)) delete to[k];
          Object.assign(to, from);
        }
        GOVS.splice(0, GOVS.length, ...(l.govs ?? BASE_GOVS));
        box.turn++;
      }
      function diffLists(g, a, govs) {
        const groups = {},
          acts = {};
        for (const k of Object.keys({ ...BASE_GROUPS, ...g }))
          if (!g[k]) groups[k] = null;
          else if (g[k].name !== BASE_GROUPS[k]?.name) groups[k] = g[k].name;
        for (const k of Object.keys({ ...BASE_ACTS, ...a }))
          if (!a[k]) acts[k] = null;
          else if (String(a[k]) !== String(BASE_ACTS[k])) acts[k] = a[k];
        return { groups, acts, ...(String(govs) !== String(BASE_GOVS) && { govs }) };
      }
      if (typeof document !== "undefined" && document.documentElement.dataset.lists)
        applyLists(JSON.parse(document.documentElement.dataset.lists));
      const CURRENCIES = {
        YERS: { name: "ريال يمني (صنعاء)", short: "ريال يمني" },
        YERA: { name: "ريال يمني (عدن)", short: "ريال يمني" },
        SAR: { name: "ريال سعودي", short: "ريال سعودي" },
        USD: { name: "دولار", short: "دولار" },
      };
      const PLANS = {
        listing: {
          name: "عرض متجرك",
          items: [
            "صفحة خاصة بغلافك وشعارك",
            "أزرار واتساب وموقعك وإنستغرام",
            "الظهور في البحث حسب النشاط والمحافظة",
            "عدد الزيارات والتواصل",
          ],
        },
        products: {
          name: `عرض متجرك مع ${LIMIT} منتجًا`,
          items: [
            "كل مزايا باقة عرض المتجر",
            `لحد ${LIMIT} منتجًا بصورها وأسعارها في ملفك`,
            "زر طلب لكل منتج يفتح واتساب متجرك مباشرة",
            "ظهور منتجاتك في البحث بالاسم",
          ],
        },
      };
      const STATUS = {
        approved: "منشور",
        unsigned: "بانتظار توقيع العقد",
        pending: "قيد المراجعة",
        expired: "منتهي الاشتراك",
        rejected: "موقوف",
      };
      const stateOf = (s) =>
        s.status === "approved" && s.expired ? "expired" : s.status === "pending" && !s.signed ? "unsigned" : s.status;
      const REQUEST = { new: "جديد", approved: "مقبول", rejected: "مرفوض" };
      const CONTRACT = { sent: "بانتظار التوقيع", signed: "موقّع", cancelled: "ملغى" };
      const MONTHS = { 1: "شهر", 3: "3 أشهر", 6: "6 أشهر", 12: "سنة", 0: "بدون تاريخ انتهاء" };
      const TERMS = `تعرض المنصة صفحة المتجر ووسائل التواصل معه حسب الباقة المذكورة في هذا العقد.
دور المنصة هو العرض فقط. البيع والدفع والتوصيل والضمان بين المتجر وزبونه مباشرة، والمنصة ليست طرفًا فيها.
يلتزم المتجر بخصم لا يقل عن ${MIN_OFF}% لزبائن المنصة طوال مدة الاشتراك.
يقبل المتجر كود الخصم الظاهر في صفحته، ويتغير الكود أول كل شهر.
يلتزم المتجر برقم واتساب فعّال يرد على الزبائن، وإبلاغ المنصة عند تغييره.
يلتزم المتجر بصحة بياناته وأسعاره، وبأن لديه ما يلزم من تراخيص لمزاولة نشاطه.
يلتزم المتجر بأن الصور والشعارات التي يقدمها ملك له أو مصرّح له باستخدامها.
يُمنع عرض المنتجات المخالفة للقانون أو المقلدة أو المضللة للزبائن.
يُدفع مبلغ الاشتراك مقدمًا، وتبدأ المدة من تاريخ البداية المذكور في العقد.
للمنصة إيقاف عرض المتجر عند مخالفة هذه الشروط أو تكرار شكاوى الزبائن، بعد إشعار صاحبه.
ينتهي عرض المتجر بانتهاء المدة، ويتجدد بعقد جديد يوافق عليه الطرفان.`;
      const date = (d) =>
        new Date(d).toLocaleDateString("ar-u-nu-latn-ca-gregory", {
          day: "numeric",
          month: "long",
          year: "numeric",
          timeZone: "Asia/Aden",
        });
      const CHANNELS = { wa: "واتساب", web: "الموقع الإلكتروني", ig: "إنستغرام" };
      const money = (n) => n.toLocaleString("en-US", { maximumFractionDigits: 2 });
      const norm = (s) =>
        s
          .toLowerCase()
          .replace(/[أإآ]/g, "ا")
          .replace(/ة/g, "ه")
          .replace(/ى/g, "ي")
          .replace(/[\u064b-\u0652]/g, "");

      const ICONS = {
        food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /> <path d="M7 2v20" /> <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />',
        fashion:
          '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23" />',
        home: '<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" /> <path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /> <path d="M4 18v2" /> <path d="M20 18v2" /> <path d="M12 4v9" />',
        tech: '<rect x="6" y="2" width="12" height="20" rx="2" ry="2" /> <path d="M12 18h.01" />',
        build:
          '<path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" /> <path d="M14 6a6 6 0 0 1 6 6v3" /> <path d="M4 15v-3a6 6 0 0 1 6-6" /> <rect x="2" y="15" width="20" height="4" rx="1" />',
        health:
          '<path d="M11 2v2" /> <path d="M5 2v2" /> <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /> <path d="M8 15a6 6 0 0 0 12 0v-3" /> <circle cx="20" cy="10" r="2" />',
        edu: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /> <path d="M22 10v6" /> <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
        cars: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /> <circle cx="7" cy="17" r="2" /> <path d="M9 17h6" /> <circle cx="17" cy="17" r="2" />',
        travel:
          '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2" />',
        business:
          '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /> <rect width="20" height="14" x="2" y="6" rx="2" />',
        more: '<rect width="7" height="7" x="3" y="3" rx="1" /> <rect width="7" height="7" x="14" y="3" rx="1" /> <rect width="7" height="7" x="14" y="14" rx="1" /> <rect width="7" height="7" x="3" y="14" rx="1" />',
        search: '<path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" />',
        pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" />',
        badge:
          '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" /> <path d="m16 9-5.5 5.5L8 12" />',
        web: '<circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" />',
        clock: '<circle cx="12" cy="12" r="10" /> <path d="M12 6v6l4 2" />',
        truck:
          '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /> <path d="M15 18H9" /> <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /> <circle cx="17" cy="18" r="2" /> <circle cx="7" cy="18" r="2" />',
        tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" /> <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />',
        check: '<path d="M20 6 9 17l-5-5" />',
        next: '<path d="m15 18-6-6 6-6" />',
        copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /> <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />',
        image:
          '<path d="M16 5h6" /> <path d="M19 2v6" /> <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /> <circle cx="9" cy="9" r="2" />',
        store:
          '<path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" /> <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" /> <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />',
        x: '<path d="M18 6 6 18" /> <path d="m6 6 12 12" />',
        phone:
          '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />',
        user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /> <circle cx="12" cy="7" r="4" />',
        eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" />',
        box: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /> <path d="M12 22V12" /> <polyline points="3.29 7 12 12 20.71 7" /> <path d="m7.5 4.27 9 5.15" />',
        inbox:
          '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" /> <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />',
        file: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M10 9H8" /> <path d="M16 13H8" /> <path d="M16 17H8" />',
        settings:
          '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /> <circle cx="12" cy="12" r="3" />',
        plus: '<path d="M5 12h14" /> <path d="M12 5v14" />',
        print:
          '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /> <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" /> <rect x="6" y="14" width="12" height="8" rx="1" />',
        share:
          '<circle cx="18" cy="5" r="3" /> <circle cx="6" cy="12" r="3" /> <circle cx="18" cy="19" r="3" /> <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" /> <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />',
        shield:
          '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> <path d="m9 12 2 2 4-4" />',
        pen: '<path d="M13 21h8" /> <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />',
        send: '<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" /> <path d="M20.7 3.3 9.34 14.66" />',
        back: '<path d="M5 12h14" /> <path d="m12 5 7 7-7 7" />',
        menu: '<path d="M4 5h16" /> <path d="M4 12h16" /> <path d="M4 19h16" />',
        calendar:
          '<path d="M8 2v3" /> <path d="M16 2v3" /> <rect x="3" y="3" width="18" height="18" rx="2" /> <path d="M3 9h18" />',
        headset:
          '<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z" /> <path d="M21 16v2a4 4 0 0 1-4 4h-5" />',
        heart:
          '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />',
        house:
          '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
        ads: '<path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /> <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" /> <path d="M8 6v8" />',
        out: '<path d="m16 17 5-5-5-5" /> <path d="M21 12H9" /> <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />',
        news: '<path d="M15 18h-5" /> <path d="M18 14h-8" /> <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" /> <rect width="8" height="4" x="10" y="6" rx="1" />',
        star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />',
        help: '<circle cx="12" cy="12" r="10" /> <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /> <path d="M12 17h.01" />',
        online:
          '<path d="M16 10a4 4 0 0 1-8 0" /> <path d="M3.103 6.034h17.794" /> <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />',
        sliders:
          '<path d="M21 4h-7" /> <path d="M10 4H3" /> <path d="M21 12h-9" /> <path d="M8 12H3" /> <path d="M21 20h-5" /> <path d="M12 20H3" /> <path d="M14 2v4" /> <path d="M8 10v4" /> <path d="M16 18v4" />',
        sort: '<path d="M3 6h18" /> <path d="M6 12h12" /> <path d="M9 18h6" />',
        down: '<path d="m6 9 6 6 6-6" />',
        prev: '<path d="m9 18 6-6-6-6" />',
      };
      const BRANDS = {
        wa: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
        ig: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
      };

      const OFFS = [10, 15, 20, 30],
        RATES = [4, 3];
      const FLAGS = {
        online: "أونلاين فقط",
        ships: "يخدم كل المحافظات",
        products: "فيها منتجات",
        verified: "موثّقة",
        featured: "متميزة",
      };
      const SORTS = { "": "الأنسب", off: "الأعلى خصمًا", rate: "الأعلى تقييمًا", new: "الأحدث" };
      const ONLINE = [
        "onlineshop",
        "womenswear",
        "menswear",
        "kidswear",
        "abayas",
        "shoes",
        "perfume",
        "beauty",
        "gold",
        "watches",
        "phones",
        "computers",
        "games",
        "cards",
        "kitchenware",
        "furniture",
        "homefood",
        "honey",
        "coffee",
        "gifts",
        "toys",
        "crafts",
        "books",
      ];
      const has = (o, k) => Object.hasOwn(o, k);
      const actsOf = (g) =>
        g === "online"
          ? [...new Set([...ONLINE, ...Object.keys(ACTS).filter((k) => ACTS[k][0] === g)])].filter((k) => has(ACTS, k))
          : Object.keys(ACTS).filter((k) => ACTS[k][0] === g);
      function parse(p) {
        const get = (k) => (p.get(k) ?? "").slice(0, 60).trim(),
          only = p.getAll("only"),
          c = get("cat"),
          a = has(ACTS, get("act")) ? get("act") : "",
          off = Number(get("off")),
          rate = Number(get("rate"));
        const cat = has(GROUPS, c) ? c : has(ACTS, c) ? ACTS[c][0] : a ? ACTS[a][0] : "",
          act = has(ACTS, c) && !has(GROUPS, c) ? c : a && actsOf(cat).includes(a) ? a : "";
        return {
          q: get("q"),
          cat,
          act,
          gov: GOVS.includes(get("gov")) ? get("gov") : "",
          off: OFFS.includes(off) ? off : only.includes("offer") ? 15 : 0,
          rate: RATES.includes(rate) ? rate : 0,
          only: Object.keys(FLAGS).filter((k) => only.includes(k)),
          sort: has(SORTS, get("sort")) ? get("sort") : "",
        };
      }
      function query(f, page = 1) {
        const p = new URLSearchParams();
        if (f.q) p.set("q", f.q);
        if (f.act && f.cat && ACTS[f.act][0] === f.cat) p.set("cat", f.act);
        else {
          if (f.cat) p.set("cat", f.cat);
          if (f.act) p.set("act", f.act);
        }
        if (f.gov) p.set("gov", f.gov);
        if (f.off) p.set("off", String(f.off));
        if (f.rate) p.set("rate", String(f.rate));
        for (const k of f.only) p.append("only", k);
        if (f.sort) p.set("sort", f.sort);
        if (page > 1) p.set("page", String(page));
        return p.toString() || "all=1";
      }
      const chips = (f) => [
        ...(f.cat
          ? [
              {
                key: "cat",
                label: f.act ? ACTS[f.act][1] : GROUPS[f.cat].name,
                off: f.act ? { ...f, act: "" } : { ...f, cat: "" },
              },
            ]
          : []),
        ...(f.gov ? [{ key: "gov", label: f.gov, off: { ...f, gov: "" } }] : []),
        ...(f.off ? [{ key: "off", label: `خصم ${f.off}% وأكثر`, off: { ...f, off: 0 } }] : []),
        ...(f.rate ? [{ key: "rate", label: `تقييم ${f.rate} وأكثر`, off: { ...f, rate: 0 } }] : []),
        ...f.only.map((k) => ({ key: "only", label: FLAGS[k], off: { ...f, only: f.only.filter((x) => x !== k) } })),
      ];
      const DIMS = { cat: "القسم", gov: "المحافظة", off: "الخصم", rate: "التقييم" };
      const titleOf = (f) =>
        (f.act
          ? ACTS[f.act][1] + (f.cat === "online" && f.act !== "onlineshop" ? " أونلاين" : "")
          : f.cat
            ? GROUPS[f.cat].name
            : f.q
              ? `نتائج «${f.q}»`
              : f.off
                ? `خصم ${f.off}% وأكثر`
                : f.only.length === 1 && f.only[0] === "featured"
                  ? "المتاجر المتميزة"
                  : "كل المتاجر") + (f.gov ? ` في ${f.gov}` : "");
      const showN = (n) => "اعرض " + (n === 1 ? "متجرًا واحدًا" : n === 2 ? "متجرين" : nStores(n));
      const nStores = (n) =>
        n === 1
          ? "متجر واحد"
          : n === 2
            ? "متجران"
            : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? "متاجر" : n % 100 < 3 ? "متجر" : "متجرًا"}`;
      const ALSO = {
        restaurants: "مطعم اكل وجبات غداء عشاء فطور مندي مشاوي برجر بيتزا شاورما",
        cafes: "مقهى كافيه كوفي قهوة",
        bakery: "مخبز خبز كيك حلا حلوى كعك معجنات",
        honey: "سدر سمر",
        coffee: "قهوة قهوه كوفي",
        spices: "بهار مكسرات زبيب لوز",
        dates: "تمر",
        grocery: "بقالة سوبرماركت مواد غذائية",
        meat: "لحم دجاج",
        fish: "سمك صيد",
        fruits: "خضرة فاكهة",
        catering: "مطبخ وليمة ذبائح مندي",
        homefood: "طبخ منزلي",
        water: "ماء عصير",
        menswear: "ملابس ثياب ثوب رجال شباب قمصان",
        maawiz: "معوز شال جنبية",
        womenswear: "ملابس نساء بنات فساتين فستان",
        abayas: "عباية حجاب",
        kidswear: "ملابس اطفال مواليد",
        shoes: "حذاء جزمة شنطة شنط حقيبة صندل",
        perfume: "عطر بخور عود دهن",
        beauty: "مكياج كريم بشرة ميكب",
        salons: "صالون حلاق كوافير",
        gold: "ذهب مجوهرات خاتم سلسلة",
        silver: "خواتم عقيق",
        watches: "ساعة نظارة",
        tailors: "خياط تفصيل",
        fabrics: "قماش",
        furniture: "كنب كرسي طاولة غرف نوم مفروشات",
        carpets: "سجادة موكيت بطانيات",
        kitchenware: "مطبخ اواني قدور صحون",
        appliances: "ثلاجة غسالة مكيف",
        cleaning: "نظافة رش",
        laundry: "مغسلة غسيل",
        phones: "جوال موبايل هاتف تلفون ايفون سامسونج شاحن سماعة سماعات",
        computers: "لابتوب حاسوب طابعة",
        solar: "الواح شمسي بطارية طاقه",
        generators: "مولد ماطور",
        software: "مبرمج موقع تطبيق",
        cameras: "كاميرا",
        networks: "نت واي فاي راوتر",
        repair: "تصليح صيانه",
        games: "بلايستيشن العاب",
        cards: "شحن رصيد شدات بطاقه",
        contractors: "مقاول بناء بنا",
        materials: "اسمنت حديد",
        decor: "جبس",
        engineering: "مهندس",
        plumbing: "سباك",
        electric: "كهربائي انارة لمبات",
        aluminium: "حداد المنيوم ابواب",
        carpentry: "نجار",
        ac: "مكيف مكيفات ثلاجات",
        paint: "دهان رنج",
        realestate: "عقار اراضي شقة بيت ايجار",
        wells: "بئر مضخة",
        hospitals: "مستشفى",
        clinics: "عيادة دكتور طبيب",
        dental: "سن دكتور تقويم",
        pharmacy: "صيدلية دواء ادوية علاج",
        labs: "مختبر تحليل اشعة",
        optics: "نظارة نظارات عيون",
        herbal: "عطار اعشاب",
        gyms: "جيم نادي رياضة",
        schools: "مدرسة",
        universities: "جامعة",
        institutes: "معهد",
        languages: "انجليزي",
        kindergarten: "روضة حضانة",
        training: "دورة دورات",
        tutors: "مدرس",
        books: "كتب مكتبة دفاتر",
        carsales: "سيارة معرض",
        parts: "قطعة",
        garages: "ورشة ميكانيكي",
        tires: "كفرات كفر زيت",
        rental: "ايجار سيارة",
        motorcycles: "متر دباب",
        transport: "باص تاكسي",
        hotels: "فندق غرفة غرف اقامة",
        apartments: "شقة ايجار",
        agencies: "تذاكر طيران فيزا سياحة",
        umrah: "عمرة حج",
        halls: "صالة اعراس زفاف",
        events: "حفلة كوشة",
        photography: "مصور تصوير",
        flowers: "ورد هدية زهور",
        parks: "منتزه استراحة",
        delivery: "توصيل شحن مندوب طرود",
        marketing: "اعلانات اعلان تسويق",
        printing: "مطبعة كروت",
        design: "مصمم شعار",
        law: "محامي",
        accounting: "محاسب",
        exchange: "صراف حوالة تحويل",
        jobs: "وظيفة وظائف",
        translation: "مترجم",
        toys: "لعبة العاب",
        gifts: "هدية هدايا",
        crafts: "تراث يدوي",
        agriculture: "زراعي شتلات",
        livestock: "غنم ابل",
        pets: "قطط طيور",
        onlineshop: "اونلاين الكتروني متجر",
      };
      let made = -1,
        words = {};
      const names = () => {
        if (made !== listsTurn()) {
          made = listsTurn();
          words = Object.fromEntries(
            Object.entries(ACTS).map(([k, [g, n]]) => [
              k,
              norm(`${n} ${GROUPS[g]?.name ?? ""} ${ALSO[k] ?? ""}`).split(" "),
            ]),
          );
        }
        return words;
      };
      const bare = (w) => (w.length > 4 && w.startsWith("ال") ? w.slice(2) : w);
      const terms = (q) =>
        [
          ...new Set(
            norm(q)
              .split(/[\s،,.%_/\\-]+/)
              .filter((w) => w && !["في", "من", "مع", "عن", "على", "او", "و", "اليمن"].includes(w))
              .map(bare),
          ),
        ].slice(0, 5);
      const named = (w) =>
        w.length < 2 ? [] : Object.keys(names()).filter((k) => names()[k].some((x) => bare(x).startsWith(w)));
      const gap = (a, b) => {
        let r = [...Array(b.length + 1).keys()];
        for (let i = 1; i <= a.length; i++) {
          const n = [i];
          for (let j = 1; j <= b.length; j++)
            n[j] = Math.min(r[j] + 1, n[j - 1] + 1, r[j - 1] + Number(a[i - 1] !== b[j - 1]));
          r = n;
        }
        return r[b.length];
      };
      function fix(q, known) {
        const words = [
          ...new Set(
            [...known, ...GOVS, ...Object.values(ACTS).map((a) => a[1]), ...Object.values(ALSO)].join(" ").split(/\s+/),
          ),
        ]
          .map((x) => [x, bare(norm(x))])
          .filter((x) => x[1].length > 2);
        let hit = false;
        const out = terms(q).map((w) => {
          if (w.length < 3 || words.some((x) => x[1].startsWith(w))) return w;
          const max = w.length > 5 ? 2 : 1,
            [best] = words.map((x) => [x[0], gap(w, x[1])]).sort((a, b) => a[1] - b[1]);
          if (best[1] > max) return w;
          hit = true;
          return best[0];
        });
        return hit ? out.join(" ") : "";
      }
      const actsFor = (q) => {
        const t = terms(q);
        return t.length
          ? Object.keys(ACTS)
              .filter((k) => t.every((w) => named(w).includes(k)))
              .sort(
                (a, b) =>
                  Number(bare(norm(ACTS[b][1])).startsWith(t[0])) - Number(bare(norm(ACTS[a][1])).startsWith(t[0])),
              )
          : [];
      };

      function find(api) {
        const KEY = "wasla-q",
          off = [],
          $ = (s, r = document) => r.querySelector(s);
        const on = (e, f) => {
          document.addEventListener(e, f);
          off.push(() => document.removeEventListener(e, f));
        };
        const read = (f) => parse(new URLSearchParams([...new FormData(f)].map(([k, v]) => [k, String(v)])));
        const past = () => {
          try {
            const v = JSON.parse(localStorage.getItem(KEY) || "[]");
            return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
          } catch {
            return [];
          }
        };
        const keep = (l) => {
          try {
            localStorage.setItem(KEY, JSON.stringify(l.slice(0, 5)));
          } catch {}
        };
        const sheet = () => document.querySelector(".view:not([hidden]) .sheet,body:not(:has(.view)) .sheet");
        let turn = 0,
          wait = 0,
          live = null;
        const close = () => {
          turn++;
          clearTimeout(wait);
          if (!live) return;
          const b = $(".sug", live.form);
          b.hidden = true;
          b.replaceChildren();
          live.setAttribute("aria-expanded", "false");
          live.removeAttribute("aria-activedescendant");
          live = null;
        };
        const el = (tag, cls = "", text = "") => {
          const e = document.createElement(tag);
          if (cls) e.className = cls;
          e.textContent = text;
          return e;
        };
        const icon = (n) => {
          const i = el("span", "si");
          i.innerHTML = `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] ?? ICONS.more}</svg>`;
          return i;
        };
        const mark = (text, q) => {
          const b = el("b"),
            w = q.trim(),
            i = w ? text.indexOf(w) : -1;
          if (i < 0) b.textContent = text;
          else b.append(text.slice(0, i), el("mark", "", w), text.slice(i + w.length));
          return b;
        };
        const row = (href, pic, name, note = "") => {
          const a = el("a"),
            t = el("span", "sx");
          a.href = href;
          a.setAttribute("role", "option");
          t.append(name);
          if (note) t.append(el("small", "", note));
          a.append(pic, t);
          return a;
        };
        const group = (title, items, more) => {
          const g = el("div", "sg"),
            h = el("p", "", title);
          g.setAttribute("role", "group");
          g.setAttribute("aria-label", title);
          if (more) h.append(more);
          g.append(h, ...items);
          return items.length ? [g] : [];
        };
        const show = (i, parts) => {
          const b = $(".sug", i.form);
          live = i;
          b.id = "sug";
          i.setAttribute("aria-controls", "sug");
          b.replaceChildren(...parts);
          b.querySelectorAll("[role=option]").forEach((o, k) => {
            o.id = "so" + k;
          });
          b.hidden = !parts.length;
          i.setAttribute("aria-expanded", String(!!parts.length));
          i.removeAttribute("aria-activedescendant");
        };
        const type = (i, now = 150) => {
          const q = i.value.trim(),
            me = ++turn,
            x = $(".cl", i.form);
          if (x) x.hidden = !i.value;
          clearTimeout(wait);
          if (!q) {
            const del = el("button", "wipe", "مسح");
            del.type = "button";
            return show(i, [
              ...group(
                "عمليات بحثك الأخيرة",
                past().map((p) =>
                  row(api.list(query(parse(new URLSearchParams({ q: p })))), icon("clock"), el("b", "", p)),
                ),
                del,
              ),
              ...group(
                "تصفّح الأقسام",
                Object.entries(GROUPS)
                  .slice(0, 5)
                  .map(([k, g]) => row(api.list("cat=" + k), icon(k), el("b", "", g.name))),
              ),
            ]);
          }
          wait = window.setTimeout(async () => {
            let s;
            try {
              s = await api.suggest(q);
            } catch {
              return;
            }
            if (me !== turn || document.activeElement !== i) return;
            const logo = (id) => {
              if (!id) return icon("store");
              const p = el("img", "si");
              p.src = api.logo(id);
              p.alt = "";
              return p;
            };
            show(i, [
              ...group(
                "الأقسام",
                s.acts.map((a) => row(api.list("cat=" + a.k), icon(a.g), mark(a.n, q), GROUPS[a.g]?.name)),
              ),
              ...group(
                "المتاجر",
                s.stores.map((a) => row(api.store(a.slug), logo(a.logo), mark(a.name, q), a.note)),
              ),
              ...group(
                "المنتجات",
                s.products.map((a) => row(api.store(a.slug), icon("box"), mark(a.name, q), a.note)),
              ),
              row(api.list(query(parse(new URLSearchParams({ q })))), icon("search"), el("b", "", `كل نتائج «${q}»`)),
            ]);
            live.form.querySelector(".sug>a")?.classList.add("every");
          }, now);
        };
        const field = (t) => (t instanceof HTMLInputElement && t.closest(".sb") ? t : null);
        on("input", (e) => {
          const i = field(e.target);
          if (i) type(i);
        });
        on("focusin", (e) => {
          const i = field(e.target);
          if (i) {
            if (i !== live) type(i, 0);
          } else if (live && !e.target.closest(".sb")) close();
        });
        on("keydown", (e) => {
          const i = field(e.target);
          if (!i || i !== live) return;
          if (e.key === "Escape") {
            e.preventDefault();
            return close();
          }
          const o = [...i.form.querySelectorAll(".sug [role=option]")],
            at = o.findIndex((x) => x.id === i.getAttribute("aria-activedescendant"));
          if (e.key === "Enter" && at >= 0) {
            e.preventDefault();
            return o[at].click();
          }
          if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || !o.length) return;
          e.preventDefault();
          const n = (at + (e.key === "ArrowDown" ? 1 : at < 0 ? 0 : -1) + o.length) % o.length;
          o.forEach((x, k) => x.setAttribute("aria-selected", String(k === n)));
          i.setAttribute("aria-activedescendant", o[n].id);
          o[n].scrollIntoView({ block: "nearest" });
        });
        let tick = 0,
          back = null;
        const send = (f) => {
          const s = sheet();
          if (s?.open) s.close();
          api.go(query(f));
        };
        const tally = (f) => {
          const me = ++tick,
            b = $("[data-n]", f);
          setTimeout(async () => {
            if (me !== tick) return;
            try {
              const n = await api.count(read(f));
              if (me === tick) b.textContent = n ? showN(n) : "لا توجد نتائج لهذا الاختيار";
            } catch {
              b.textContent = "اعرض النتائج";
            }
          }, 120);
        };
        const acts = (f, cat) => {
          for (const b of f.querySelectorAll("[data-acts]")) b.hidden = b.dataset.acts !== cat;
          const all = $('[name=act][value=""]', f);
          all.checked = true;
          all.closest("fieldset").hidden = !cat;
        };
        const change = (f, t) => {
          if (sheet()?.open) return tally(f);
          back = t ? { name: t.name, value: t.value, top: sheet()?.scrollTop ?? 0 } : null;
          send(read(f));
        };
        on("change", (e) => {
          const t = e.target,
            f = t.form;
          if (!f?.matches(".flt")) return;
          if (t.name === "cat") acts(f, t.value);
          change(f, t);
        });
        on("submit", (e) => {
          const f = e.target;
          if (!f.matches(".flt,.sb")) return;
          e.preventDefault();
          const v = read(f);
          if (f.matches(".sb")) {
            close();
            document.activeElement?.blur();
            if (v.q.length > 1) keep([v.q, ...past().filter((x) => x !== v.q)]);
          }
          send(v);
        });
        on("click", (e) => {
          const t = e.target,
            o = t.closest("[data-sheet]"),
            s = sheet();
          if (t.closest(".wipe")) {
            keep([]);
            const i = live;
            i.focus();
            return type(i, 0);
          }
          if (t.closest(".cl")) {
            const i = $("input[name=q]", t.closest("form"));
            i.value = "";
            i.focus();
            return type(i, 0);
          }
          if (t.closest(".sug a")) {
            const i = live;
            if (i && t.closest(".every") && i.value.trim().length > 1)
              keep([i.value.trim(), ...past().filter((x) => x !== i.value.trim())]);
            return close();
          }
          if (live && !t.closest(".sb")) close();
          if (o && s) {
            if (getComputedStyle(s).position === "sticky") return;
            s.showModal();
            $(".fh h2", s)?.focus();
            const b = $(".sh", s),
              x = o.dataset.sheet && $("#f-" + o.dataset.sheet, s);
            b.scrollTop = x ? x.offsetTop - b.offsetTop - 8 : 0;
            tally($(".flt", s));
            return;
          }
          if ((s && t === s) || t.closest("[data-x]")) s?.close();
          const r = t.closest("[data-reset]");
          if (r) {
            const f = r.closest("form");
            f.querySelectorAll("input").forEach((i) => {
              if (i.type === "radio") i.checked = !i.value;
              if (i.type === "checkbox") i.checked = false;
            });
            acts(f, "");
            change(f);
          }
        });
        const m = new MutationObserver(() => {
          if (!back || document.activeElement !== document.body) return;
          const s = sheet(),
            i = s && [...s.querySelectorAll("input")].find((x) => x.name === back.name && x.value === back.value);
          if (i) {
            s.scrollTop = back.top;
            i.focus({ preventScroll: true });
            back = null;
          }
        });
        m.observe(document.body, { childList: true, subtree: true });
        off.push(() => m.disconnect(), close);
        return () => off.forEach((f) => f());
      }

      return {
        ACTS,
        GROUPS,
        GOVS,
        ICONS,
        norm,
        parse,
        query,
        chips,
        titleOf,
        nStores,
        showN,
        terms,
        named,
        fix,
        actsFor,
        actsOf,
        DIMS,
        SORTS,
        find,
      };
    })(),
    { ACTS, GROUPS, GOVS, norm } = L;
  const $ = (i) => document.getElementById(i),
    all = $("v-all"),
    grid = all.querySelector(".grid"),
    cards = new Map([...grid.children].map((c) => [c.querySelector("h3 a").hash.slice(3), c])),
    none = document.createElement("div");
  none.className = "none";
  grid.after(none);
  const ic = (n) => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + L.ICONS[n] + "</svg>",
    href = (f) => {
      const x = L.query(f);
      return "#all" + (x === "all=1" ? "" : "?" + x);
    },
    safe = (x) => x.replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt() + ";");
  let cur = L.parse(new URLSearchParams());
  const note = (t, m) => {
    $("nt").textContent = t;
    $("nm").textContent = m;
    $("note").showModal();
  };
  const has = (o, w) =>
    L.named(w).includes(o.c) || norm(o.n + " " + o.d + " " + o.g).includes(w) || o.p.some((x) => norm(x).includes(w));
  const hits = (f) => {
    const t = L.terms(f.q);
    return STORES.filter(
      (o) =>
        (!f.cat || (f.cat === "online" ? o.online : ACTS[o.c][0] === f.cat)) &&
        (!f.act || o.c === f.act) &&
        (!f.gov || o.g === f.gov) &&
        o.off >= f.off &&
        (!f.rate || o.rate >= f.rate) &&
        f.only.every((k) => o[k]) &&
        t.every((w) => has(o, w)),
    ).sort((a, b) =>
      f.sort === "off"
        ? b.off - a.off || b.at - a.at
        : f.sort === "rate"
          ? (b.rate ?? 0) - (a.rate ?? 0) || b.at - a.at
          : f.sort === "new"
            ? b.at - a.at
            : (!!f.gov && (b.g === f.gov) - (a.g === f.gov)) ||
              (t[0] && norm(b.n).includes(t[0]) - norm(a.n).includes(t[0])) ||
              Number(!!b.live)-Number(!!a.live) || b.featured - a.featured ||
              b.at - a.at,
    );
  };
  const render = (f) => {
    cur = f;
    const r = hits(f),
      on = L.chips(f),
      set = new Set(on.map((c) => c.key)),
      A = (s) => all.querySelector(s),
      here = r.filter((o) => o.g === f.gov).length,
      title = L.titleOf(f),
      N = L.nStores;
    for (const c of cards.values()) c.hidden = true;
    for (const o of r) {
      const c = cards.get(o.s);
      c.hidden = false;
      grid.append(c);
    }
    A(".ttl b").textContent = A(".head h1").textContent = title;
    A(".head p").textContent = !r.length
      ? "لا توجد نتائج"
      : f.gov && here < r.length
        ? here
          ? N(here) + " في " + f.gov + "، و" + (r.length - here) + " تخدمها من محافظات أخرى"
          : N(r.length) + " تخدم " + f.gov + " من محافظات أخرى"
        : N(r.length);
    A(".fbar").innerHTML =
      '<button type="button" class="fb main" data-sheet="">' +
      ic("sliders") +
      "الفلاتر" +
      (on.length ? "<b>" + on.length + "</b>" : "") +
      "</button>" +
      on
        .map(
          (c) =>
            '<span class="fb on"><button type="button" data-sheet="' +
            c.key +
            '">' +
            c.label +
            '</button><a href="' +
            href(c.off).replace(/&/g, "&amp;") +
            '" aria-label="أزل فلتر ' +
            c.label +
            '">' +
            ic("x") +
            "</a></span>",
        )
        .join("") +
      Object.entries(L.DIMS)
        .filter((d) => !set.has(d[0]))
        .map((d) => '<button type="button" class="fb" data-sheet="' + d[0] + '">' + d[1] + ic("down") + "</button>")
        .join("");
    A(".acts2")?.remove();
    const la = f.cat
      ? L.actsOf(f.cat).filter((k) => STORES.some((o) => o.c === k && (f.cat !== "online" || o.online)))
      : [];
    if (la.length > 1) {
      const d = document.createElement("div");
      d.className = "acts2";
      d.innerHTML = ["", ...la]
        .map(
          (k) =>
            "<a" +
            (k === f.act ? ' aria-current="true"' : "") +
            ' href="' +
            href({ ...f, act: k }).replace(/&/g, "&amp;") +
            '">' +
            (k ? ACTS[k][1] : "الكل") +
            "</a>",
        )
        .join("");
      A(".fbar").after(d);
    }
    const S = A(".flt"),
      sb = A(".sb");
    for (const x of [S, sb]) x.querySelectorAll("input[type=hidden]").forEach((i) => i.remove());
    const hid = (x, k, v) => {
      const i = document.createElement("input");
      i.type = "hidden";
      i.name = k;
      i.value = v;
      x.prepend(i);
    };
    if (f.q) hid(S, "q", f.q);
    for (const [k, v] of new URLSearchParams(L.query({ ...f, q: "" }))) hid(sb, k, v);
    sb.elements.q.value = f.q;
    sb.querySelector(".cl").hidden = !f.q;
    all.querySelector(".sort select").value = f.sort;
    all.querySelector(".sort b").textContent = L.SORTS[f.sort];
    S.querySelectorAll("[data-acts]").forEach((b) => {
      b.hidden = b.dataset.acts !== f.cat;
    });
    $("f-act").hidden = !f.cat;
    S.querySelectorAll("input[type=radio],input[type=checkbox]").forEach((i) => {
      const g = i.closest("[data-acts]");
      i.checked =
        i.type === "checkbox" ? f.only.includes(i.value) : i.value === String(f[i.name] || "") && (!g || !g.hidden);
    });
    S.querySelector("[data-n]").textContent = L.showN(r.length);
    none.hidden = !!r.length;
    if (!r.length) {
      const x = f.q
          ? L.fix(
              f.q,
              STORES.flatMap((o) => [o.n, o.d, ...o.p]),
            )
          : "",
        d = x && hits({ ...f, q: x }).length ? x : "";
      none.innerHTML =
        ic("search") +
        "<h2>" +
        (f.q ? "لا توجد نتائج لـ«" + safe(f.q) + "»" : "لا يوجد مثال بهذه الفلاتر") +
        "</h2><p>" +
        (d
          ? 'هل تقصد <a href="' + href({ ...f, q: d }).replace(/&/g, "&amp;") + '">' + safe(d) + "</a>؟"
          : on.length
            ? "خفّف الفلاتر، أو جرّب كلمة أخرى."
            : "جرّب كلمة أقصر أو اسم النشاط، مثل «عطور».") +
        '</p><div class="acts">' +
        (f.q && on.length ? '<a class="btn" href="#all?q=' + encodeURIComponent(f.q) + '">ابحث بدون فلاتر</a>' : "") +
        '<a class="btn line2" href="#all">اعرض كل المتاجر</a></div>';
    }
  };
  L.find({
    suggest: async (q) => {
      await Promise.race([directoryReady,new Promise(done=>setTimeout(done,1200))]);
      const t = L.terms(q),
        every = (x) => t.every((w) => norm(x).includes(w));
      return {
        acts: L.actsFor(q)
          .filter((k) => STORES.some((o) => o.c === k))
          .slice(0, 4)
          .map((k) => ({ k, g: ACTS[k][0], n: ACTS[k][1] })),
        stores: STORES.filter((o) => every(o.n + " " + o.g))
          .sort((a, b) => norm(b.n).includes(t[0]) - norm(a.n).includes(t[0]))
          .slice(0, 5)
          .map((o) => ({ slug: o.s, name: o.n, note: o.live ? o.g+" • "+o.d : o.g + "، خصم " + o.off + "%", logo: o.logo })),
        products: STORES.flatMap((o) =>
          o.p
            .filter((x) => every(x + " " + o.n) && norm(x).includes(t[0]))
            .map((x) => ({ slug: o.s, name: x, note: o.n })),
        ).slice(0, 4),
      };
    },
    count: async (f) => hits(f).length,
    go: (x) => {
      const h = "#all" + (x === "all=1" ? "" : "?" + x);
      if (location.hash === h) render(L.parse(new URLSearchParams(x)));
      else location.hash = h;
    },
    logo: (x) => x,
    store: (x) => x.startsWith("live-") ? storeURL(x) : "#s-" + x,
    list: (x) => "#all?" + x,
  });
  const DEFAULT_BANK_ACCOUNTS = {
    beneficiary: "مستفيد تجريبي",
    karimi_sar: "DEMO",
    karimi_yer: "DEMO",
    qutaibi_sar: "DEMO",
    qutaibi_yer: "DEMO",
  };
  const getBankAccounts = () => {
    try {
      return { ...DEFAULT_BANK_ACCOUNTS, ...JSON.parse(localStorage.getItem("wasla-bank-accounts") || "{}") };
    } catch {
      return { ...DEFAULT_BANK_ACCOUNTS };
    }
  };
  const updatePaymentAccount = () => {
    const form = document.querySelector(".payment-proof-form");
    if (!form) return;
    const accounts = getBankAccounts();
    const bank = form.elements.bank.value;
    const currency = form.elements.currency.value;
    const key = bank === "karimi" ? `karimi_${currency.toLowerCase()}` : `qutaibi_${currency.toLowerCase()}`;
    const number = accounts[key] || "";
    document.querySelector("#payment-bank-logo").textContent = bank === "karimi" ? "بنك الكريمي" : "بنك القطيبي";
    document.querySelector("#payment-account-number").textContent = number;
  };
  const openPayment = (requestType, requestId, amount) => {
    const dialog = $("payment-dialog");
    if (!dialog) return;
    const form = dialog.querySelector(".payment-proof-form");
    form.elements.requestType.value = requestType;
    form.elements.requestId.value = requestId;
    document.querySelector("#payment-amount").textContent = amount;
    updatePaymentAccount();
    dialog.showModal();
  };
  document.querySelector(".payment-proof-form")?.addEventListener("change", (event) => {
    if (event.target.matches('[name="bank"],[name="currency"]')) updatePaymentAccount();
  });
  const savePaymentAccountsFromSettings = (form) => {
    const accounts = {
      beneficiary: "مستفيد تجريبي",
      karimi_sar: form.elements.karimi_sar.value.trim(),
      karimi_yer: form.elements.karimi_yer.value.trim(),
      qutaibi_sar: form.elements.qutaibi_sar.value.trim(),
      qutaibi_yer: form.elements.qutaibi_yer.value.trim(),
    };
    localStorage.setItem("wasla-bank-accounts", JSON.stringify(accounts));
  };
  const loadPaymentAccountsToSettings = () => {
    const form = document.querySelector(".bank-settings")?.closest("form");
    if (!form) return;
    const accounts = getBankAccounts();
    for (const key of ["karimi_sar", "karimi_yer", "qutaibi_sar", "qutaibi_yer"])
      if (form.elements[key]) form.elements[key].value = accounts[key];
  };
  const renderPaymentApprovals = () => {
    const box = $("payment-approval-list");
    if (!box) return;
    let payments = [];
    try {
      payments = JSON.parse(localStorage.getItem("wasla-payments") || "[]");
    } catch {}
    const pending = payments.filter((payment) => payment.status !== "معتمد");
    box.replaceChildren(...pending.map((payment) =>
      (() => {
        const row = document.createElement("article");
        row.className = "payment-approval-row";
        row.innerHTML =
          "<div><b>" + safe(payment.requestType) + "</b><small>" + safe(payment.amount) + " • " + safe(payment.bankName) + " • " + safe(payment.currency) + "</small><p>رقم العملية: " + safe(payment.operation) + "</p><p>السند: " + safe(payment.proofName || "غير مرفق") + "</p></div>" +
          '<button type="button" class="btn" data-approve-payment="' + payment.id + '">اعتماد الدفع وتفعيل الاشتراك</button>';
        return row;
      })(),
    ));
  };
  const renderSnapshotStatus = () => {
    const box = $("snapshot-dashboard-status");
    if (!box) return;
    let listings = [];
    try {
      listings = JSON.parse(localStorage.getItem("wasla-snapshot-listings") || "[]");
    } catch {}
    box.replaceChildren(...listings.map((listing) =>
      (() => {
        const row = document.createElement("article");
        row.className = "snapshot-request";
        row.innerHTML =
          "<b>" + safe(listing.title) + "</b>" +
          "<small>" + safe(listing.gov) + " • " + safe(listing.price) + "</small>" +
          "<p>" + safe(listing.description || "") + "</p>" +
          '<span class="st ' + (listing.status === "معتمد" ? "st-approved" : "st-new") + '">' +
          safe(listing.status) + "</span>";
        return row;
      })(),
    ));
  };
  const snapshotExtraFields = {
    cars: '<div class="pair"><label>الماركة<input name="brand" placeholder="مثال: تويوتا"></label><label>الموديل<input name="model" placeholder="مثال: كامري"></label></div><div class="pair"><label>سنة الصنع<input name="year" inputmode="numeric"></label><label>الممشى<input name="mileage" placeholder="مثال: 80 ألف كم"></label></div>',
    realestate: '<div class="pair"><label>نوع العقار<select name="propertyType"><option>شقة</option><option>فيلا</option><option>أرض</option><option>مبنى تجاري</option></select></label><label>الغرض<select name="dealType"><option>بيع</option><option>إيجار</option></select></label></div><label>مساحة العقار<input name="area" placeholder="مثال: 180 متر مربع"></label>',
    electronics: '<div class="pair"><label>الماركة<input name="brand" placeholder="مثال: آيفون"></label><label>الموديل<input name="model" placeholder="مثال: 15 برو ماكس"></label></div><label>حالة الجهاز<select name="condition"><option>جديد</option><option>مستعمل بحالة ممتازة</option><option>مستعمل بحالة جيدة</option><option>مستعمل بحالة مقبولة</option></select></label>',
    furniture: '<label>نوع الأثاث<input name="brand" placeholder="مثال: طقم كنب"></label><label>الحالة<select name="condition"><option>جديد</option><option>مستعمل بحالة ممتازة</option><option>مستعمل بحالة جيدة</option><option>مستعمل بحالة مقبولة</option></select></label>',
    equipment: '<div class="pair"><label>الماركة<input name="brand"></label><label>الموديل<input name="model"></label></div><label>حالة الجهاز<select name="condition"><option>جديد</option><option>مستعمل</option></select></label>',
    projects: '<label>نوع النشاط أو المشروع<input name="brand"></label><label>الموقع والتفاصيل<textarea name="description" rows="3" maxlength="300"></textarea></label>',
  };
  const updateSnapshotExtraFields = (category) => {
    const box = document.querySelector("#snapshot-extra-fields");
    if (!box) return;
    box.innerHTML = snapshotExtraFields[category] || "";
  };
  const snapshotCategorySelect = document.querySelector("#snapshot-category-select");
  snapshotCategorySelect?.addEventListener("change", () => updateSnapshotExtraFields(snapshotCategorySelect.value));
  updateSnapshotExtraFields(snapshotCategorySelect?.value || "electronics");
  const snapshotDefaults = [
    { id: "demo-iphone", title: "آيفون 15 برو ماكس", price: "2400 ريال سعودي", numericPrice: 2400, gov: "عدن", condition: "مستعمل بحالة ممتازة", category: "electronics", categoryLabel: "الإلكترونيات", image: "img/68.webp", description: "256GB، اللون طبيعي التيتانيوم، مع العلبة الأصلية.", age: "منذ ساعتين" },
    { id: "demo-sofa", title: "طقم كنب حديث", price: "850 ريال سعودي", numericPrice: 850, gov: "عدن", condition: "مستعمل", category: "furniture", categoryLabel: "الأثاث", image: "img/51.webp", description: "طقم كنب نظيف وحالته جيدة، مناسب للمجلس.", age: "اليوم" },
    { id: "demo-car", title: "تويوتا كامري 2022", price: "58000 ريال سعودي", numericPrice: 58000, gov: "صنعاء", condition: "مستعمل بحالة ممتازة", category: "cars", categoryLabel: "السيارات", image: "img/54.webp", description: "كامري بحالة ممتازة، صيانة دورية وكل الأوراق مكتملة.", age: "منذ 3 ساعات" },
    { id: "demo-home", title: "شقة للبيع في منطقة هادئة", price: "42000 ريال سعودي", numericPrice: 42000, gov: "عدن", condition: "جديد", category: "realestate", categoryLabel: "العقارات", image: "img/10.webp", description: "شقة واسعة بموقع مناسب، مطلة وقريبة من الخدمات.", age: "اليوم" },
  ];
  let snapshotCategory = "";
  const renderSnapshotGrid = (category = snapshotCategory) => {
    snapshotCategory = category;
    const grid = $("snapshot-grid");
    if (!grid) return;
    const query = document.querySelector("#snapshot-search-input")?.value.trim();
    const city = document.querySelector("#snapshot-city-filter")?.value || "";
    const priceLimit = Number(document.querySelector("#snapshot-price-filter")?.value || 0);
    const condition = document.querySelector("#snapshot-condition-filter")?.value || "";
    let listings = [];
    try {
      listings = JSON.parse(localStorage.getItem("wasla-snapshot-listings") || "[]");
    } catch {}
    const approved = listings.filter((listing) => listing.status === "معتمد");
    const merged = [...approved, ...snapshotDefaults].filter((listing) => {
      if (snapshotCategory && listing.category !== snapshotCategory) return false;
      if (city && listing.gov !== city) return false;
      if (priceLimit && (listing.numericPrice || 0) >= priceLimit) return false;
      if (condition && listing.condition !== condition) return false;
      if (query && !(`${listing.title} ${listing.description || ""} ${listing.categoryLabel || ""}`).toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
    grid.replaceChildren(...merged.map((listing) =>
      (() => {
        const card = document.createElement("article");
        card.className = "snapshot-listing-card";
        card.dataset.snapshotDetail = listing.id;
        card.innerHTML =
          '<div class="snapshot-listing-image"><img src="' + safe(listing.image || "img/68.webp") + '" alt=""><button type="button" class="snapshot-favorite" data-snapshot-favorite="' + safe(listing.id) + '" aria-label="أضف إلى المفضلة"><svg class="ic" viewBox="0 0 24 24"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path></svg></button></div>' +
          '<div class="snapshot-listing-body"><small>' + safe(listing.categoryLabel || "إلكترونيات") + '</small>' +
          "<h3>" + safe(listing.title) + "</h3>" +
          '<b class="snapshot-price">' + safe(listing.price) + "</b>" +
          "<p>" + safe(listing.gov) + " • " + safe(listing.age || "اليوم") + "</p>" +
          "<p>" + safe(listing.condition || "جديد") + "</p></div>";
        return card;
      })(),
    ));
  };
  const renderApprovedSnapshots = () => {
    const box = $("snapshot-home-list");
    if (!box) return;
    let listings = [];
    try {
      listings = JSON.parse(localStorage.getItem("wasla-snapshot-listings") || "[]");
    } catch {}
    const now = Date.now();
    const approved = listings.filter((listing) =>
      listing.status === "معتمد" &&
      (!listing.expiresAt || new Date(listing.expiresAt).getTime() > now),
    );
    const latest = [...approved, ...snapshotDefaults].slice(0, 6);
    box.replaceChildren(...latest.map((listing) =>
      (() => {
        const card = document.createElement("article");
        card.className = "card snapshot-approved-card";
        card.dataset.snapshotDetail = listing.id;
        card.innerHTML =
          '<div class="pic"><img src="' + safe(listing.image || "img/68.webp") + '" alt="" loading="lazy"><button type="button" class="snapshot-favorite" data-snapshot-favorite="' + safe(listing.id) + '" aria-label="أضف إلى المفضلة"><svg class="ic" viewBox="0 0 24 24"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path></svg></button></div>' +
          "<h3>" + safe(listing.title) + "</h3>" +
          '<b class="snapshot-home-price">' + safe(listing.price) + "</b>" +
          "<p>" + safe(listing.gov) + " • " + safe(listing.age || "اليوم") + " • " + safe(listing.condition || "جديد") + "</p>";
        return card;
      })(),
    ));
  };
  const renderSnapshotAdmin = () => {
    const panel = $("snapshot-admin-panel");
    const box = $("snapshot-admin-list");
    if (!panel || !box) return;
    let listings = [];
    try {
      listings = JSON.parse(localStorage.getItem("wasla-snapshot-listings") || "[]");
    } catch {}
    const pending = listings.filter((listing) => listing.status !== "معتمد");
    panel.hidden = !pending.length;
    box.replaceChildren(...pending.map((listing) =>
      (() => {
        const row = document.createElement("article");
        row.className = "snapshot-request";
        row.innerHTML =
          "<b>" + safe(listing.title) + "</b>" +
          "<small>" + safe(listing.gov) + " • " + safe(listing.price) + "</small>" +
          "<p>" + safe(listing.description || "") + "</p>" +
          '<button type="button" class="btn" data-approve-snapshot="' + listing.id + '">اعتماد اللقطة</button>';
        return row;
      })(),
    ));
  };
  const route = () => {
    let h = location.hash.slice(1),
      v = h || "home",
      at = "";
    if (h === "snapshots") v = "snapshots";
    if (h === "snapshot-plans") {
      v = "plans";
      at = "snapshot-plans";
    }
    if (h === "faq") {
      v = "plans";
      at = h;
    }
    if (h === "areas") {
      v = "home";
      at = h;
    }
    if (/^all(\?|$)/.test(h)) v = "all";
    if (!$("v-" + v)) v = "home";
    document.querySelectorAll("dialog[open]").forEach((d) => d.close());
    document.querySelectorAll(".view").forEach((m) => {
      m.hidden = m.id !== "v-" + v;
    });
    if (v === "all") {
      const same = !all.hidden && route.on;
      render(L.parse(new URLSearchParams(h.split("?")[1] ?? "")));
      route.on = true;
      if (same && matchMedia("(min-width:941px)").matches) return;
    } else route.on = false;
    if (v === "favorites") favs();
    if (v === "dashboard") renderSnapshotStatus();
    if (/^admin/.test(v)) renderSnapshotAdmin();
    if (/^admin/.test(v)) renderPaymentApprovals();
    if (v === "admin-settings") loadPaymentAccountsToSettings();
    if (v === "home") renderApprovedSnapshots();
    if (v === "snapshots") renderSnapshotGrid();
    dispatchEvent(new Event("storage"));
    const role =
      v === "dashboard" || v === "k-live"
        ? "#dashboard"
        : v === "k-new"
          ? "#k-new"
          : /^(admin|r-|c-)/.test(v)
            ? "#admin"
            : "#home";
    document.querySelectorAll(".demo a").forEach((a) => a.toggleAttribute("aria-current", a.hash === role));
    if (at) $(at).scrollIntoView();
    else scrollTo({ top: 0, behavior: "instant" });
  };
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    if (f.matches(".sb,.flt")) return;
    if (f.matches(".payment-proof-form")) {
      const data = new FormData(f);
      const bank = data.get("bank");
      const accounts = getBankAccounts();
      const bankName = bank === "karimi" ? "بنك الكريمي" : "بنك القطيبي";
      const payment = {
        id: String(Date.now()),
        requestType: data.get("requestType") || "اشتراك",
        requestId: data.get("requestId") || "",
        proofName: typeof data.get("proof") === "object" && data.get("proof")?.name ? data.get("proof").name : "",
        amount: document.querySelector("#payment-amount").textContent,
        bank,
        bankName,
        currency: data.get("currency") === "YER" ? "ريال يمني" : "ريال سعودي",
        account: bank === "karimi"
          ? accounts[data.get("currency") === "YER" ? "karimi_yer" : "karimi_sar"]
          : accounts[data.get("currency") === "YER" ? "qutaibi_yer" : "qutaibi_sar"],
        operation: String(data.get("operation") || "").trim(),
        status: "قيد المراجعة",
        createdAt: new Date().toISOString(),
      };
      const payments = JSON.parse(localStorage.getItem("wasla-payments") || "[]");
      payments.unshift(payment);
      localStorage.setItem("wasla-payments", JSON.stringify(payments));
      if (payment.requestType === "لقطة") {
        const draft = JSON.parse(localStorage.getItem("wasla-snapshot-draft") || "null");
        if (draft) {
          draft.status = "قيد المراجعة";
          draft.paymentId = payment.id;
          const listings = JSON.parse(localStorage.getItem("wasla-snapshot-listings") || "[]");
          listings.unshift(draft);
          localStorage.setItem("wasla-snapshot-listings", JSON.stringify(listings));
          localStorage.removeItem("wasla-snapshot-draft");
        }
      }
      f.closest("dialog")?.close();
      renderPaymentApprovals();
      note("تم إرسال إثبات الدفع", "طلبك بقي قيد المراجعة حتى اعتماد الإدارة وتفعيل الاشتراك أو ظهور اللقطة.");
      return;
    }
    if (f.closest(".view")?.id === "v-admin-settings" && f.querySelector(".bank-settings")) {
      savePaymentAccountsFromSettings(f);
      note("تم حفظ الحسابات البنكية", "تستخدم الصفحة معلومات الحسابات البنكية المعدلة مباشرة.");
      return;
    }
    if (f.matches(".snapshot-listing-form")) {
      const data = new FormData(f);
      const images = data.getAll("images").filter((image) => typeof image !== "string" && image?.size);
      if (images.length > 8) {
        note("عدد الصور كبير", "يمكنك رفع 8 صور كحد أقصى للإعلان.");
        return;
      }
      const categoryLabels = { cars:"السيارات", realestate:"العقارات", electronics:"الإلكترونيات", furniture:"الأثاث", equipment:"معدات وأجهزة", projects:"مشاريع للبيع", fashion:"الأزياء", other:"أخرى" };
      const listing = {
        id: String(Date.now()),
        title: String(data.get("title") || "").trim(),
        price: String(data.get("price") || "").trim(),
        numericPrice: Number(String(data.get("price") || "").replace(/[^0-9.]/g, "")) || 0,
        gov: String(data.get("gov") || "").trim(),
        wa: String(data.get("wa") || "").trim(),
        description: String(data.get("description") || "").trim(),
        category: String(data.get("category") || "other").trim(),
        categoryLabel: categoryLabels[String(data.get("category") || "other").trim()] || "أخرى",
        negotiable: !!data.get("negotiable"),
        condition: String(data.get("condition") || "").trim(),
        brand: String(data.get("brand") || "").trim(),
        model: String(data.get("model") || "").trim(),
        year: String(data.get("year") || "").trim(),
        mileage: String(data.get("mileage") || "").trim(),
        propertyType: String(data.get("propertyType") || "").trim(),
        area: String(data.get("area") || "").trim(),
        dealType: String(data.get("dealType") || "").trim(),
        paid: true,
        status: "قيد المراجعة",
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("wasla-snapshot-draft", JSON.stringify(listing));
      f.reset();
      renderSnapshotStatus();
      openPayment("لقطة", listing.id, "10 ريال سعودي");
      return;
    }
    if (f.closest(".view")?.id === "v-join") {
      const data = new FormData(f);
      const plan = f.elements.plan?.value || "listing";
      const amount = plan === "products" ? "100 دولار سنويًا" : plan === "online-store" ? "150 دولار سنويًا" : "50 دولار سنويًا";
      const request = {
        id: "1004",
        name: data.get("name") || data.get("contact") || "متجر جديد",
        category: f.elements.category?.selectedOptions[0]?.textContent || "",
        gov: f.elements.gov?.value || "",
        plan,
        status: "بانتظار الدفع والمراجعة",
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("wasla-demo-last-request", JSON.stringify(request));
      openPayment("اشتراك المتجر", request.id, amount);
      return;
    }
    {
      const v = f.closest(".view").id,
        b = e.submitter?.textContent ?? "";
      f.closest("dialog")?.close();
      note(
        ...(/أرسل التقييم/.test(b)
          ? ["وصل تقييمك", "في الموقع الفعلي تراجعه الإدارة ثم يظهر في صفحة المتجر."]
          : v === "v-join"
            ? ["وصل طلبك", "في الموقع الفعلي يظهر الطلب للإدارة مباشرة، ويصلها رقم الواتساب للتواصل."]
            : v === "v-k-new"
              ? ["تم توقيع العقد", "في الموقع الفعلي يُنشر المتجر الآن، ويدخل صاحبه إلى صفحة «متجري»."]
              : /اقبل|أصدر/.test(b)
                ? ["صدر العقد", "في الموقع الفعلي تحصل على رابط التوقيع، وترسله للعميل بضغطة واتساب."]
                : ["هذه الشاشة للعرض", "في الموقع الفعلي يُحفظ ما تكتبه هنا مباشرة."]),
      );
    }
  });
  document.addEventListener("click", (e) => {
    const t = e.target,
      o = t.closest("[data-open]"),
      a = t.closest("a"),
      cd = t.closest("[data-code]");
    if (t.closest("[data-copy-account]")) {
      navigator.clipboard?.writeText(document.querySelector("#payment-account-number").textContent);
      note("تم نسخ رقم الحساب", document.querySelector("#payment-account-number").textContent);
      return;
    }
    if (t.closest("[data-copy-amount]")) {
      navigator.clipboard?.writeText(document.querySelector("#payment-amount").textContent);
      note("تم نسخ المبلغ", document.querySelector("#payment-amount").textContent);
      return;
    }
    const approvePayment = t.closest("[data-approve-payment]");
    if (approvePayment) {
      const payments = JSON.parse(localStorage.getItem("wasla-payments") || "[]");
      const payment = payments.find((item) => item.id === approvePayment.dataset.approvePayment);
      if (payment) {
        payment.status = "معتمد";
        payment.approvedAt = new Date().toISOString();
        localStorage.setItem("wasla-payments", JSON.stringify(payments));
        renderPaymentApprovals();
        note("تم اعتماد الدفع", "تم تفعيل الاشتراك أو ظهور اللقطة حسب طلب العميل.");
      }
      return;
    }
    const snapshotCategoryButton = t.closest("[data-snapshot-category]");
    if (snapshotCategoryButton) {
      document.querySelectorAll("[data-snapshot-category]").forEach((button) => button.classList.remove("is-active"));
      snapshotCategoryButton.classList.add("is-active");
      renderSnapshotGrid(snapshotCategoryButton.dataset.snapshotCategory);
      return;
    }
    const snapshotFavorite = t.closest("[data-snapshot-favorite]");
    if (snapshotFavorite) {
      snapshotFavorite.classList.toggle("is-active");
      snapshotFavorite.setAttribute("aria-pressed", String(snapshotFavorite.classList.contains("is-active")));
      return;
    }
    const snapshotDetailCard = t.closest("[data-snapshot-detail]");
    if (snapshotDetailCard) {
      e.preventDefault();
      const id = snapshotDetailCard.dataset.snapshotDetail;
      const listing = [...snapshotDefaults, ...(() => {
        try { return JSON.parse(localStorage.getItem("wasla-snapshot-listings") || "[]"); } catch { return []; }
      })()].find((item) => item.id === id);
      if (listing) {
        $("snapshot-detail-title").textContent = listing.title;
        const content = document.querySelector(".snapshot-detail-content");
        content.innerHTML =
          '<img src="' + safe(listing.image || "img/68.webp") + '" alt=""><b class="snapshot-price">' + safe(listing.price) + '</b>' +
          '<p>' + safe(listing.description || "تفاصيل الإعلان") + '</p>' +
          '<dl><dt>المحافظة</dt><dd>' + safe(listing.gov || "عدن") + '</dd>' +
          '<dt>الحالة</dt><dd>' + safe(listing.condition || "جديد") + '</dd></dl>';
        const wa = document.querySelector(".snapshot-detail-wa");
        wa.href = "https://wa.me/" + (listing.wa || "967700000000").replace(/[^0-9]/g, "");
        $("snapshot-detail").showModal();
      }
      return;
    }
    const approveSnapshot = t.closest("[data-approve-snapshot]");
    if (approveSnapshot) {
      const listings = JSON.parse(localStorage.getItem("wasla-snapshot-listings") || "[]");
      const listing = listings.find((item) => item.id === approveSnapshot.dataset.approveSnapshot);
      if (listing) {
        listing.status = "معتمد";
        listing.approvedAt = new Date().toISOString();
        listing.expiresAt = new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString();
        localStorage.setItem("wasla-snapshot-listings", JSON.stringify(listings));
        renderSnapshotAdmin();
        renderSnapshotStatus();
        renderApprovedSnapshots();
        note("تم اعتماد اللقطة", "ستظهر اللقطة لمدة 10 أيام اعتبارًا من تاريخ الاعتماد.");
      }
      return;
    }
    if (cd) {
      navigator.clipboard?.writeText(cd.dataset.code).catch(() => {});
      const l = cd.querySelector("span");
      l.textContent = "نُسخ";
      return setTimeout(() => {
        l.textContent = "نسخ";
      }, 2000);
    }
    if (o) return $(o.dataset.open).showModal();
    if (t.closest("[data-close]") || t.tagName === "DIALOG") return t.closest("dialog").close();
    if (t.closest("button.ghost")?.textContent.includes("اطبع"))
      return note("الطباعة", "في الموقع الفعلي يُطبع العقد أو يُحفظ PDF.");
    if (t.closest(".share"))
      return note(
        "رابط الصفحة",
        "https://wasla.example/" + (location.hash.startsWith("#n-") ? "news/" : "s/") + location.hash.slice(3),
      );
    if (a?.hash === "#soon") {
      e.preventDefault();
      return note("غير متاح في العرض", "هذه الصفحة تعمل في الموقع الفعلي.");
    }
    if (a && /^https:\/\/wa\.me\//.test(a.href)) {
      e.preventDefault();
      const m = new URL(a.href).searchParams.get("text");
      note("يفتح واتساب المتجر بهذه الرسالة", m || "محادثة مباشرة مع الرقم.");
    } else if (a && /\.example(\/|$)/.test(a.href)) {
      e.preventDefault();
      note("ينتقل الزبون إلى صفحة المتجر", decodeURI(a.href));
    }
    if (t.closest("button.ghost") && t.closest("aside,.acts") && !t.closest("form"))
      note(
        "رابط صفحة المتجر",
        "https://wasla.example/s/" + (location.hash.startsWith("#s-") ? location.hash.slice(3) : "darmalak"),
      );
  });
  const fav = $("v-favorites"),
    fbox = fav.querySelector(".none"),
    fgrid = document.createElement("div");
  fgrid.className = "grid";
  fbox.after(fgrid);
  const favs = () => {
    let s = [];
    try {
      s = JSON.parse(localStorage.getItem("wasla-fav") || "[]");
    } catch {}
    const c = s
      .map((x) => cards.get(x))
      .filter(Boolean)
      .map((e) => {
        const k = e.cloneNode(true);
        k.hidden = false;
        return k;
      });
    fgrid.replaceChildren(...c);
    fbox.hidden = !!c.length;
  };
  addEventListener("fav", () => {
    if (!fav.hidden) favs();
  });
  const gp = document.querySelector("#v-home .govpick select"),
    near = gp.closest(".strip").querySelector(".track");
  gp.addEventListener("change", () => {
    const g = gp.value;
    near.replaceChildren(
      ...[...STORES]
        .filter((o) => !g || o.g === g)
        .sort((a, b) => (b.g === g) - (a.g === g) || 0)
        .slice(0, 10)
        .map((o) => {
          const k = cards.get(o.s).cloneNode(true);
          k.hidden = false;
          return k;
        }),
    );
    near.scrollTo({ left: 0 });
    gp.closest(".head")
      .querySelector("a")
      .setAttribute("href", g ? "#all?gov=" + encodeURIComponent(g) : "#all");
  });
  document.querySelector("#snapshot-search-button")?.addEventListener("click", () => renderSnapshotGrid());
  document.querySelector("#snapshot-search-input")?.addEventListener("input", () => renderSnapshotGrid());
  for (const id of ["snapshot-city-filter", "snapshot-price-filter", "snapshot-condition-filter"]) {
    document.querySelector("#" + id)?.addEventListener("change", () => renderSnapshotGrid());
  }

  const directoryURL = 'merchant.html?view=stores';
  const storeURL = s => directoryURL+'&store='+encodeURIComponent(s.slice(5));
  function liveCard(o) {
    const card=document.createElement('article');
    card.className='card live-card';
    card.innerHTML='<div class="pic"><span class="where"></span></div><h3><a></a></h3><p></p>';
    const pic=card.querySelector('.pic');
    if(o.logo){
      const img=new Image();
      img.alt=''; img.loading='lazy'; img.src=o.logo;
      pic.prepend(img);
    } else {
      pic.insertAdjacentHTML('afterbegin',ic('box'));
    }
    const heart=document.querySelector('.card .pic button.heart[data-fav]').cloneNode(true);
    heart.dataset.fav=o.s;
    heart.classList.remove('pop');
    heart.setAttribute('aria-label','المفضلة: '+o.n);
    heart.setAttribute('aria-pressed','false');
    pic.insertBefore(heart,pic.lastElementChild);
    const where=pic.querySelector('.where');
    where.textContent=o.g;
    where.hidden=!o.g;
    const link=card.querySelector('h3 a');
    link.href=storeURL(o.s);
    link.textContent=o.n;
    const tags=document.createElement('span');
    tags.className='tags';
    if(o.featured){
      const tag=document.createElement('span');
      tag.className='hot';tag.textContent='متميز';tags.append(tag);
    }
    if(o.off>0){
      const tag=document.createElement('span');
      tag.textContent='خصم '+o.off+'%';tags.append(tag);
    }
    if(tags.childElementCount)pic.insertBefore(tags,heart);
    const info=card.querySelector('p');
    if(o.rate!=null){
      const rating=document.querySelector('.card .rt').cloneNode(true);
      rating.replaceChildren(rating.querySelector('svg'),rating.querySelector('.sr'),o.rate.toFixed(1));
      info.append(rating);
    }
    info.append(o.d);
    if(o.until||o.verified){
      const last=document.createElement('div');
      last.className='last';
      const date=document.createElement('span');
      if(o.until){
        const formatted=new Intl.DateTimeFormat('ar-YE-u-nu-latn',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(o.until+'T00:00:00Z'));
        date.textContent=(o.expired?'انتهى العرض في ':'صالح حتى ')+formatted;
      }
      last.append(date);
      if(o.verified)last.append(document.querySelector('.card .last .ver').cloneNode(true));
      card.append(last);
    }
    return card;
  }
  async function loadDirectory(){
    const url='https://vjscgberaixrvrwslepe.supabase.co'
const key='sb_publishable_3M7E3btMkzL1RIwqu2krtw_SUf8hfng'
    const readDirectory=name=>fetch(url+'/rest/v1/rpc/'+name,{
      method:'POST',headers:{apikey:key,'Content-Type':'application/json'},
      body:JSON.stringify({p_store:null})
    });
    let res=await readDirectory('wasla_card_directory').catch(()=>null);
    if(!res?.ok)res=await readDirectory('wasla_directory');
    if(!res.ok)throw Error('Directory unavailable');
    const today=new Date(Date.now()+10800000).toISOString().slice(0,10);
    const data=await res.json();
    const rows=[];
    for(const x of data){
      if(!x?.title || !/^[a-f0-9-]{36}$/i.test(x.store_id))continue;
      const c=Object.keys(ACTS).find(k=>norm(ACTS[k][1])===norm(x.activity||''))||'other';
      const o={s:'live-'+x.store_id,live:true,n:x.title,d:x.activity||'',g:x.region||'',c,
        online:c==='onlineshop',ships:false,off:x.card_until && x.card_until<today?0:Number(x.card_discount)||0,
        rate:x.card_rating==null?null:Number(x.card_rating),at:0,featured:x.card_featured===true,
        verified:x.card_verified===true,until:x.card_until||'',expired:x.card_until && x.card_until<today,products:false,p:[],
        logo:typeof x.picture==='string' && x.picture.startsWith('data:image/jpeg;base64,')?x.picture:''};
      if(cards.has(o.s))continue;
      cards.set(o.s,liveCard(o));
      rows.push(o);
    }
    if(!rows.length)return;
    STORES.unshift(...rows);
    const style=document.createElement('style');
    style.textContent=`
      .wasla-approved{margin:22px 0;text-align:right}
      .wasla-approved>div:first-child{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
      .wasla-approved h2{font-size:1.15rem;margin:0}
      .wasla-approved>div:first-child a{color:#74142d;font-weight:700}
    `;
    document.head.append(style);
    const strip=document.createElement('section');
    strip.className='wasla-approved strip';
    strip.innerHTML='<div><h2>المتاجر المعتمدة</h2><a href="merchant.html?view=stores">عرض الكل</a></div><div class="wasla-list track"></div>';
    strip.lastElementChild.append(...rows.map(liveCard));
    document.querySelector('#v-home .find1')?.after(strip);
    gp.dispatchEvent(new Event('change'));
    if(location.hash.startsWith('#all'))render(cur);
    if(!fav.hidden)favs();
  }
  const directoryReady=loadDirectory().catch(e=>console.warn('Wasla directory',e));
  addEventListener("hashchange", route);
  route();
  ui();
}
