import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import db from '../data/db';

// DEMO MODE: endpoints read dummy data. For a real API, use
// baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL }) and
// replace each queryFn with `query: () => '/home'` (and so on). Components stay unchanged.
const reply = (data, error) => new Promise((res) => setTimeout(() => res(error ? { error } : { data }), 250));
const read = (key) => ({ queryFn: () => reply(db[key]) });

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fakeBaseQuery(),
  endpoints: (b) => ({
    getHome: b.query(read('home')),
    getAbout: b.query(read('about')),
    getAdmission: b.query(read('admission')),
    getPosts: b.query(read('posts')),
    getNotices: b.query(read('notices')),
    getNotice: b.query({ queryFn: (id) => { const n = db.notices.find((x) => String(x.id) === String(id)); return reply(n, n ? null : { status: 404 }); } }),
    getPost: b.query({ queryFn: (id) => { const p = db.posts.find((x) => x.id === id); return reply(p, p ? null : { status: 404 }); } }),
    subscribe: b.mutation({ queryFn: () => reply({ ok: true }) }),
  }),
});
export const { useGetHomeQuery, useGetAboutQuery, useGetAdmissionQuery, useGetPostsQuery, useGetPostQuery, useGetNoticesQuery, useGetNoticeQuery, useSubscribeMutation } = api;
