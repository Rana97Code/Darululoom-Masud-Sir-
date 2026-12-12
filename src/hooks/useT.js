import { useSelector } from 'react-redux';
import { uiText } from '../data/content';

export default function useT() {
  const lang = useSelector((s) => s.ui.lang) || 'bn';
  const idx = { bn: 0, en: 1, ar: 2 }[lang] ?? 1;

  const t = (v) => {
    if (v === null || v === undefined) return '';
    if (Array.isArray(v)) return v[idx] ?? v[1] ?? v[0] ?? '';
    if (typeof v === 'object') return v[lang] ?? v.en ?? v.bn ?? '';
    if (typeof v === 'string' && uiText[v]) {
      const entry = uiText[v];
      return Array.isArray(entry) ? (entry[idx] ?? entry[1] ?? v) : entry;
    }
    return v;
  };

  t.lang = lang;
  return t;
}
