const img = (n) => `/images/${n}.svg`;

const introText = [
  'দারুল উলূম ইসলামিয়া একটি সম্মিলিত স্বপ্নের ফসল। এই প্রতিষ্ঠানের লক্ষ্য হলো এমন শিক্ষা প্রদান করা যা শিক্ষার্থীদের ইহকাল ও পরকাল উভয় জীবনে সফল করে তুলবে। কওমি ইসলামি বিষয়ের পাশাপাশি বিজ্ঞান, কম্পিউটার ও ভাষার সমন্বয়ে একটি ভারসাম্যপূর্ণ পাঠ্যক্রম এখানে পরিচালিত হয়। ২০১৭ সালে অবকাঠামো উন্নয়ন শুরু হয় এবং ২০২২ সালে আমাদের একাডেমিক যাত্রা শুরু হয়।',
  'DUI - Darul Uloom Islamia is the outcome of a collective dream to establish an educational institute where students achieve success in both this life and the Hereafter. A balanced curriculum combining Islamic subjects (Qawmi) with Science, Computer & Languages was designed. Infrastructure began in 2017, and our academic journey launched in 2022.',
  'دار العلوم الإسلامية هي ثمرة حلم جماعي لتأسيس صرح تعليمي يجمع بين النجاح في الدنيا والآخرة. تم تصميم منهج متوازن يدمج العلوم الشرعية الأصيلة مع العلوم الحديثة والحاسوب واللغات. بدأ تطوير البنية التحتية عام ٢٠١٧م، وانطلقت مسيرتنا الأكاديمية عام ٢٠٢٢م.',
];

const founderText = [
  'বিশিষ্ট আলেমে দ্বীন ও শিক্ষানুরাগী ব্যক্তিবর্গের অক্লান্ত পরিশ্রম ও দিকনির্দেশনায় প্রতিষ্ঠানটি প্রতিষ্ঠিত হয়েছে। দ্বীনি ও আধুনিক শিক্ষার সমন্বয়ে আদর্শ নাগরিক তৈরি করাই প্রতিষ্ঠাতার মূল স্বপ্ন।',
  'Founded through the tireless dedication of respected Islamic scholars and education patrons, driven by the vision of nurturing ideal citizens grounded in faith and modern knowledge.',
  'تأسست المؤسسة بجهود مخلصة من نخبة من العلماء والمربين، انطلاقاً من رؤية تهدف إلى تنشئة جيل صالح يجمع بين الأصالة الشرعية والمعرفة المعاصرة.',
];

const missionText = [
  'দারুল উলূম ইসলামিয়ার লক্ষ্য হলো শিক্ষার্থীদের এমন আদর্শ ও সক্রিয় মুসলিম হিসেবে গড়ে তোলা যাঁরা মানবতার সেবা করবেন এবং ইহকাল ও পরকালে সফল হবেন।',
  'The mission of DUI - Darul Uloom Islamia is to educate students to be ideal, active practitioners of Islam who serve humanity and succeed in this life and the Hereafter.',
  'تتمثل رسالة دار العلوم الإسلامية في تربية الطلاب ليكونوا نماذج إسلامية فاعلة تخدم الإنسانية وتحقق الفلاح في الدنيا والآخرة.',
];

