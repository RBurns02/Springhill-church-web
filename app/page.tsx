import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArchPhoto, Cards, Cta, Heading, Prose, Section, ServiceTimes, Split } from '@/components/Heritage';
import BlastHomeFeature from '@/components/BlastHomeFeature';
import { getUpcomingEvents } from '@/lib/events';
import { isChristmasSeason } from '@/lib/season';
import { ChristmasSnow, ChristmasVerse, ChristmasWreath } from '@/components/ChristmasArt';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Springhill Pentecostal Church | Welcome Home | Wesson, MS',
  description: 'Find a place to worship and grow at Springhill Pentecostal Church in Wesson, Mississippi. Sunday 10 AM & 6 PM, Wednesday 7:30 PM. First Sundays at 2 PM only; prayer gatherings as announced.',
};

export default function HomePage() {
  const upcomingEvents = getUpcomingEvents().slice(0, 2);
  const christmas = isChristmasSeason();
  return (
    <div className={christmas ? 'spc-site spc-site--christmas' : 'spc-site'}>
      <section className="spc-hero spc-hero--unified" aria-labelledby="spc-hero-heading">
        {christmas && <ChristmasSnow />}
        <div className="spc-hero-copy">
          <p className="spc-eyebrow">{christmas ? 'Christmas at Springhill' : 'Wesson, Mississippi'} <span aria-hidden="true">·</span> Est. 1935</p>
          <div className="spc-hero-mark" aria-hidden="true" />
          <h1 id="spc-hero-heading" className="spc-display">{christmas ? <>O come, let us <em>adore Him.</em></> : <>There&apos;s a place for <em>you here.</em></>}</h1>
          {christmas ? (
            <>
              <p className="spc-hero-description">This Christmas, there&apos;s a place for you at Springhill. Come worship with our church family and celebrate the birth of Jesus Christ.</p>
              <p className="spc-xmas-hero-verse">For unto us a child is born, unto us a son is given.<cite>Isaiah 9:6</cite></p>
            </>
          ) : (
            <p className="spc-hero-description">More than a Sunday service, Springhill is a church family. Come worship with us, find your people, and encounter the presence of God.</p>
          )}
          <div className="spc-hero-actions">
            <Link href="/new-here" className="spc-button spc-button--green">Plan Your Visit <span className="spc-arrow" aria-hidden="true">↗</span></Link>
            <Link href="/about" className="spc-button spc-button--outline">Get to Know Us <span className="spc-arrow" aria-hidden="true">→</span></Link>
          </div>
          <p className="spc-hero-footnote"><span aria-hidden="true" /> Everyone is welcome. No registration needed.</p>
        </div>
        <div className="spc-hero-photo spc-logo-hero">
          {christmas && <ChristmasWreath />}
          <Image className="spc-hero-logo-image" src="/logo-gold-transparent.png" alt="Springhill Pentecostal Church logo" fill priority sizes="(max-width: 720px) 100vw, 48vw" />
          <p className="spc-logo-hero-eyebrow">Springhill Pentecostal Church · Wesson, Mississippi</p>
          <p className="spc-logo-hero-footnote">Rooted in faith since 1935</p>
        </div>
      </section>

      <ServiceTimes />

      {christmas && <ChristmasVerse />}

      <Section label="Welcome to Springhill">
        <Split>
          <Prose>
            <p className="sh-eyebrow">Welcome home</p>
            <h2>Faith is better lived <em>together.</em></h2>
            <p>Whether you&apos;ve grown up in church or this will be your first time through the doors, we would love to meet you. We believe in repentance, baptism in Jesus&apos; name, and the infilling of the Holy Ghost, and we believe there&apos;s room for you to grow in your walk with God.</p>
            <ul className="sh-inline-list">
              <li><span><strong>Real community</strong>Friendly faces and a church family that will walk beside you.</span></li>
              <li><span><strong>Biblical preaching</strong>Faithful teaching from the Word of God.</span></li>
              <li><span><strong>Spirit-filled worship</strong>Heartfelt praise, prayer, and a genuine expectation that God moves.</span></li>
            </ul>
            <Link href="/about" className="sh-link">Our story <span aria-hidden="true">→</span></Link>
          </Prose>
          <div className="sh-welcome-photos">
            <ArchPhoto src="/photography/2026/worship-together.webp" alt="The Springhill congregation worshipping together" position="center 35%" />
            <div className="sh-stamp"><strong>1935</strong><small>Established in faith</small></div>
          </div>
        </Split>
      </Section>

      <Section tone="sand" label="Plan your first visit">
        <Heading center eyebrow="Your first visit" title="Come as you are." accent="Leave encouraged." lede="No registration needed. Here is what you need to know for your first Sunday." />
        <Cards columns={3} items={[
          { title: 'When', copy: 'Sundays at 10:00 AM and 6:00 PM, and Wednesdays at 7:30 PM. On the first Sunday of each month we meet once, at 2:00 PM.' },
          { title: 'Where', copy: '1090 Springhill Road in Wesson, Mississippi. Directions and a photo of the building are on our visit page.' },
          { title: 'What to expect', copy: 'Heartfelt worship, prayer, and preaching from the Word of God, with a church family who is glad you came.' },
        ]} />
        <div className="sh-center-action"><Link href="/new-here" className="sh-btn sh-btn--forest">Plan your visit <span aria-hidden="true">→</span></Link></div>
      </Section>

      <BlastHomeFeature />

      <Section tone="forest" label="Life at Springhill">
        <Heading light eyebrow="A glimpse inside" title="Life at" accent="Springhill." lede="Real moments from our church family. This is what a place to belong looks like." />
        <div className="sh-gallery">
          {[
            { src: '/photography/2026/worship-altar.webp', alt: 'Worship at the altar with hands raised', caption: 'Gathered in His presence', position: 'center 20%' },
            { src: '/photography/2026/singers.webp', alt: 'Singers leading worship at Springhill', caption: 'Heartfelt music', position: 'center 15%' },
            { src: '/photography/2026/preaching-floor.webp', alt: 'Preaching during a Springhill service', caption: 'The Word preached', position: 'center 30%' },
            { src: '/photography/2026/praise.webp', alt: 'Leading praise during a service', caption: 'Lifting up praise', position: 'center 20%' },
          ].map(photo => (
            <figure className="sh-gallery-item spc-reveal" key={photo.src}>
              <div><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 820px) 50vw, 280px" style={{ objectFit: 'cover', objectPosition: photo.position }} /></div>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section label="Our pastor">
        <Split flip>
          <Prose>
            <p className="sh-eyebrow">Our pastor and first lady</p>
            <h2>Meet Tommy &amp; <em>Lori Lee.</em></h2>
            <p>Pastor Tommy Lee and his wife Lori have led Springhill with faithfulness, humility, and a heart for the people of this community. His door is open to longtime members and first-time visitors alike.</p>
            <Link href="/about" className="sh-link">About Springhill <span aria-hidden="true">→</span></Link>
          </Prose>
          <ArchPhoto src="/photography/spc-pastor-cropped.webp" alt="Pastor Tommy and First Lady Lori Lee" position="center 30%" caption="Pastor Tommy & Lori Lee" />
        </Split>
      </Section>

      <section className="spc-connection" aria-label="Sermons and upcoming events">
        <div className="spc-container spc-connection-grid">
          <div className="spc-message-panel spc-reveal">
            <p className="spc-eyebrow spc-eyebrow--green">From the pulpit</p>
            <h2>Listen to a message.</h2>
            <p>Carry the Word with you through the week. Listen to recent preaching from Springhill.</p>
            <div className="spc-audio-player"><iframe title="Springhill Pentecostal Church sermons on SoundCloud" loading="lazy" allow="autoplay" src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/spcwesson&color=%23173e31&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false" /></div>
            <Link href="/services" className="spc-text-link">Browse all messages <span className="spc-arrow" aria-hidden="true">→</span></Link>
          </div>
          <div className="spc-events-panel spc-reveal">
            <p className="spc-eyebrow spc-eyebrow--green">Gather with us</p>
            <h2>There&apos;s always a place for you.</h2>
            <p>From Sunday services to special gatherings, we want you to feel part of the family.</p>
            <div className="spc-events-content">
              {upcomingEvents.length === 0 ? (
                <><strong>Join us this week</strong><p>No special gatherings are currently announced. Sunday and Wednesday services continue, and new BLAST dates will be listed when confirmed.</p></>
              ) : upcomingEvents.map(event => (
                <div key={event.slug} className="mb-5 last:mb-0">
                  <p className="spc-event-date">{event.fullDate} · {event.time}</p>
                  <strong>{event.title}</strong><p>{event.description}</p>
                  <Link href={event.detailsUrl ?? `/events/${event.slug}`} className="spc-text-link" style={{marginTop: 12}}>Event details <span aria-hidden="true">→</span></Link>
                </div>
              ))}
            </div>
            <Link href="/events" className="spc-text-link">See the church calendar <span className="spc-arrow" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <Cta eyebrow="We're here for you" title="Can we pray with you?" description="Whatever you're facing, we believe prayer changes things. Let us stand with you." primary={{ text: 'Send a prayer request', href: '/prayer' }} secondary={{ text: 'What we believe', href: '/beliefs' }} />
    </div>
  );
}
