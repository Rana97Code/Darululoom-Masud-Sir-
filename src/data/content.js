import { House, Library, Utensils, BookA, BookOpen, GraduationCap, UsersRound, Users, Handshake, UserRound } from 'lucide-react';

export const site = {
  name: ['দারুল উলূম ইসলামিয়া', 'Darul Uloom Islamia', 'دار العلوم الإسلامية'],
  phone: '+8801896267384',
  whatsapp: 'https://wa.me/8801896267384',
  address: 'Village: Moniram, PS: Sundargonj, Union: Bamandanga, Gaibandha-5721',
  logo: 'https://darululoom-islamia.org/images/logo.png',
  about: 'Not just a traditional madrasa, but a complete Islamic way of life. InshaAllah, it is our responsibility to build a better life for your child.',
  social: [
    ['Facebook', 'https://www.facebook.com/IslamiaDarulUloom'],
    ['Instagram', 'https://www.instagram.com/islamiadarululoom'],
    ['X', 'https://x.com/DarulUloomISLA'],
  ],
};

export const nav = [
  ['/', ['হোম', 'Home', 'الرئيسية']],
  ['/about', ['পরিচিতি', 'About', 'من نحن']],
  ['/admission', ['ভর্তি', 'Admission', 'القبول']],
  ['/notice', ['নোটিশ', 'Notices', 'الإعلانات']],
  ['/man-power', ['জনবল', 'Staff', 'الموظفون']],
  ['/student-profile', ['শিক্ষার্থী', 'Students', 'الطلاب']],
  ['/blog', ['ব্লগ', 'Blog', 'المدونة']],
  ['/gallery', ['গ্যালারি', 'Gallery', 'المعرض']],
  ['/contact', ['যোগাযোগ', 'Contact', 'اتصل بنا']],
];

// SAMPLE content below: replace with real data (or load from your API).
const item = (icon, title, text) => ({ icon, title, text });
export const facilities = [
  item(House, 'Residential hostel', 'Supervised accommodation for students.'),
  item(Library, 'Library', 'Kitab collection and quiet study space.'),
  item(Utensils, 'Meals', 'Daily meals for boarding students.'),
];
export const programs = [
  item(BookA, 'Maktab', 'Qaida, Nazera and basic masail.'),
  item(BookOpen, 'Hifzul Quran', 'Memorisation with tajweed.'),
  item(GraduationCap, 'Kitab division', 'Arabic, Fiqh, Hadith and Tafsir.'),
];
export const stats = [[GraduationCap, 'Current students'], [UserRound, 'Teachers'], [Handshake, 'Alumni'], [UsersRound, 'Total staff']]
  .map(([icon, label]) => ({ icon, label, value: '—' }));

const post = (category, date, title, text) => ({ category, date, title, text });
export const allNotices = [
  post('Admission', '2027-01-05', 'Sample: Admission open', 'Contact the office for dates and requirements.'),
  post('Exam', '2027-02-10', 'Sample: Term exam routine', 'The routine will be posted at the office and here.'),
  post('Event', '2027-03-01', 'Sample: Annual mahfil', 'Venue and time to be announced.'),
];
const asCard = (n) => item(Users, n.title, n.text);
export const notices = allNotices.filter((n) => n.category !== 'Event').map(asCard);
export const events = allNotices.filter((n) => n.category === 'Event').map(asCard);
export const staff = [
  { category: 'Administration', title: 'Sample: Principal', text: 'Qualification and experience' },
  { category: 'Teachers', title: 'Sample: Hifz teacher', text: 'Qualification and experience' },
  { category: 'Support', title: 'Sample: Hostel supervisor', text: 'Responsibilities' },
];
export const students = [
  { category: 'Maktab', title: 'Sample student A', roll: '01' },
  { category: 'Hifz', title: 'Sample student B', roll: '02' },
  { category: 'Kitab', title: 'Sample student C', roll: '03' },
];
export const articles = [
  post('Adab', '2026-11-12', 'Sample: Adab of seeking knowledge', 'Add the full article here.'),
  post('Parenting', '2026-10-03', 'Sample: Helping a child memorise', 'Add the full article here.'),
];
export const photos = [['Campus', 'Main building'], ['Campus', 'Courtyard'], ['Classes', 'Hifz class'], ['Classes', 'Library hour'], ['Events', 'Annual mahfil'], ['Events', 'Prize giving']]
  .map(([category, title]) => ({ category, title, src: '' })); // put image paths in src

// Placeholder illustrations in public/images; swap in real photos here.
const art = (list, names, key = 'image') => list.forEach((x, i) => { x[key] = `/images/${names[i]}.svg`; });
art(facilities, ['hostel', 'library', 'meal']);
art(programs, ['class', 'quran', 'library']);
art(articles, ['quran', 'class']);
art(photos, ['campus', 'courtyard', 'class', 'library', 'mahfil', 'prize'], 'src');
