import { House, Library, Utensils, BookA, BookOpen, GraduationCap, UsersRound, Users, Handshake, UserRound } from 'lucide-react';

export const site = {
  name: ['দারুল উলূম ইসলামিয়া', 'Darul Uloom Islamia', 'دار العلوم الإسلامية'],
  phone: '+8801896267384',
  whatsapp: 'https://wa.me/8801896267384',
  address: [
    'গ্রাম: মনিরাম, থানা: সুন্দরগঞ্জ, ইউনিয়ন: বামনডাঙ্গা, গাইবান্ধা-৫৭২১',
    'Village: Moniram, PS: Sundargonj, Union: Bamandanga, Gaibandha-5721',
    'القرية: منيرام، المركز: سوندارغونج، الاتحاد: باماندانغا، غايباندا-٥٧٢١',
  ],
  logo: '/images/logo.png',
  email: 'info@darululoom-islamia.org',
  about: [
    'শুধুমাত্র একটি প্রচলিত মাদ্রাসা নয়, বরং একটি পূর্ণাঙ্গ ইসলামি জীবনব্যবস্থা। ইনশাআল্লাহ, আপনার সন্তানের সুন্দর ভবিষ্যৎ গড়ে তোলা আমাদের দায়িত্ব।',
    'Not just a traditional madrasa, but a complete Islamic way of life. InshaAllah, it is our responsibility to build a better life for your child.',
    'ليست مجرد مدرسة تقليدية، بل منهج حياة إسلامي متكامل. إن شاء الله، مسؤوليتنا بناء حياة أفضل ومستقبل مشرق لطفلك.',
  ],
  social: [
    ['Facebook', 'https://www.facebook.com/IslamiaDarulUloom'],
    ['Instagram', 'https://www.instagram.com/islamiadarululoom'],
    ['X', 'https://x.com/DarulUloomISLA'],
  ],
};

