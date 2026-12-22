import type { Metadata } from 'next';
import { PageHero, Section, Heading, Cards, Quote, Cta } from '@/components/Heritage';

export const metadata: Metadata = { title: 'Messages & Sermons | Springhill Pentecostal Church', description: 'Hear recent preaching and Biblical teaching from Springhill Pentecostal Church in Wesson, Mississippi, on SoundCloud.' };

const player = 'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/spcwesson&color=%23173e31&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=true';

export default function MessagesPage() {
  return <div className="spc-subpage sh-page">
    <PageHero eyebrow="From the pulpit" title="Let the Word" accent="go with you." description="At home, on the road, or catching up on a service you missed: listen to Biblical preaching from Springhill." image="/photography/2026/pulpit.webp" imageAlt="Preaching at Springhill Pentecostal Church" position="center 12%" primary={{ text: 'Listen to sermons', href: '#spc-sermons' }} secondary={{ text: 'Visit us in person', href: '/new-here' }} />

    <Section id="spc-sermons" tone="ivory">
      <Heading eyebrow="Listen anytime" title="Recent" accent="messages." lede="Browse and play Springhill's published sermons below, provided by SoundCloud." />
      <div className="sh-frame spc-sermon-player"><iframe title="Springhill Pentecostal Church sermons on SoundCloud" src={player} scrolling="no" allow="autoplay" loading="lazy" style={{ minHeight: 540 }} /></div>
      <p className="sh-note"><a href="https://soundcloud.com/spcwesson" target="_blank" rel="noopener noreferrer" className="sh-link">Open all recordings on SoundCloud <span aria-hidden="true">↗</span></a></p>
    </Section>

    <Quote cite="Romans 10:17">“So then faith cometh by hearing, and hearing by the word of God.”</Quote>

    <Section>
      <Heading eyebrow="Every week" title="More than" accent="a recording." lede="The sermons online are an extension of the worship and fellowship we share together." />
      <Cards columns={3} items={[
        { title: 'Faithful preaching', copy: 'Messages centered on Scripture and the Apostolic faith.' },
        { title: 'Listen wherever you are', copy: 'Stream from a phone, tablet, or computer through SoundCloud.' },
        { title: 'Come experience it', copy: 'Join us in person for worship, prayer, and the Word.' },
      ]} />
    </Section>

    <Cta eyebrow="Join us this Sunday" title="There's nothing like being in the room." description="Sunday services begin at 10:00 AM and 6:00 PM, except the first Sunday of the month at 2:00 PM only." primary={{ text: 'Plan your visit', href: '/new-here' }} secondary={{ text: 'Send a prayer request', href: '/prayer' }} />
  </div>;
}
