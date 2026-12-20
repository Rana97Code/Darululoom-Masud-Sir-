import axios from 'axios';
// import db from '../data/db';
import { nav, site } from '../data/content';
import { http, USE_MOCK } from './http';

const mock = (data, delay = 200) =>
  new Promise((resolve) => setTimeout(() => resolve(data), delay));

const websiteHttp = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://amended-minneapolis-chi-sporting.trycloudflare.com/api/website',
  timeout: 15000,
});

const getWebsite = async (path) => (await websiteHttp.get(path)).data;
const payloadList = (payload) => Array.isArray(payload) ? payload : Array.isArray(payload?.data) ? payload.data : [];
const payloadItem = (payload) => payload?.data ?? payload;
const secureImage = (url) => typeof url === 'string' ? url.replace(/^http:\/\//i, 'https://') : url;
const cleanText = (value) => typeof value === 'string'
  ? value.replace(/<br\s*\/?>/gi, '\n').replace(/<\/p\s*>/gi, '\n').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&quot;/gi, '"').replace(/&#39;/gi, "'").replace(/\s+/g, ' ').trim()
  : value;
const cleanLocalized = (value) => Array.isArray(value) ? value.map(cleanText) : cleanText(value);

let settingsPromise;
const getSettings = () => {
  if (!settingsPromise) {
    settingsPromise = getWebsite('/settings').then(payloadItem).catch((error) => {
      settingsPromise = null;
      throw error;
    });
  }
  return settingsPromise;
};

const normalizedNotice = (notice) => {
  const description = cleanLocalized(notice.description ?? notice.body ?? notice.text ?? '');
  return {
    ...notice,
    date: notice.published_date ?? notice.date ?? '',
    body: [description],
    type: notice.type ?? 'Notice',
  };
};

const normalizedBlog = (post) => {
  const description = cleanLocalized(post.description ?? post.body ?? post.text ?? '');
  const excerpt = Array.isArray(description)
    ? description.map((value) => String(value ?? '').slice(0, 200))
    : String(description ?? '').slice(0, 200);
  return {
    ...post,
    title: cleanLocalized(post.title),
    body: [description],
    excerpt,
    image: secureImage(post.image_url ?? post.image ?? post.src),
    date: post.published_date ?? post.date ?? '',
    author: post.published_by ?? post.author ?? '',
  };
};

const galleryKinds = (payload) => payloadList(payload).map((entry) => {
  const labels = Array.isArray(entry.type) ? entry.type : [entry.type];
  const english = String(labels[0] ?? '').trim();
  return { id: english.toLowerCase(), label: labels };
});

const normalizedGalleryPhoto = (photo, kinds = []) => {
  const rawType = String(Array.isArray(photo.type) ? photo.type[0] : photo.type ?? '').trim();
  const kind = kinds.find((entry) => entry.id === rawType.toLowerCase());
  const category = kind?.label?.[0] ?? (rawType ? rawType[0].toUpperCase() + rawType.slice(1) : 'Gallery');
  const image = secureImage(photo.image_url ?? photo.imageUrl ?? photo.src ?? photo.image);
  return { ...photo, type: rawType.toLowerCase(), category, title: photo.title ?? category, image_url: image, src: image, image };
};

async function request(path, fallbackData) {
  if (USE_MOCK) return mock(fallbackData);
  const { data } = await http.get(path);
  return data;
}

export const siteApi = {
  getSite: async () => {
    const settings = await getSettings();
    const phone = settings.contact_number ?? site.phone;
    return {
      ...site,
      name: [settings.bangla_name, settings.english_name, settings.arabic_name],
      phone,
      whatsapp: `https://wa.me/${String(phone).replace(/\D/g, '')}`,
      email: settings.email ?? site.email,
      address: cleanLocalized(settings.address ?? site.address),
      about: cleanLocalized(settings.footer_about ?? settings.about ?? site.about),
      logo: secureImage(settings.logo_url ?? site.logo),
    };
  },
  getNav: () => request('/nav', nav),
};

export const homeApi = {
  getHero: async () => payloadList(await getWebsite('/sliders')).map((slide) => ({
    ...slide,
    image_url: secureImage(slide.image_url),
    text: cleanLocalized(slide.description),
  })),
  getFacilities: async () => payloadList(await getWebsite('/facilities')).map((facility) => ({
    ...facility,
    text: cleanLocalized(facility.description),
    image: secureImage(facility.image_url),
  })),
  getNotices: async () => payloadList(await getWebsite('/notices')).map(normalizedNotice),
  getEvents: async () => payloadList(await getWebsite('/events')).map(normalizedNotice),
  getGallery: async () => {
    const [galleryPayload, kindPayload] = await Promise.all([
      getWebsite('/home-page-gallery'),
      getWebsite('/galleries-type'),
    ]);
    const kinds = galleryKinds(kindPayload);
    const photos = payloadList(galleryPayload).map((photo) => normalizedGalleryPhoto(photo, kinds));
    return { tabs: kinds, photos: photos.map((photo) => ({ ...photo, tab: photo.type })) };
  },
  getStats: async () => {
    const stats = payloadItem(await getWebsite('/our-strength')) ?? {};
    return [
      { label: ['বর্তমান শিক্ষার্থী', 'Current Students', 'الطلاب الحاليون'], value: stats.sum_of_active_students ?? 0 },
      { label: ['প্রাক্তন শিক্ষার্থী', 'Former Students', 'الطلاب السابقون'], value: stats.sum_of_not_active_students ?? 0 },
      { label: ['শিক্ষক', 'Teachers', 'المعلمون'], value: stats.teacher ?? 0 },
      { label: ['কর্মচারী', 'Staff', 'الموظفون'], value: stats.staff ?? 0 },
    ];
  },
};

export const aboutApi = {
  getIntro: async () => ({ text: cleanLocalized((await getSettings()).about), image: '/images/campus.svg' }),
  getFounder: async () => ({ text: cleanLocalized((await getSettings()).founder), image: '/images/courtyard.svg' }),
  getMission: async () => cleanLocalized((await getSettings()).mission),
  getStaff: async () => payloadList(await getWebsite('/teacher-staff')).map((member, index) => ({
    id: member.id ?? index,
    name: cleanLocalized(member.name),
    role: cleanLocalized(member.designation),
    image: secureImage(member.image_url),
    socialMedia: member.social_media ?? [],
  })),
  getGoverning: async () => {
    const committees = payloadItem(await getWebsite('/committees')) ?? {};
    const labels = {
      Majlishe_Shura: ['মজলিসে শুরা', 'Majlis-e-Shura', 'مجلس الشورى'],
      Majlishe_Alema: ['মজলিসে উলামা', 'Majlis-e-Ulama', 'مجلس العلماء'],
    };
    return Object.entries(committees).filter(([, members]) => Array.isArray(members)).map(([key, members]) => ({
      title: labels[key] ?? key.replace(/_/g, ' '),
      members: members.map((member, index) => ({
        id: `${key}-${index}`,
        name: cleanLocalized(member.member_name ?? member.name),
        role: cleanLocalized(member.profession ?? member.role),
        image: secureImage(member.image_url),
      })),
    }));
  },
};

export const admissionApi = {
  getEligibility: async () => cleanLocalized((await getSettings()).eligibility),
  getDocuments: async () => {
    const values = (await getSettings()).documents;
    const localizedHtml = Array.isArray(values) ? values : [values ?? ''];
    const parsed = localizedHtml.map((html) => {
      const matches = [...String(html ?? '').matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)];
      return matches.length ? matches.map((match) => cleanText(match[1])) : [cleanText(html)];
    });
    const itemCount = Math.max(1, ...parsed.map((items) => items.length));
    return Array.from({ length: itemCount }, (_, index) => localizedHtml.map((_, langIndex) => parsed[langIndex]?.[index] ?? parsed[langIndex]?.[0] ?? ''));
  },
  getFees: async () => {
    const rawFees = payloadItem(await getWebsite('/tuition-fees')) ?? {};
    const titles = {
      Residential: ['আবাসিক', 'Residential', 'سكني'],
      Non_residential: ['অনাবাসিক', 'Non-residential', 'غير سكني'],
      Day_care: ['ডে কেয়ার', 'Day care', 'رعاية نهارية'],
    };
    return Object.entries(rawFees).filter(([, rows]) => Array.isArray(rows)).map(([key, rows]) => ({
      title: titles[key] ?? key.replace(/_/g, ' '),
      rows: rows.map((row, index) => ({
        id: row.id ?? `${key}-${index}`,
        program: cleanLocalized(row.name_of_program ?? row.program),
        duration: cleanLocalized(row.duration),
        male: row.monthly_fee_for_male ?? row.male ?? '',
        female: row.monthly_fee_for_female ?? row.female ?? '',
      })),
    }));
  },
};