export const uiText = {
  all: ['সকল', 'All', 'الكل'],
  search: ['অনুসন্ধান করুন...', 'Search...', 'ابحث هنا...'],
  loading: ['লোড হচ্ছে…', 'Loading…', 'جارٍ التحميل…'],
  loadError: ['তথ্য লোড করা সম্ভব হয়নি।', 'Could not load this content.', 'تعذر تحميل هذا المحتوى.'],
  retry: ['আবার চেষ্টা করুন', 'Retry', 'إعادة المحاولة'],
  ourFacilities: ['আমাদের সুবিধাসমূহ', 'Our Facilities', 'مرافقنا وخدماتنا'],
  latestNotices: ['সর্বশেষ নোটিশ', 'Our Latest Notices', 'أحدث الإعلانات'],
  latestEvents: ['সর্বশেষ ইভেন্ট', 'Our Latest Events', 'أحدث الفعاليات'],
  seeMore: ['আরও দেখুন', 'See More', 'عرض المزيد'],
  ourPrograms: ['আমাদের বিভাগসমূহ', 'Our Programs', 'برامجنا الدراسية'],
  admissionInfo: ['ভর্তি তথ্য', 'Admission Info', 'معلومات القبول'],
  noImage: ['ছবি নেই', 'No Image', 'لا توجد صورة'],
  photoGallery: ['ফটো গ্যালারি', 'Photo Gallery', 'معرض الصور'],
  currentStats: ['বর্তমান পরিসংখ্যান: আমাদের শক্তি', 'Current Statistics: Our Strength', 'إحصائياتنا الحالية: قوتنا'],
  introduction: ['পরিচিতি', 'Introduction', 'مقدمة عن المؤسسة'],
  founder: ['প্রতিষ্ঠাতা', 'Founder', 'المؤسس'],
  ourMission: ['আমাদের লক্ষ্য ও উদ্দেশ্য', 'Our Mission', 'رسالتنا ورؤيتنا'],
  teachingStaffs: ['আমাদের শিক্ষকমণ্ডলী', 'Our Teaching Staffs', 'هيئة التدريس'],
  governingBodies: ['পরিচালনা পর্ষদ', 'Governing Bodies', 'الهيئة الإدارية'],
  welcomeAdmission: ['ভর্তি কার্যক্রমে স্বাগতম', 'Welcome to Our Admission', 'مرحباً بكم في قسم القبول'],
  admissionEligibility: ['ভর্তির যোগ্যতা', 'Admission Eligibility', 'شروط القبول'],
  requiredDocuments: ['প্রয়োজনীয় কাগজপত্র', 'Required Documents', 'المستندات المطلوبة'],
  feeStructure: ['বেতন ও ফি কাঠামو', 'Fee Structure', 'هيكل الرسوم الدراسية'],
  programName: ['বিভাগের নাম', 'Name of Program', 'اسم البرنامج'],
  duration: ['মেয়াদ', 'Duration', 'المدة'],
  monthlyMale: ['মাসিক ফি (ছাত্র)', 'Monthly Fee (Male)', 'الرسوم الشهرية (بنين)'],
  monthlyFemale: ['মাসিক ফি (ছাত্রী)', 'Monthly Fee (Female)', 'الرسوم الشهرية (بنات)'],
  blogList: ['আমাদের ব্লগ তালিকা', 'Our Blog List', 'قائمة المدونات'],
  blogDetails: ['ব্লগ বিস্তারিত', 'Blog Details', 'تفاصيل المقال'],
  readMore: ['আরও পড়ুন', 'Read More', 'اقرأ المزيد'],
  backToBlog: ['ব্লগে ফিরে যান', 'Back to Blog', 'العودة إلى المدونة'],
  latestPosts: ['সর্বশেষ পোস্ট', 'Latest Posts', 'أحدث المقالات'],
  noticeDetails: ['নোটিশ বিস্তারিত', 'Notice Details', 'تفاصيل الإعلان'],
  backToNotices: ['নোটিশে ফিরে যান', 'Back to Notices', 'العودة إلى الإعلانات'],
  contactIntro: ['কল করুন, বার্তা পাঠান অথবা সরাসরি আসুন। আমরা সাহায্যের জন্য প্রস্তুত।', 'Call, message or visit. We are glad to help.', 'اتصل بنا أو أرسل رسالة أو تفضل بزيارتنا. يسعدنا مساعدتك.'],
  callUs: ['কল করুন', 'Call Us', 'اتصل بنا'],
  whatsapp: ['হোয়াটসঅ্যাপ', 'WhatsApp', 'واتساب'],
  sendMessageBtn: ['বার্তা পাঠান', 'Send a Message', 'أرسل رسالة'],
  findUs: ['আমাদের ঠিকানা', 'Find Us', 'موقعنا'],
  mailUs: ['ইমেইল করুন', 'Mail Us', 'راسلنا عبر البريد'],
  sendMessageTitle: ['বার্তা পাঠান', 'Send a Message', 'أرسل لنا رسالة'],
  sendOnWhatsapp: ['হোয়াটসঅ্যাপে পাঠান', 'Send on WhatsApp', 'إرسال عبر واتساب'],
  nameLabel: ['নাম', 'Name', 'الاسم'],
  phoneLabel: ['মোবাইল নম্বর', 'Phone', 'رقم الهاتف'],
  messageLabel: ['বার্তা', 'Message', 'الرسالة'],
  galleryIntro: ['ক্যাম্পাস, শ্রেণিকক্ষ এবং অনুষ্ঠানের কিছু মুহূর্ত।', 'Moments from the campus, classes and events.', 'لحظات من الحرم الدراسي والفصول والفعاليات.'],
  noticeIntro: ['ভর্তি, পরীক্ষা এবং অনুষ্ঠানের বিজ্ঞপ্তিসমূহ।', 'Admission, exam and event announcements.', 'إعلانات القبول والامتحانات والفعاليات.'],
  staffIntro: ['যাঁরা আমাদের শিক্ষার্থীদের শিক্ষা ও যত্ন নেন।', 'The people who teach and care for our students.', 'النخبة التي تقوم بتعليم ورعاية طلابنا.'],
  studentsIntro: ['নাম বা বিভাগ অনুযায়ী শিক্ষার্থী খুঁজুন।', 'Find a student by name or division.', 'ابحث عن طالب بالاسم أو القسم.'],
  roll: ['রোল', 'Roll', 'الرقم'],
  studentName: ['শিক্ষার্থীর নাম', 'Name', 'اسم الطالب'],
  division: ['বিভাগ', 'Division', 'القسم'],
  noMatch: ['কোনো তথ্য পাওয়া যায়নি। অন্য শব্দ বা বিভাগ চেষ্টা করুন।', 'Nothing matches. Try another word or category.', 'لا توجد نتائج مطابقة. جرب كلمة أو فئة أخرى.'],
  followUs: ['অনুসরণ করুন', 'Follow Us', 'تابعنا'],
  usefulLinks: ['প্রয়োজনীয় লিংক', 'Useful Links', 'روابط مفيدة'],
  subscribe: ['সাবস্ক্রাইব করুন', 'Subscribe', 'اشترك معنا'],
  subscribeDesc: ['আমাদের নতুন আপডেট পেতে নিচের ফর্মটি পূরণ করুন।', 'Don’t miss to subscribe to our new feeds, kindly fill the form below.', 'لا تفوت فرصة الاشتراك في نشراتنا الإخبارية، يرجى ملء النموذج أدناه.'],
  emailPlaceholder: ['ইমেইল ঠিকানা', 'Email Address', 'البريد الإلكتروني'],
  subscribedSuccess: ['সাবস্ক্রাইব করার জন্য ধন্যবাদ!', 'Thank you for subscribing!', 'شكراً لاشتراكك معنا!'],
  copyright: ['সর্বস্বত্ব সংরক্ষিত', 'All Rights Reserved', 'جميع الحقوق محفوظة'],
  close: ['বন্ধ করুন', 'Close', 'إغلاق'],
  previous: ['পূর্ববর্তী', 'Previous', 'السابق'],
  next: ['পরবর্তী', 'Next', 'التالي'],
};