const noticeList = [
  {
    id: 1,
    type: ['নোটিশ', 'Notice', 'إعلان'],
    title: ['নতুন শিক্ষাবর্ষে ভর্তি বিজ্ঞপ্তি', 'Admission Notice for New Academic Session', 'إعلان القبول للعام الدراسي الجديد'],
    date: '19 / Jun / 26',
    body: [
      ['আগামী শনিবার থেকে সকল বিভাগে ভর্তি ফরম বিতরণ শুরু হবে। আগ্রহী অভিভাবকদের নির্ধারিত সময়ের মধ্যে অফিসে যোগাযোগ করার জন্য অনুরোধ করা হচ্ছে।', 'Admission forms for all departments will be distributed starting next Saturday. Guardians are requested to contact the office on time.', 'سيبدأ توزيع استمارات القبول لجميع الأقسام اعتباراً من يوم السبت القادم. يرجى من أولياء الأمور مراجعة الإدارة في الموعد المحدد.'],
      ['ভর্তির সময় শিক্ষার্থীর জন্ম নিবন্ধন সনদ ও পাসপোর্ট সাইজের ছবি সঙ্গে আনতে হবে।', 'Please bring the student’s birth certificate and passport-size photographs during admission.', 'يرجى إحضار شهادة ميلاد الطالب وصور شخصية حديثة عند التقديم.'],
    ],
  },
  {
    id: 2,
    type: ['নোটিশ', 'Notice', 'إعلان'],
    title: ['প্রথম সাময়িক পরীক্ষার সময়সূচি', 'First Term Examination Schedule', 'جدول امتحانات الفصل الدراسي الأول'],
    date: '18 / Jun / 26',
    body: [
      ['সকল বিভাগের প্রথম সাময়িক পরীক্ষা আগামী মাসের প্রথম সপ্তাহে অনুষ্ঠিত হবে।', 'First term examinations for all departments will be held in the first week of next month.', 'ستُعقد امتحانات الفصل الدراسي الأول لجميع الأقسام في الأسبوع الأول من الشهر القادم.'],
    ],
  },
  {
    id: 3,
    type: ['নোটিশ', 'Notice', 'إعلان'],
    title: ['অভিভাবক সমাবেশ ও মতবিনিময় সভা', 'Parents & Guardians Consultation Meeting', 'اجتماع أولياء الأمور والتشاور التربوي'],
    date: '17 / Jun / 26',
    body: [
      ['শিক্ষার্থীদের লেখাপড়ার মানোন্নয়নে আগামী শুক্রবার সকাল ১০টায় অভিভাবক সমাবেশ অনুষ্ঠিত হবে।', 'A guardians meeting will be held next Friday at 10:00 AM to discuss student academic progress.', 'سيُعقد اجتماع لأولياء الأمور يوم الجمعة القادم الساعة العاشرة صباحاً لمناقشة المستوى الدراسي للطلاب.'],
    ],
  },
  {
    id: 4,
    type: ['নোটিশ', 'Notice', 'إعلان'],
    title: ['আবাসিক হোস্টেল নিয়মাবলি হালনাগাদ', 'Updated Residential Hostel Guidelines', 'تحديث لائحة السكن الداخلي للطلاب'],
    date: '16 / Jun / 26',
    body: [
      ['আবাসিক শিক্ষার্থীদের দৈনন্দিন আমল ও অধ্যয়নের রুটিন হালনাগাদ করা হয়েছে।', 'Daily study and worship routines for residential students have been updated.', 'تم تحديث الجدول اليومي للدراسة والعبادة لطلاب السكن الداخلي.'],
    ],
  },
  {
    id: 5,
    type: ['ইভেন্ট', 'Event', 'فعالية'],
    title: ['বার্ষিক হিফজুল কুরআন প্রতিযোগিতা', 'Annual Hifzul Quran Competition', 'المسابقة السنوية لحفظ القرآن الكريم'],
    date: '15 / Jun / 26',
    body: [
      ['মাদ্রাসা মিলনায়তনে বার্ষিক কুরআন তিলাওয়াত ও হিফজ প্রতিযোগিতা অনুষ্ঠিত হবে।', 'The annual Quran recitation and memorization competition will take place in the campus auditorium.', 'ستُقام المسابقة السنوية لتلاوة القرآن الكريم وحفظه في قاعة المؤسسة.'],
    ],
  },
  {
    id: 6,
    type: ['ইভেন্ট', 'Event', 'فعالية'],
    title: ['সীরাতুন্নবী (সা.) আলোচনা সভা', 'Seerat-un-Nabi (SAW) Seminar', 'ندوة السيرة النبوية الشريفة'],
    date: '14 / Jun / 26',
    body: [
      ['রাসূলুল্লাহ (সা.)-এর জীবনাদর্শ শীর্ষক বিশেষ আলোচনা ও দোয়া মাহফিল।', 'Special seminar and supplication gathering on the life and teachings of Prophet Muhammad (SAW).', 'ندوة علمية خاصة ودعاء حول سيرة النبي محمد صلى الله عليه وسلم.'],
    ],
  },
];

