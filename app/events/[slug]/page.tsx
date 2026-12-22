import { notFound, redirect } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getEventBySlug, events, isUpcomingEvent } from '@/lib/events';
import { PageHero, Cta, Section, Split, Heading, Prose, Lines, ArchPhoto, mapsUrl } from '@/components/Heritage';

export const dynamic = 'force-dynamic';
export async function generateStaticParams() { return events.map(event => ({ slug: event.slug })); }
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const event = getEventBySlug(params.slug);
  return event ? { title: `${event.title} | Springhill Pentecostal Church`, description: event.description } : { title: 'Event Not Found | Springhill Pentecostal Church' };
}

export default function EventDetailPage({ params }: { params: { slug: string } }) {
  const event = getEventBySlug(params.slug);
  if (!event) notFound();
  if (!isUpcomingEvent(event)) redirect('/events');
  if (event.detailsUrl) redirect(event.detailsUrl);
  return <div className="spc-subpage sh-page">
    <PageHero eyebrow={`${event.fullDate} · ${event.time}`} title={event.title} description={event.tagline || event.description} image={event.speakerImage ? undefined : '/church8.jpg'} imageAlt="Springhill Pentecostal Church congregation" primary={{ text: 'Event details', href: '#spc-event-detail' }} secondary={{ text: 'See all events', href: '/events' }} />
    <Section id="spc-event-detail">
      <Split>
        <div>
          <Heading eyebrow="You're invited" title="About this" accent="event." lede={event.description} />
          <Prose><p>{event.body}</p></Prose>
          {event.highlights && event.highlights.length > 0 && <Lines items={event.highlights.map((h, i) => ({ title: `0${i + 1}`, copy: h }))} />}
        </div>
        <aside className="sh-panel spc-reveal">
          <p className="sh-eyebrow sh-eyebrow--light">At a glance</p>
          <h3>{event.fullDate}</h3>
          <p><strong>{event.time}</strong>{event.location && <><br />{event.location}</>}{event.speaker && <><br />Speaker: {event.speaker}</>}{event.rescheduled && <><br />This event has been rescheduled.</>}</p>
          <a href={`/api/calendar/${event.slug}`} download={`${event.slug}.ics`} className="sh-btn sh-btn--gold">Add to calendar <span aria-hidden="true">↓</span></a>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="sh-link">Get directions <span aria-hidden="true">↗</span></a>
        </aside>
      </Split>
    </Section>
    <Section tone="sand">
      <Split flip>
        <Prose>
          <p className="sh-eyebrow">Find us</p>
          <h2>You&apos;re always welcome <em>at Springhill.</em></h2>
          <p><strong>Springhill Pentecostal Church</strong><br />1090 Springhill Road<br />Wesson, MS 39191</p>
          <Link href="/new-here" className="sh-link">Plan your visit <span aria-hidden="true">→</span></Link>
        </Prose>
        <ArchPhoto src={event.speakerImage ?? '/church-exterior.png'} alt={event.speakerImage ? (event.speaker ?? 'Guest speaker') : 'Exterior of Springhill Pentecostal Church'} position={event.speakerImage ? 'center 20%' : '32% center'} caption={event.speakerImage ? event.speaker : '1090 Springhill Road'} />
      </Split>
    </Section>
    <Cta eyebrow="We'd love to see you there" title="Come be part of the family." description="Have a question about this gathering? We're happy to help." primary={{ text: 'Contact us', href: '/prayer' }} secondary={{ text: 'All events', href: '/events' }} />
  </div>;
}