export const nav = [
  ['/', ['হোম', 'Home', 'الرئيسية']],
  ['/about', ['পরিচিতি', 'About Us', 'من نحن']],
  ['/notice', ['নোটিশ বোর্ড', 'Notice Board', 'الإعلانات']],
  ['/admission', ['ভর্তি', 'Admission', 'القبول']],
  ['/man-power', ['জনবল', 'Man Power', 'الموظفون']],
  ['/student-profile', ['শিক্ষার্থী প্রোফাইল', 'Students Profile', 'ملف الطلاب']],
  ['/blog', ['ব্লগ', 'Blog', 'المدونة']],
  ['/gallery', ['গ্যালারি', 'Gallery', 'المعرض']],
  ['/contact', ['যোগাযোগ', 'Contact', 'اتصل بنا']],

];

export const allNotices = [
    {
    category: ['পরীক্ষা', 'Exam', 'الامتحانات'],
    date: '2027-02-10',
    title: ['সাময়িক পরীক্ষার রুটিন প্রকাশ', 'Term Exam Routine Published', 'نشر جدول الامتحانات الفصلية'],
    text: ['পরীক্ষার রুটিন অফিস বোর্ডে এবং ওয়েবসাইটে প্রকাশ করা হয়েছে।', 'The routine is posted at the office and here.', 'تم نشر جدول الامتحانات في لوحة الإعلانات وهنا.'],
  },
  {
    category: ['অনুষ্ঠান', 'Event', 'الفعاليات'],
    date: '2027-03-01',
    title: ['বার্ষিক ওয়াজ ও দোয়া মাহফিল', 'Annual Islamic Conference & Mahfil', 'المحفل الإسلامي السنوي والدعاء'],
    text: ['স্থান ও সময় শীঘ্রই ঘোষণা করা হবে।', 'Venue and time to be announced soon.', 'سيتم الإعلان عن المكان والزمان قريباً.'],
  },
  {
    category: ['ভর্তি', 'Admission', 'القبول'],
    date: '2027-01-05',
    title: ['নতুন শিক্ষাবর্ষে ভর্তি চলছে', 'Admission Open for New Session', 'باب القبول مفتوح للعام الدراسي الجديد'],
    text: ['ভর্তির তারিখ ও প্রয়োজনীয় তথ্যের জন্য অফিসে যোগাযোগ করুন।', 'Contact the office for dates and requirements.', 'يرجى التواصل مع الإدارة لمعرفة المواعيد والمتطلبات.'],
  },
  {
    category: ['পরীক্ষা', 'Exam', 'الامتحانات'],
    date: '2027-02-10',
    title: ['সাময়িক পরীক্ষার রুটিন প্রকাশ', 'Term Exam Routine Published', 'نشر جدول الامتحانات الفصلية'],
    text: ['পরীক্ষার রুটিন অফিস বোর্ডে এবং ওয়েবসাইটে প্রকাশ করা হয়েছে।', 'The routine is posted at the office and here.', 'تم نشر جدول الامتحانات في لوحة الإعلانات وهنا.'],
  },
  {
    category: ['অনুষ্ঠান', 'Event', 'الفعاليات'],
    date: '2027-03-01',
    title: ['বার্ষিক ওয়াজ ও দোয়া মাহফিল', 'Annual Islamic Conference & Mahfil', 'المحفل الإسلامي السنوي والدعاء'],
    text: ['স্থান ও সময় শীঘ্রই ঘোষণা করা হবে।', 'Venue and time to be announced soon.', 'سيتم الإعلان عن المكان والزمان قريباً.'],
  },
    {
    category: ['পরীক্ষা', 'Exam', 'الامتحانات'],
    date: '2027-02-10',
    title: ['সাময়িক পরীক্ষার রুটিন প্রকাশ', 'Term Exam Routine Published', 'نشر جدول الامتحانات الفصلية'],
    text: ['পরীক্ষার রুটিন অফিস বোর্ডে এবং ওয়েবসাইটে প্রকাশ করা হয়েছে।', 'The routine is posted at the office and here.', 'تم نشر جدول الامتحانات في لوحة الإعلانات وهنا.'],
  },
  {
    category: ['অনুষ্ঠান', 'Event', 'الفعاليات'],
    date: '2027-03-01',
    title: ['বার্ষিক ওয়াজ ও দোয়া মাহফিল', 'Annual Islamic Conference & Mahfil', 'المحفل الإسلامي السنوي والدعاء'],
    text: ['স্থান ও সময় শীঘ্রই ঘোষণা করা হবে।', 'Venue and time to be announced soon.', 'سيتم الإعلان عن المكان والزمان قريباً.'],
  },
];

