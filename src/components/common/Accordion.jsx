import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import useT from '../../hooks/useT';

export default function Accordion({ items, openFirst }) {
  const t = useT();
  const [openIndex, setOpenIndex] = useState(openFirst && items.length > 0 ? 0 : null);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="accordion-list">
      {items.map((it, i) => {
        const isOpen = openIndex === i;

        return (
          <div
            key={i}
            className={`acc card-tone-ivory${isOpen ? ' is-open' : ''}`}
          >
            <button
              type="button"
              className="acc-trigger"
              aria-expanded={isOpen}
              onClick={() => handleToggle(i)}
            >
              <span>{t(it.title)}</span>
              <ChevronDown size={18} />
            </button>

            <div className="acc-collapse" aria-hidden={!isOpen}>
              <div className="acc-collapse-inner">
                <div className="acc-body">{it.body}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}