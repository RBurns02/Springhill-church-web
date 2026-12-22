import type { Metadata } from 'next';
import ContactModal from '@/components/ContactModal';
import PrayerModal from '@/components/PrayerModal';
import { PageHero, Section, Heading, Split, Prose, Quote, mapsUrl } from '@/components/Heritage';

export const metadata: Metadata = { title: 'Prayer & Contact | Springhill Pentecostal Church', description: 'Send a prayer request, contact Pastor Tommy Lee, or find Springhill Pentecostal Church at 1090 Springhill Road in Wesson, MS.' };
const scriptures = [
  { text: '“Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.”', cite: 'Philippians 4:6' },
  { text: '“Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not.”', cite: 'Jeremiah 33:3' },
  { text: '“Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you.”', cite: 'Matthew 7:7' },
];

export default function PrayerPage() {
  return <div className="spc-subpage sh-page">
    <PageHero eyebrow="Prayer & contact" title="We're here" accent="for you." description="Whether you need someone to pray with you, have a question, or want to reach Pastor Tommy Lee, we'd love to hear from you." image="/photography/2026/prayer-pew.webp" imageAlt="Praying together at Springhill Pentecostal Church" position="center 35%" primary={{ text: 'Reach out to us', href: '#spc-contact-options' }} />

    <Section id="spc-contact-options">
      <Heading center eyebrow="Reach out" title="How can" accent="we help?" lede="Choose an option to send a message or request prayer. Please share only what you are comfortable sending through an online form." />
      <div className="spc-contact-actions"><ContactModal /><PrayerModal /></div>
      <p className="sh-note" style={{ textAlign: 'center' }}>Prefer to email Pastor Tommy Lee directly? <a href="mailto:pastor@spcwesson.com">pastor@spcwesson.com</a></p>
    </Section>

    <Section tone="sand">
      <Split>
        <Prose>
          <p className="sh-eyebrow">Find us</p>
          <h2>Join us <em>in Wesson.</em></h2>
          <p><strong>Springhill Pentecostal Church</strong><br />1090 Springhill Road<br />Wesson, MS 39191</p>
          <p>Sunday: 10:00 AM &amp; 6:00 PM<br />First Sunday: 2:00 PM only<br />Wednesday: 7:30 PM<br />Prayer gatherings: as announced</p>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn--forest">Get directions <span aria-hidden="true">↗</span></a>
        </Prose>
        <div className="sh-frame spc-reveal"><iframe title="Springhill Pentecostal Church map, Wesson MS" loading="lazy" src="https://maps.google.com/maps?q=1090+Springhill+Road+Wesson+MS+39191&output=embed" style={{ height: 400 }} /></div>
      </Split>
    </Section>

    <Section tone="forest">
      <Heading light center eyebrow="Hold on to the Word" title="What Scripture says" accent="about prayer." />
      <div className="sh-verses sh-verses--3">{scriptures.map(v => <blockquote key={v.cite} className="sh-verse spc-reveal"><p>{v.text}</p><cite>{v.cite}</cite></blockquote>)}</div>
    </Section>

    <Quote cite="James 5:16">“The effectual fervent prayer of a righteous man availeth much.”</Quote>
  </div>;
}