export const staff = [
  {
    category: ['প্রশাসন', 'Administration', 'الإدارة'],
    title: ['মাওলানা অধ্যক্ষ সাহেব', 'Principal (Muhtamim)', 'مدير المدرسة (المهتمم)'],
    text: ['দাওরায়ে হাদিস ও ইফতা, ১৫ বছরের অভিজ্ঞতা', 'Dawra-e-Hadith & Ifta, 15 years experience', 'خريج دورة الحديث والإفتاء، خبرة ١٥ عاماً'],
  },
  {
    category: ['শিক্ষক', 'Teachers', 'المعلمون'],
    title: ['হাফেজ কারী শিক্ষক', 'Hifz & Tajweed Teacher', 'معلم التحفيظ والتجويد'],
    text: ['আন্তর্জাতিক মানের কারী ও অভিজ্ঞ হিফজ শিক্ষক', 'Certified Qari and experienced Hifz instructor', 'قارئ معتمد ومعلم تحفيظ ذو خبرة واسعة'],
  },
  {
    category: ['সহায়ক', 'Support', 'الدعم'],
    title: ['আবাসিক হোস্টেল তত্ত্বাবধায়ক', 'Residential Hostel Supervisor', 'مشرف السكن الداخلي'],
    text: ['শিক্ষার্থীদের আবাসন ও শৃঙ্খলা তদারকি', 'Student accommodation and discipline supervision', 'الإشراف على سكن الطلاب والنظام العام'],
  },
  {
    category: ['প্রশাসন', 'Administration', 'الإدارة'],
    title: ['মাওলানা অধ্যক্ষ সাহেব', 'Principal (Muhtamim)', 'مدير المدرسة (المهتمم)'],
    text: ['দাওরায়ে হাদিস ও ইফতা, ১৫ বছরের অভিজ্ঞতা', 'Dawra-e-Hadith & Ifta, 15 years experience', 'خريج دورة الحديث والإفتاء، خبرة ١٥ عاماً'],
  },
  {
    category: ['শিক্ষক', 'Teachers', 'المعلمون'],
    title: ['হাফেজ কারী শিক্ষক', 'Hifz & Tajweed Teacher', 'معلم التحفيظ والتجويد'],
    text: ['আন্তর্জাতিক মানের কারী ও অভিজ্ঞ হিফজ শিক্ষক', 'Certified Qari and experienced Hifz instructor', 'قارئ معتمد ومعلم تحفيظ ذو خبرة واسعة'],
  },
  {
    category: ['সহায়ক', 'Support', 'الدعم'],
    title: ['আবাসিক হোস্টেল তত্ত্বাবধায়ক', 'Residential Hostel Supervisor', 'مشرف السكن الداخلي'],
    text: ['শিক্ষার্থীদের আবাসন ও শৃঙ্খলা তদারকি', 'Student accommodation and discipline supervision', 'الإشراف على سكن الطلاب والنظام العام'],
  },
];

