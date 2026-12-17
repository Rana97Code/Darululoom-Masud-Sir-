import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import useT from '../../hooks/useT';
import useSmoothDisclosure from '../../hooks/useSmoothDisclosure';

function AccordionItem({ item, isOpen, onToggle, t }) {
  const { containerRef } = useSmoothDisclosure(isOpen, undefined, isOpen);

  return (
    <details
      ref={containerRef}
      className={`acc card-tone-ivory smooth-disclosure${isOpen ? ' is-expanded' : ''}`}
    >
      <summary onClick={onToggle}>
        {t(item.title)}
        <ChevronDown size={18} className="chev" />
      </summary>
      <div className="smooth-disclosure__panel">
        <div className="smooth-disclosure__inner">
          <div className="smooth-disclosure__body">{item.body}</div>
        </div>
      </div>
    </details>
  );
}

export default function Accordion({ items, openFirst }) {
  const t = useT();
  const [openIndex, setOpenIndex] = useState(() => (openFirst && items.length > 0 ? 0 : null));

  const handleToggle = (index) => (event) => {
    event.preventDefault();
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return items.map((it, i) => (
    <AccordionItem
      key={i}
      item={it}
      isOpen={openIndex === i}
      onToggle={handleToggle(i)}
      t={t}
    />
  ));
}