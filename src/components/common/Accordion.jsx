import { ChevronDown } from 'lucide-react';
import useT from '../../hooks/useT';

export default function Accordion({ items, openFirst }) {
  const t = useT();
  return items.map((it, i) => (
    <details key={i} className="acc card-tone-ivory" open={openFirst && i === 0}>
      <summary>{t(it.title)}<ChevronDown size={18} /></summary>
      <div>{it.body}</div>
    </details>
  ));
}