export const students = [
  { category: ['মক্তব', 'Maktab', 'المكتب'], title: ['আব্দুল্লাহ আল মামুন', 'Abdullah Al Mamun', 'عبد الله المأمون'], roll: '01' },
  { category: ['হিফজ', 'Hifz', 'التحفيظ'], title: ['মুহাম্মদ ইউসুফ', 'Muhammad Yusuf', 'محمد يوسف'], roll: '02' },
  { category: ['কিতাব', 'Kitab', 'الكتب'], title: ['আব্দুর রহমান', 'Abdur Rahman', 'عبد الرحمن'], roll: '03' },
  { category: ['মক্তব', 'Maktab', 'المكتب'], title: ['আব্দুল্লাহ আল মামুন', 'Abdullah Al Mamun', 'عبد الله المأمون'], roll: '04' },
  { category: ['হিফজ', 'Hifz', 'التحفيظ'], title: ['মুহাম্মদ ইউসুফ', 'Muhammad Yusuf', 'محمد يوسف'], roll: '02' },
  { category: ['কিতাব', 'Kitab', 'الكتب'], title: ['আব্দুর রহমান', 'Abdur Rahman', 'عبد الرحمن'], roll: '03' },

];

export const photos = [
  { category: ['ক্যাম্পাস', 'Campus', 'الحرم'], title: ['প্রধান ভবন', 'Main Building', 'المبنى الرئيسي'], src: '/images/campus.svg' },
  { category: ['ক্যাম্পাস', 'Campus', 'الحرم'], title: ['মাদ্রাসা প্রাঙ্গণ', 'Courtyard', 'ساحة المدرسة'], src: '/images/courtyard.svg' },
  { category: ['শ্রেণিকক্ষ', 'Classes', 'الفصول'], title: ['হিফজ শ্রেণি', 'Hifz Class', 'فصل التحفيظ'], src: '/images/class.svg' },
  { category: ['শ্রেণিকক্ষ', 'Classes', 'الفصول'], title: ['পাঠাগার সময়', 'Library Hour', 'ساعة المكتبة'], src: '/images/library.svg' },
  { category: ['অনুষ্ঠান', 'Events', 'الفعاليات'], title: ['বার্ষিক মাহফিল', 'Annual Mahfil', 'المحفل السنوي'], src: '/images/mahfil.svg' },
  { category: ['অনুষ্ঠান', 'Events', 'الفعاليات'], title: ['পুরস্কার বিতরণী', 'Prize Giving', 'حفل توزيع الجوائز'], src: '/images/prize.svg' },
  { category: ['ক্যাম্পাস', 'Campus', 'الحرم'], title: ['মাদ্রাসা প্রাঙ্গণ', 'Courtyard', 'ساحة المدرسة'], src: '/images/courtyard.svg' },
  { category: ['অনুষ্ঠান', 'Events', 'الفصول'], title: ['হিফজ শ্রেণি', 'Hifz Class', 'فصل التحفيظ'], src: '/images/class.svg' },
  { category: ['শ্রেণিকক্ষ', 'Classes', 'الفصول'], title: ['পাঠাগার সময়', 'Library Hour', 'ساعة المكتبة'], src: '/images/library.svg' },
  { category: ['ক্যাম্পাস', 'Campus', 'الفعاليات'], title: ['বার্ষিক মাহফিল', 'Annual Mahfil', 'المحفل السنوي'], src: '/images/mahfil.svg' },
  { category: ['অনুষ্ঠান', 'Events', 'الفعاليات'], title: ['পুরস্কার বিতরণী', 'Prize Giving', 'حفل توزيع الجوائز'], src: '/images/prize.svg' },


];