const blogs = [
  {
    id: 'post-1',
    category: ['আদব ও আখলাক', 'Adab & Ethics', 'الآداب والأخلاق'],
    title: ['ইলম অন্বেষণের আদব ও শিষ্টাচার', 'The Adab of Seeking Knowledge', 'آداب طالب العلم وأخلاقه'],
    image: img('quran'),
    author: ['মাওলানা হাসান জামিল', 'MD. Hasan Jamil', 'الشيخ حسن جميل'],
    date: '22 / Jun / 26',
    excerpt: ['ইসলামি জ্ঞান অর্জনের ক্ষেত্রে শিক্ষকের প্রতি সম্মান ও বিনয় অত্যন্ত গুরুত্বপূর্ণ।', 'Respect for teachers and humility are foundational when seeking Islamic knowledge.', 'يُعدّ احترام المعلم والتواضع أساساً جوهرياً في طلب العلم الشرعي.'],
    body: [
      ['ইলম বা জ্ঞান হলো আল্লাহর পক্ষ থেকে একটি মহান নিয়ামত। সঠিক আদব ও নিয়তের মাধ্যমে জ্ঞান অর্জন করলে তা জীবনে বরকত নিয়ে আসে।', 'Knowledge is a great blessing from Allah. Seeking it with sincere intention and proper etiquette brings barakah into life.', 'العلم نعمة عظيمة من الله تعالى، وطلبه بإخلاص وأدب يورث البركة في الدنيا والآخرة.'],
      ['শিক্ষকদের প্রতি শ্রদ্ধাশীল থাকা এবং নিয়মিত পাঠ অনুশীলন করা প্রতিটি শিক্ষার্থীর কর্তব্য।', 'Respecting teachers and revising lessons consistently are essential duties of every student.', 'إن توقير المعلمين والمواظبة على مراجعة الدروس من أهم واجبات كل طالب علم.'],
    ],
  },
  {
    id: 'post-2',
    category: ['হিফজ ও কুরআন', 'Hifz & Quran', 'الحفظ والقرآن'],
    title: ['শিশুদের কুরআন হিফজে অভিভাবকদের ভূমিকা', 'Helping a Child Memorise the Quran', 'دور الوالدين في تحفيظ الأطفال القرآن الكريم'],
    image: img('class'),
    author: ['মাওলানা হাসান জামিল', 'MD. Hasan Jamil', 'الشيخ حسن جميل'],
    date: '21 / Jun / 26',
    excerpt: ['সন্তানের হিফজ যাত্রায় পরিবার ও শিক্ষকের সমন্বিত প্রচেষ্টা সাফল্য নিশ্চিত করে।', 'Coordinated support between parents and teachers ensures steady progress in Quran memorization.', 'التعاون المستمر بين الأسرة والمعلم يضمن نجاح الطفل في رحلة حفظ القرآن الكريم.'],
    body: [
      ['প্রতিদিন নির্দিষ্ট সময়ে সন্তানের তিলাওয়াত শোনা এবং উৎসাহ প্রদান করা অত্যন্ত কার্যকরী।', 'Listening to your child’s recitation daily at a fixed time and encouraging them builds lasting confidence.', 'الاستماع لتلاوة الطفل يومياً في وقت محدد وتشجيعه يعزز ثقته ويثبت حفظه.'],
    ],
  },
  {
    id: 'post-3',
    category: ['আরবি ভাষা', 'Arabic Language', 'اللغة العربية'],
    title: ['প্রতিটি শিক্ষার্থীর জন্য আরবি ভাষার গুরুত্ব', 'Why Arabic Matters for Every Student', 'أهمية اللغة العربية لكل طالب علم'],
    image: img('library'),
    author: ['মাওলানা হাসান জামিল', 'MD. Hasan Jamil', 'الشيخ حسن جميل'],
    date: '20 / Jun / 26',
    excerpt: ['কুরআন ও হাদিস সরাসরি অনুধাবনের জন্য আরবি ভাষা শিক্ষার কোনো বিকল্প নেই।', 'Learning Arabic opens direct understanding of the Holy Quran and Prophetic traditions.', 'تعلم اللغة العربية يفتح آفاق الفهم المباشر للقرآن الكريم والسنة النبوية المطهرة.'],
    body: [
      ['আরবি ভাষা ইসলামি জ্ঞানভাণ্ডারের চাবিকাঠি। আমাদের পাঠ্যক্রমে আরবি কথোপকথন ও ব্যাকরণের ওপর বিশেষ গুরুত্ব দেওয়া হয়।', 'Arabic is the key to Islamic scholarship. Our curriculum places special emphasis on Arabic conversation and grammar.', 'اللغة العربية هي مفتاح العلوم الإسلامية، لذا يولي منهجنا اهتماماً خاصاً بالمحادثة والنحو العربي.'],
    ],
  },
  {
    id: 'post-4',
    category: ['আবাসিক জীবন', 'Hostel Life', 'الحياة الداخلية'],
    title: ['আবাসিক জীবনে দৈনন্দিন সুঅভ্যাস গঠন', 'Building Daily Habits in a Hostel', 'بناء العادات اليومية الإيجابية في السكن الداخلي'],
    image: img('hostel'),
    author: ['মাওলানা হাসান জামিল', 'MD. Hasan Jamil', 'الشيخ حسن جميل'],
    date: '19 / Jun / 26',
    excerpt: ['শৃঙ্খলাবদ্ধ আবাসিক জীবন শিক্ষার্থীদের আত্মনির্ভরশীল ও সময়নিষ্ঠ হতে শেখায়।', 'A structured residential environment teaches students self-reliance and punctuality.', 'البيئة السكنية المنظمة تعلم الطلاب الاعتماد على النفس والانضباط في الوقت.'],
    body: [
      ['ফজরের নামাজ থেকে শুরু করে রাতের অধ্যয়ন পর্যন্ত প্রতিটি কাজ সুশৃঙ্খল রুটিন অনুযায়ী পরিচালিত হয়।', 'From Fajr prayer to evening study circles, every activity follows a balanced daily schedule.', 'من صلاة الفجر وحتى حلقات المذاكرة المسائية، تسير جميع الأنشطة وفق جدول يومي متوازن.'],
    ],
  },
  {
    id: 'post-5',
    category: ['আরবি ভাষা', 'Arabic Language', 'اللغة العربية'],
    title: ['প্রতিটি শিক্ষার্থীর জন্য আরবি ভাষার গুরুত্ব', 'Why Arabic Matters for Every Student', 'أهمية اللغة العربية لكل طالب علم'],
    image: img('library'),
    author: ['মাওলানা হাসান জামিল', 'MD. Hasan Jamil', 'الشيخ حسن جميل'],
    date: '20 / Jun / 26',
    excerpt: ['কুরআন ও হাদিস সরাসরি অনুধাবনের জন্য আরবি ভাষা শিক্ষার কোনো বিকল্প নেই।', 'Learning Arabic opens direct understanding of the Holy Quran and Prophetic traditions.', 'تعلم اللغة العربية يفتح آفاق الفهم المباشر للقرآن الكريم والسنة النبوية المطهرة.'],
    body: [
      ['আরবি ভাষা ইসলামি জ্ঞানভাণ্ডারের চাবিকাঠি। আমাদের পাঠ্যক্রমে আরবি কথোপকথন ও ব্যাকরণের ওপর বিশেষ গুরুত্ব দেওয়া হয়।', 'Arabic is the key to Islamic scholarship. Our curriculum places special emphasis on Arabic conversation and grammar.', 'اللغة العربية هي مفتاح العلوم الإسلامية، لذا يولي منهجنا اهتماماً خاصاً بالمحادثة والنحو العربي.'],
    ],
  },
  {
    id: 'post-6',
    category: ['আবাসিক জীবন', 'Hostel Life', 'الحياة الداخلية'],
    title: ['আবাসিক জীবনে দৈনন্দিন সুঅভ্যাস গঠন', 'Building Daily Habits in a Hostel', 'بناء العادات اليومية الإيجابية في السكن الداخلي'],
    image: img('hostel'),
    author: ['মাওলানা হাসান জামিল', 'MD. Hasan Jamil', 'الشيخ حسن جميل'],
    date: '19 / Jun / 26',
    excerpt: ['শৃঙ্খলাবদ্ধ আবাসিক জীবন শিক্ষার্থীদের আত্মনির্ভরশীল ও সময়নিষ্ঠ হতে শেখায়।', 'A structured residential environment teaches students self-reliance and punctuality.', 'البيئة السكنية المنظمة تعلم الطلاب الاعتماد على النفس والانضباط في الوقت.'],
    body: [
      ['ফজরের নামাজ থেকে শুরু করে রাতের অধ্যয়ন পর্যন্ত প্রতিটি কাজ সুশৃঙ্খল রুটিন অনুযায়ী পরিচালিত হয়।', 'From Fajr prayer to evening study circles, every activity follows a balanced daily schedule.', 'من صلاة الفجر وحتى حلقات المذاكرة المسائية، تسير جميع الأنشطة وفق جدول يومي متوازن.'],
    ],
  },
];

