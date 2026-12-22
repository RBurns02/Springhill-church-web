import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArchPhoto, Cta, Heading, Lines, Prose, Section, ServiceTimes, Split, mapsUrl } from '@/components/Heritage';
import BlastHomeFeature from '@/components/BlastHomeFeature';
import { getGatheringDays } from '@/lib/schedule';
import { isChristmasSeason } from '@/lib/season';
import { ChristmasVerse } from '@/components/ChristmasArt';
import HomeStage from '@/components/HomeStage';
import ScrollStatement from '@/components/ScrollStatement';
import PhotoRibbon from '@/components/PhotoRibbon';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Springhill Pentecostal Church | Welcome Home | Wesson, MS',
  description: 'Find a place to worship and grow at Springhill Pentecostal Church in Wesson, Mississippi. Sunday 10 AM & 6 PM, Wednesday 7:30 PM. First Sundays at 2 PM only; prayer gatherings as announced.',
};

export default function HomePage() {
  const gatheringDays = getGatheringDays();
  const christmas = isChristmasSeason();
  return (
    <div className={christmas ? 'spc-site spc-site--christmas' : 'spc-site'}>
      <HomeStage
        lines={christmas ? ['O come, let us', 'adore Him.'] : ['There’s a place', 'for you here.']}
        description={christmas
          ? 'This Christmas, there’s a place for you at Springhill. Come worship with our church family and celebrate the birth of Jesus Christ.'
          : 'More than a Sunday service, Springhill is a church family. Come worship with us, find your people, and encounter the presence of God.'}
        primary={{ text: 'Plan your visit', href: '/new-here' }}
        secondary={{ text: 'Get to know us', href: '/about' }}
      />

      <ServiceTimes />

      {christmas && <ChristmasVerse />}

      <Section label="Welcome to Springhill">
        <ScrollStatement
          heading="Faith is better lived together."
          text="Whether you’ve grown up in church or this will be your first time through the doors, we would love to meet you."
        />
        <Split>
          <Prose>
            <p>We believe in repentance, baptism in Jesus&apos; name, and the infilling of the Holy Ghost, and we believe there&apos;s room for you to grow in your walk with God.</p>
            <ul className="sh-inline-list">
              <li><span><strong>Real community</strong>Friendly faces and a church family that will walk beside you.</span></li>
              <li><span><strong>Biblical preaching</strong>Faithful teaching from the Word of God.</span></li>
              <li><span><strong>Spirit-filled worship</strong>Heartfelt praise, prayer, and a genuine expectation that God moves.</span></li>
            </ul>
            <Link href="/about" className="sh-link">Our story <span aria-hidden="true">→</span></Link>
          </Prose>
          <div className="sh-welcome-photos">
            <ArchPhoto src="/photography/2026/hands-raised.webp" alt="Two women worship side by side at Springhill, one with her hand lifted" position="center 18%" />
            <div className="sh-stamp"><strong>1935</strong><small>Established in faith</small></div>
          </div>
        </Split>
      </Section>

      <Section tone="sand" label="Plan your first visit">
        <div className="sh-visit">
          <div>
            <Heading eyebrow="Your first visit" title="Come as you are." accent="Leave encouraged." lede="No registration needed. Here is what you need to know for your first Sunday." />
            <div className="sh-visit-actions">
              <Link href="/new-here" className="sh-btn sh-btn--forest">Plan your visit</Link>
              <a href={mapsUrl} className="sh-link" target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <Lines items={[
            { title: 'When', copy: 'Sundays at 10:00 AM and 6:00 PM, and Wednesdays at 7:30 PM. On the first Sunday of each month we meet once, at 2:00 PM.' },
            { title: 'Where', copy: '1090 Springhill Road in Wesson, Mississippi. The building is pictured below.' },
            { title: 'What to expect', copy: 'Heartfelt worship, prayer, and preaching from the Word of God, with a church family who is glad you came.' },
          ]} />
        </div>
        <figure className="sh-visit-photo spc-reveal">
          <Image src="/church-exterior.png" alt="The front of Springhill Pentecostal Church, with its covered entrance and white steeple" fill sizes="(max-width: 820px) 100vw, 1176px" style={{ objectFit: 'cover', objectPosition: 'center 14%' }} />
          <figcaption>1090 Springhill Road, Wesson, Mississippi</figcaption>
        </figure>
      </Section>

      <BlastHomeFeature />

      <section className="sh-section sh-section--forest sh-life" aria-label="Life at Springhill">
        <div className="sh-wrap">
          <Heading light eyebrow="A glimpse inside" title="Life at" accent="Springhill." lede="Real moments from our church family. This is what a place to belong looks like." />
        </div>
        <PhotoRibbon photos={[
          { src: '/photography/2026/worship-altar.webp', alt: 'Worship at the altar with hands raised', position: 'center 20%' },
          { src: '/photography/2026/singers.webp', alt: 'Singers leading worship at Springhill', position: 'center 15%' },
          { src: '/photography/2026/piano.webp', alt: 'Playing the piano during worship', position: 'center 12%' },
          { src: '/photography/2026/preaching-floor.webp', alt: 'Preaching during a Springhill service', position: 'center 30%' },
          { src: '/photography/2026/sanctuary-worship.webp', alt: 'Hands lifted in worship in the sanctuary', position: 'center 45%' },
          { src: '/photography/2026/praise.webp', alt: 'Leading praise during a service', position: 'center 20%' },
          { src: '/photography/2026/guitar.webp', alt: 'Playing guitar during a service', position: '30% 25%' },
          { src: '/photography/2026/pulpit.webp', alt: 'Preaching from the pulpit', position: 'center 15%' },
          { src: '/photography/2026/altar-worship.webp', alt: 'Worship at the front of the sanctuary', position: 'center 30%' },
          { src: '/photography/2026/band.webp', alt: 'Singing with the band during worship', position: 'left center' },
        ]} />
      </section>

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

      <section className="sh-section sh-section--ivory sh-week" aria-label="Messages and upcoming gatherings">
        <div className="sh-wrap sh-week-grid">
          <div className="sh-week-listen spc-reveal">
            <h2>Listen to a message.</h2>
            <p>Carry the Word with you through the week. Listen to recent preaching from Springhill.</p>
            <div className="sh-week-player"><iframe title="Springhill Pentecostal Church sermons on SoundCloud" loading="lazy" allow="autoplay" src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/spcwesson&color=%23173e31&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false" /></div>
            <Link href="/services" className="sh-link">Browse all messages <span aria-hidden="true">→</span></Link>
          </div>
          <div className="sh-week-next spc-reveal">
            <h2>Coming up at Springhill.</h2>
            <p>From Sunday services to special gatherings, we want you to feel part of the family.</p>
            <ol className="sh-week-days">
              {gatheringDays.map(day => (
                <li key={day.key}>
                  <time dateTime={day.key} className="sh-week-date"><span>{day.weekday}</span><strong>{day.day}</strong><span>{day.month}</span></time>
                  <ul>
                    {day.items.map(item => (
                      <li key={`${item.title}-${item.time}`}>
                        {item.href ? <Link href={item.href}>{item.title}</Link> : <span>{item.title}</span>}
                        <em>{item.time}</em>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <Link href="/events" className="sh-link">See the church calendar <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <Cta eyebrow="We're here for you" title="Can we pray with you?" description="Whatever you're facing, we believe prayer changes things. Let us stand with you." primary={{ text: 'Send a prayer request', href: '/prayer' }} secondary={{ text: 'What we believe', href: '/beliefs' }} />
    </div>
  );
}
