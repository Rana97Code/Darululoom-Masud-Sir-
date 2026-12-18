import db from '../data/db';
import { nav, photos, site, staff, students, allNotices } from '../data/content';
import { http, USE_MOCK } from './http';

const mock = (data, delay = 200) =>
  new Promise((resolve) => setTimeout(() => resolve(data), delay));

async function request(path, fallbackData) {
  if (USE_MOCK) return mock(fallbackData);
  const { data } = await http.get(path);
  return data;
}

export const siteApi = {
  getSite: () => request('/site', site),
  getNav: () => request('/nav', nav),
};

export const homeApi = {
  getHero: () => request('/home/hero', db.home.hero),
  getFacilities: () => request('/home/facilities', db.home.facilities),
  getNotices: () => request('/home/notices', db.home.notices),
  getEvents: () => request('/home/events', db.home.events),
  getPrograms: () => request('/home/programs', db.home.programs),
  getGallery: () => request('/home/gallery', db.home.gallery),
  getStats: () => request('/home/stats', db.home.stats),
};

export const aboutApi = {
  getIntro: () => request('/about/intro', db.about.intro),
  getFounder: () => request('/about/founder', db.about.founder),
  getMission: () => request('/about/mission', db.about.mission),
  getStaff: () => request('/about/staff', db.about.staff),
  getGoverning: () => request('/about/governing', db.about.governing),
};

export const admissionApi = {
  getEligibility: () => request('/admission/eligibility', db.admission.eligibility),
  getDocuments: () => request('/admission/documents', db.admission.documents),
  getFees: () => request('/admission/fees', db.admission.fees),
};


export const contentApi = {
  getNotices: () => request('/notices', db.notices),
  getNotice: (id) => request(`/notices/${id}`, db.notices.find((x) => String(x.id) === String(id))
    ),
  getAllNotices: () => request('/notice-board', allNotices),
  getBlogs: () => request('/blogs', db.blogs),
  getBlog: (id) => request(`/blogs/${id}`, db.blogs.find((x) => String(x.id) === String(id))
    ),
  subscribe: (payload) =>
    USE_MOCK ? mock({ ok: true }) : http.post('/subscribe', payload).then((r) => r.data),
};

export const directoryApi = {
  getStudents: () => request('/students', db.students ?? students),
  getStaff: () => request('/staff', db.staff ?? staff),
  getPhotos: () => request('/photos', db.photos ?? photos),
};