const member = (name, role) => ({ name, role, image: img('person') });
const fees = (rows) => rows.map(([program, duration, male, female]) => ({ program, duration, male, female }));

export default {
  home: {
    hero: {
      image: img('hero-home'),
      title: [
        'দারুল উলূম ইসলামিয়া: চরিত্র গঠনের সাথে সুশিক্ষা',
        'Darul Uloom Islamia: Knowledge with Character',
        'دار العلوم الإسلامية: علمٌ يبني الأخلاق والقيم',
      ],
      text: [
        'নতুন শিক্ষাবর্ষে ভর্তি চলছে। সরাসরি আসুন অথবা বার্তা পাঠান।',
        'Admission is open. Visit our campus or send us a message.',
        'باب القبول مفتوح الآن. تفضل بزيارتنا أو أرسل لنا رسالة.',
      ],
    },
    facilities: [
      {
        title: ['স্বাস্থ্য সেবা', 'Health Service', 'الرعاية الصحية'],
        text: ['শিক্ষার্থীদের নিয়মিত স্বাস্থ্য পরীক্ষা ও প্রাথমিক চিকিৎসার সুব্যবস্থা রয়েছে।', 'Regular health checkups and primary medical care are available for all students.', 'تتوفر فحوصات طبية دورية ورعاية صحية أولية لجميع الطلاب.'],
      },
      {
        title: ['আবাসিক ব্যবস্থা', 'Accommodation', 'السكن الداخلي'],
        text: ['নিরাপদ, পরিচ্ছন্ন ও শিক্ষকদের তত্ত্বাবধানে মনোরম আবাসিক হোস্টেল সুবিধা।', 'Safe, clean, and teacher-supervised residential hostel accommodation.', 'سكن داخلي آمن ونظيف تحت إشراف مباشر من المعلمين.'],
      },
      {
        title: ['সমৃদ্ধ পাঠাগার', 'Library', 'المكتبة العلمية'],
        text: ['তাফসির, হাদিস, ফিকহ ও আধুনিক জ্ঞান-বিজ্ঞানের বইসমৃদ্ধ শান্ত পাঠাগার।', 'Quiet study space stocked with Tafsir, Hadith, Fiqh, and academic references.', 'مكتبة هادئة غنية بكتب التفسير والحديث والفقه والمراجع العلمية.'],
      },
    ],
    notices: noticeList.slice(0, 4),
    events: noticeList.slice(4),
    programs: [
      { title: ['মক্তব ও প্লে গ্রুপ', 'Maktab & Play', 'المكتب والتمهيدي'], image: img('class') },
      { title: ['হিফজুল কুরআন বিভাগ', 'Hifzul Quran', 'قسم تحفيظ القرآن'], image: img('quran') },
      { title: ['কিতাব ও একাডেমিক বিভাগ', 'Kitab & Academic', 'قسم الكتب والأكاديمي'], image: img('library') },
    ],
    gallery: {
      tabs: [
        { id: 'Academic', label: ['একাডেমিক', 'Academic', 'أكاديمي'] },
        { id: 'Event', label: ['অনুষ্ঠান', 'Event', 'فعاليات'] },
        { id: 'Tour', label: ['শিক্ষা সফর', 'Tour', 'رحلات'] },
      ],
      photos: Array.from({ length: 8 }, (_, i) => ({
        id: i,
        tab: ['Academic', 'Event', 'Tour'][i % 3],
        image: img(['class', 'mahfil', 'library', 'quran', 'prize', 'courtyard', 'hostel', 'campus'][i]),
      })),
    },
    stats: [
      { label: ['বর্তমান শিক্ষার্থী', 'Current Students', 'الطلاب الحاليون'], value: 269 },
      { label: ['শিক্ষকমণ্ডলী', 'Teachers', 'المعلمون'], value: 6 },
      { label: ['প্রাক্তন শিক্ষার্থী', 'Alumni', 'الخريجون'], value: 53 },
      { label: ['মোট জনবল', 'Total Staff', 'إجمالي الموظفين'], value: 2 },
    ],
  },
  about: {
    intro: { image: img('campus'), text: introText },
    founder: { image: img('courtyard'), text: founderText },
    mission: missionText,
    staff: [
      { name: ['মাওলানা নাজমুল ইসলাম', 'Md. Najmul Islam', 'الشيخ نجم الإسلام'], role: ['প্রভাষক', 'Lecturer', 'محاضر'], image: img('person') },
      { name: ['মাওলানা মারুফ পারভেজ পাটোয়ারী', 'Md Maruf Parvej Patwary', 'الشيخ معروف برويز'], role: ['প্রভাষক', 'Lecturer', 'محاضر'], image: img('person') },
      { name: ['মাওলানা মনিরুদ্দিন', 'MD Moniruddin', 'الشيخ منير الدين'], role: ['প্রভাষক', 'Lecturer', 'محاضر'], image: img('person') },
    ],
    governing: [
      {
        title: ['মজলিসে শূরা', 'Majlis-e-Shura', 'مجلس الشورى'],
        members: [
          member(['মাওলানা আব্দুল করিম', 'Maulana Abdul Karim', 'الشيخ عبد الكريم'], ['সভাপতি', 'Chairman', 'رئيس المجلس']),
          member(['মুফতি রফিকুল ইসলাম', 'Mufti Rafiqul Islam', 'المفتي رفيق الإسلام'], ['সেক্রেটারি', 'Secretary', 'أمين السر']),
          member(['হাজী আব্দুস সালাম', 'Haji Abdus Salam', 'الحاج عبد السلام'], ['সদস্য', 'Member', 'عضو']),
        ],
      },
      {
        title: ['মজলিসে ওলামা', 'Majlis-e-Ulama', 'مجلس العلماء'],
        members: [
          member(['শায়খুল হাদিস মাহমুদুল হাসান', 'Shaykhul Hadith Mahmudul Hasan', 'شيخ الحديث محمود الحسن'], ['সভাপতি', 'Chairman', 'رئيس المجلس']),
          member(['মুফতি জাকারিয়া', 'Mufti Zakaria', 'المفتي زكريا'], ['সদস্য', 'Member', 'عضو']),
        ],
      },
    ],
  },
  admission: {
    eligibility: [
      'শিক্ষার্থীকে শারীরিক ও মানসিকভাবে সুস্থ হতে হবে এবং মাদ্রাসার সকল নিয়ম-শৃঙ্খলা মেনে চলার মানসিকতা থাকতে হবে। পূর্ববর্তী শ্রেণির সনদপত্র ও ভর্তি পরীক্ষায় উত্তীর্ণ হওয়া আবশ্যক।',
      'Applicants must be physically and mentally fit, committed to adhering to institutional discipline, and pass the admission assessment with valid previous academic records.',
      'يجب أن يكون المتقدم لائقاً صحياً وملتزماً بأنظمة المؤسسة، وأن يجتاز اختبار القبول بنجاح مع تقديم الشهادات الدراسية السابقة.',
    ],
    documents: [
      ['পূর্ববর্তী শ্রেণির মূল ট্রান্সক্রিপ্ট ও সনদপত্রের ২ কপি ফটোকপি।', 'Original Transcript & Certificate of previous class with 2 photocopies.', 'أصل الشهادة الدراسية السابقة وكشف الدرجات مع صورتين منها.'],
      ['জন্ম নিবন্ধন সনদ এবং অভিভাবকের জাতীয় পরিচয়পত্রের ফটোকপি।', 'Copy of Birth Certificate and Guardian National ID card.', 'صورة من شهادة الميلاد وبطاقة الهوية لولي الأمر.'],
      ['সদ্য তোলা পাসপোর্ট সাইজের ৭ কপি রঙিন ছবি।', '7 copies of recent passport-size color photographs.', '٧ صور شخصية ملونة حديثة بحجم جواز السفر.'],
    ],
    fees: [
      {
        title: ['আবাসিক বিভাগ', 'Residential', 'القسم الداخلي (السكن)'],
        rows: fees([
          [['আলিম', 'Alim', 'عالم'], ['২ বছর', '2 Years', 'سنتان'], '২,০০০ ৳ / 2000', '১,৫০০ ৳ / 1500'],
          [['দাখিল', 'Dakhil', 'داخل'], ['২ বছর', '2 Years', 'سنتان'], '২,০০০ ৳ / 2000', '১,৮০০ ৳ / 1800'],
          [['ফাজিল', 'Fazil', 'فاضل'], ['৩ বছর', '3 Years', '٣ سنوات'], '২,২০০ ৳ / 2200', '২,০০০ ৳ / 2000'],
        ]),
      },
      {
        title: ['অনাবাসিক বিভাগ', 'Non-Residential', 'القسم الخارجي'],
        rows: fees([
          [['আলিম', 'Alim', 'عالم'], ['২ বছর', '2 Years', 'سنتان'], '১,২০০ ৳ / 1200', '৯০০ ৳ / 900'],
          [['দাখিল', 'Dakhil', 'داخل'], ['২ বছর', '2 Years', 'سنتان'], '১,২০০ ৳ / 1200', '৯০০ ৳ / 900'],
        ]),
      },
      {
        title: ['ডে-কেয়ার বিভাগ', 'Day Care', 'الرعاية النهارية'],
        rows: fees([
          [['মক্তব ও হিফজ', 'Maktab & Hifz', 'المكتب والتحفيظ'], ['১ বছর', '1 Year', 'سنة واحدة'], '৮০০ ৳ / 800', '৬০০ ৳ / 600'],
        ]),
      },
    ],
  },
  notices: noticeList,
  blogs,
};
