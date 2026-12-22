import type { Metadata } from 'next';
import Link from 'next/link';
import EventCalendar from '@/components/EventCalendar';
import { getUpcomingEvents } from '@/lib/events';
import { PageHero, Section, Heading, Cta, ServiceTimes } from '@/components/Heritage';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Events & Calendar | Springhill Pentecostal Church', description: 'See upcoming events and the church calendar at Springhill Pentecostal Church, Wesson, Mississippi.' };
export default function EventsPage() {
  const upcoming = getUpcomingEvents();
  return <div className="spc-subpage sh-page">
    <PageHero eyebrow="Gather with us" title="Life happens" accent="together." description="From weekly services to special gatherings, there's always a place for you at Springhill." image="/photography/2026/altar-worship.webp" imageAlt="The Springhill church family worshipping together" position="center 35%" primary={{ text: 'View the calendar', href: '#spc-calendar' }} secondary={{ text: 'Plan your visit', href: '/new-here' }} />
    <ServiceTimes />

    <Section id="spc-upcoming" tone="ivory">
      <Heading eyebrow="Save the date" title="Upcoming" accent="special events." lede="Special services and BLAST dates appear here once they are confirmed, along with any one-week changes to the regular schedule." />
      <div className="spc-event-list">{upcoming.length ? upcoming.map(event=><article className="spc-event-row" key={event.slug}><div className="spc-event-date-card"><span>{event.month}</span><strong>{event.day}</strong></div><div className="spc-event-row-body">{event.speakerImage && <img src={event.speakerImage} alt={`Guest speaker: ${event.speaker ?? event.title}`} loading="lazy" style={{float:"right",width:"min(28%, 128px)",height:"auto",borderRadius:12,margin:"0 0 12px 16px",objectFit:"contain"}} />}<p className="sh-eyebrow">{event.category}{event.rescheduled ? ' · Rescheduled' : ''}</p><h3>{event.title}</h3><p>{event.fullDate} · {event.time}</p><p>{event.description}</p><Link href={event.detailsUrl ?? `/events/${event.slug}`} className="sh-link">Event details <span aria-hidden="true">→</span></Link></div></article>) : <div className="spc-event-empty"><p className="sh-eyebrow">This month</p><h3>No special events currently listed.</h3><p>We have no confirmed special-event dates to display. The calendar below shows regular worship services. For updates on BLAST Kids Church and other gatherings, follow our announcements or contact us.</p><div className="spc-upcoming-actions"><Link href="/blast" className="sh-link">About BLAST Kids <span aria-hidden="true">→</span></Link><a href="https://www.facebook.com/share/1GpFMM7VC2/" target="_blank" rel="noopener noreferrer" className="sh-link">Church announcements <span aria-hidden="true">↗</span></a></div></div>}</div>
    </Section>

    <Section id="spc-calendar">
      <Heading eyebrow="Church calendar" title="Find a time" accent="to join us." lede="Select a day for service details. Prayer gatherings are announced separately." />
      <div className="spc-calendar-shell"><EventCalendar /></div>
    </Section>

    <Section tone="sand">
      <div className="sh-banner spc-reveal">
        <div><p className="sh-eyebrow">Children's ministry · Ages 5–11</p><h3>BLAST Kids Church</h3><p>Our monthly kids church: Bible stories, worship, and a whole lot of adventure.</p></div>
        <Link href="/blast" className="sh-btn sh-btn--forest">Learn about BLAST <span aria-hidden="true">→</span></Link>
      </div>
    </Section>

    <Cta eyebrow="See you at Springhill" title="You are always welcome." description="Have a question about an event, or need more information about the church? We'd love to hear from you." primary={{ text: 'Contact us', href: '/prayer' }} secondary={{ text: 'Plan your visit', href: '/new-here' }} />
  </div>;
}
