import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Section, Heading, Split, Prose, ArchPhoto, Lines, Quote, Cta, Faq, ServiceTimes, mapsUrl } from '@/components/Heritage';

export const metadata: Metadata = { title: 'Plan Your Visit | Springhill Pentecostal Church', description: 'Visiting Springhill Pentecostal Church in Wesson? Find our location, weekly service times, and what to expect before you come.' };

const expect = [
  { title: 'A genuine welcome', copy: "We're a church family who loves God and one another. You'll find friendly faces from the moment you arrive." },
  { title: 'Spirit-filled worship', copy: 'We sing, pray, and worship with expectation that God will move in our midst.' },
  { title: 'The Word preached straight', copy: 'Biblical teaching with clarity and conviction, and room to grow in your walk with God.' },
  { title: 'A place to belong', copy: "Whether you've been in church your whole life or this is your first visit, you're welcome here." },
];

export default function NewHerePage() {
  return <div className="spc-subpage sh-page">
    <PageHero eyebrow="Your first Sunday starts here" title="You're welcome" accent="here." description="You don't need to have it all figured out before walking through our doors. Come as you are. We'd love to meet you." image="/photography/2026/hands-raised.webp" imageAlt="Worship with hands raised at Springhill" position="center 38%" primary={{ text: 'Get directions', href: mapsUrl }} secondary={{ text: 'What to expect', href: '#what-to-expect' }} />
    <ServiceTimes />

    <Section id="what-to-expect">
      <Split>
        <div>
          <Heading eyebrow="Your first visit" title="Here's what" accent="to expect." lede="Visiting somewhere new can feel uncertain. We want your first visit to feel like coming home. No registration is needed." />
          <Lines items={expect} />
        </div>
        <ArchPhoto src="/photography/2026/preaching.webp" alt="Preaching during a service at Springhill" position="center 30%" caption="Welcome to Springhill" />
      </Split>
    </Section>

    <Section id="find-us" tone="sand">
      <Split flip>
        <Prose>
          <p className="sh-eyebrow">Find your way</p>
          <h2>We saved you <em>a seat.</em></h2>
          <p><strong>Springhill Pentecostal Church</strong><br />1090 Springhill Road<br />Wesson, Mississippi 39191</p>
          <p>Regular Sunday services are at 10:00 AM and 6:00 PM. On the first Sunday of each month we meet once, at <strong>2:00 PM</strong>, for Friends &amp; Family. Wednesday service begins at 7:30 PM.</p>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn--forest">Open directions <span aria-hidden="true">↗</span></a>
        </Prose>
        <ArchPhoto src="/church-exterior.png" alt="The church exterior, to help visitors recognize the building" position="32% center" caption="1090 Springhill Road" />
      </Split>
    </Section>

    <Quote cite="Matthew 11:28">“Come unto me, all ye that labour and are heavy laden, and I will give you rest.”</Quote>

    <Section>
      <Heading center eyebrow="Good to know" title="Questions before" accent="you come?" />
      <div className="sh-faq sh-faq--center">
        <Faq items={[
          { q: 'Do I need to register?', a: <p>No. You are welcome to attend any regular service without registering.</p> },
          { q: 'What time is the first-Sunday service?', a: <p>On the first Sunday of each month, our Friends &amp; Family service begins at 2:00 PM. It replaces the usual 10:00 AM and 6:00 PM services.</p> },
          { q: 'Is there something for my kids?', a: <p>Yes. BLAST Kids Church is our monthly kids church for ages 5–11. Dates are posted on the events calendar once confirmed. <Link href="/blast">Learn about BLAST</Link>.</p> },
          { q: 'When are prayer gatherings?', a: <p>Prayer gatherings are announced separately, often for Monday at 7:00 PM. Check the <Link href="/events">church calendar</Link> for confirmed dates.</p> },
          { q: 'Can I contact someone first?', a: <p>Of course. Visit our <Link href="/prayer">Prayer &amp; Contact page</Link> to send a note to Pastor Tommy Lee or share a prayer request.</p> },
        ]} />
      </div>
    </Section>

    <Cta eyebrow="We'll see you soon" title="There's a place for you here." description="Bring your family. Bring a friend. Come worship with us this week." primary={{ text: 'Find us on the map', href: mapsUrl }} secondary={{ text: 'Contact the church', href: '/prayer' }} />
  </div>;
}