export const contentApi = {
  getNotices: async () => payloadList(await getWebsite('/notices')).map(normalizedNotice),
  getNotice: async (slug) => normalizedNotice(payloadItem(await getWebsite(`/notices/${encodeURIComponent(slug)}`))),
  getAllNotices: async () => payloadList(await getWebsite('/notices')).map(normalizedNotice),
  getBlogs: async () => payloadList(await getWebsite('/blogs')).map(normalizedBlog),
  getBlog: async (slug) => normalizedBlog(payloadItem(await getWebsite(`/blogs/${encodeURIComponent(slug)}`))),
  submitContact: async (payload) => (await websiteHttp.post('/contact', payload)).data,
  subscribe: (payload) => USE_MOCK ? mock({ ok: true }) : http.post('/subscribe', payload).then((r) => r.data),
};

export const directoryApi = {
  getStudents: async () => payloadList(await getWebsite('/students')).map((student, index) => {
    const english = student.student_name_english?.[0] ?? student.name_english ?? '';
    const bangla = student.name_bangla ?? student.student_name_english?.[1] ?? english;
    const arabic = student.student_name_english?.[2] ?? english;
    return {
      ...student,
      id: student.reg_no ?? index,
      regCode: student.reg_no,
      roll: student.roll_no,
      title: [english, bangla, arabic],
      category: cleanLocalized(student.department),
      bloodGroup: student.blood_group,
      image: secureImage(student.image_url),
    };
  }),
  getStaff: async () => payloadList(await getWebsite('/teacher-staff')).map((member) => {
    const designation = cleanLocalized(member.designation);
    return {
      ...member,
      title: cleanLocalized(member.name),
      category: designation,
      designation,
      image: secureImage(member.image_url),
      socialMedia: member.social_media ?? [],
    };
  }),
  getPhotos: async () => {
    const [galleryPayload, kindPayload] = await Promise.all([
      getWebsite('/galleries'),
      getWebsite('/galleries-type'),
    ]);
    const kinds = galleryKinds(kindPayload);
    return payloadList(galleryPayload).map((photo) => normalizedGalleryPhoto(photo, kinds));
  },
};