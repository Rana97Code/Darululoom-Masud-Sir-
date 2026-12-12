import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'ui',
  initialState: { lang: localStorage.getItem('lang') || 'en', menuOpen: false },
  reducers: {
    setLang: (s, a) => { s.lang = a.payload; },
    toggleMenu: (s) => { s.menuOpen = !s.menuOpen; },
    closeMenu: (s) => { s.menuOpen = false; },
  },
});
export const { setLang, toggleMenu, closeMenu } = slice.actions;
export default slice.reducer;
