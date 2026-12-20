import { Phone, MapPin, MessageCircle } from 'lucide-react';
import Async from '../components/common/Async';
import PageHeader from '../components/common/PageHeader';
import Section from '../components/common/Section';
import InquiryForm from '../components/common/InquiryForm';
import ScrollReveal from '../components/common/ScrollReveal';
import { siteApi } from '../services/endpoints';
import { useAsyncData } from '../hooks/useAsyncData';
import useT from '../hooks/useT';

const map =
  'https://maps.google.com/maps?q=' +
  encodeURIComponent('Bamandanga, Sundarganj, Gaibandha') +
  '&output=embed';

export default function Contact() {
  const t = useT();
  const siteQ = useAsyncData(siteApi.getSite, []);

  return (
    <>
      <ScrollReveal immediate>
        <PageHeader path="/contact" intro="contactIntro" />
      </ScrollReveal>

      <ScrollReveal>
        <Section>
          <Async query={siteQ}>
            {(site) => {
              const ways = [
                [Phone, t('callUs'), site.phone, `tel:${site.phone}`, 'emerald'],
                [MessageCircle, t('whatsapp'), t('sendMessageBtn'), site.whatsapp, 'sand'],
                [MapPin, t('findUs'), t(site.address), map.replace('&output=embed', ''), 'sky'],
              ];

              return (
                <div className="grid contact-ways-grid">
                  {ways.map(([Icon, title, text, href, tone]) => (
                    <a key={title} className={`card center card-tone-${tone}`} href={href}>
                      <span className="icon"><Icon /></span>
                      <h3>{title}</h3>
                      <p><bdi>{text}</bdi></p>
                    </a>
                  ))}
                </div>
              );
            }}
          </Async>
        </Section>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <Section title="sendMessageTitle" tint>
          <div className="split">
            <InquiryForm
              subject="CONTACT"
              fields={ [['nameLabel', 'text', 'name'], ['mailLabel', 'text', 'email'], ['subjectLabel', 'text', 'subject'], ['messageLabel', 'textarea', 'message']] }
            />
            <iframe title="Map of the area" src={map} loading="lazy" />
          </div>
        </Section>
      </ScrollReveal>
    </>
  );
}
