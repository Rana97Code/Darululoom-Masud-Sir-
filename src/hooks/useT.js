import { useSelector } from 'react-redux';
// t(['বাংলা', 'English', 'عربي']) returns the active language
export default function useT() {
  const lang = useSelector((s) => s.ui.lang);
  return (v) => (Array.isArray(v) ? v[{ bn: 0, en: 1, ar: 2 }[lang]] : v);
}
