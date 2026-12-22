import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Section, Heading, Split, Prose, ArchPhoto, Cards, Quote, Cta } from '@/components/Heritage';

export const metadata: Metadata = { title: 'About Springhill | Springhill Pentecostal Church', description: 'Discover the story, heart, and people of Springhill Pentecostal Church in Wesson, Mississippi, established in 1935.' };

const values = [
  { title: 'Rooted in the Word', copy: 'Everything we do flows from Scripture. The Bible is our final authority for life, faith, and worship.' },
  { title: 'Hungry for His presence', copy: 'Every service, prayer meeting, and gathering is an opportunity to encounter God.' },
  { title: 'Family, not a program', copy: 'We celebrate together, carry burdens together, and grow together.' },
  { title: 'Open to everyone', copy: 'No perfect people required. God meets people where they are and walks with them from there.' },
];

export default function AboutPage() {
  return <div className="spc-subpage sh-page">
    <PageHero eyebrow="Our church · Est. 1935" title="Rooted in faith." accent="Growing together." description="For generations, Springhill has been a place of worship, prayer, and family in Wesson, Mississippi." image="/church-exterior.png" imageAlt="Exterior of Springhill Pentecostal Church in Wesson, Mississippi" position="30% 55%" primary={{ text: 'Plan your visit', href: '/new-here' }} secondary={{ text: 'What we believe', href: '/beliefs' }} />

    <Section>
      <Split>
        <Prose>
          <p className="sh-eyebrow">Our story</p>
          <h2>A church family <em>since 1935.</em></h2>
          <p>Springhill Pentecostal Church has been a beacon of faith in Wesson, Mississippi since 1935. For generations, this has been a place where the Holy Ghost moves, families are built, and lives are changed by the power of God.</p>
          <p>What started as a gathering of believers hungry for God has grown into a community rooted in Apostolic truth and deep love for one another. The same message of Jesus Christ continues today.</p>
          <Link href="/beliefs" className="sh-link">Read what we believe <span aria-hidden="true">→</span></Link>
        </Prose>
        <ArchPhoto src="/photography/2026/praying-together.webp" alt="Church members praying together at Springhill" position="center 40%" caption="Worship at Springhill · Wesson, Mississippi" />
      </Split>
    </Section>

    <Section tone="sand">
      <Heading eyebrow="The heart of Springhill" title="What we're" accent="about." lede="Our mission has always been rooted in God's Word and carried out through people who love one another." />
      <Cards items={values} />
    </Section>

    <Section>
      <Split flip>
        <Prose>
          <p className="sh-eyebrow">Our pastor and first lady</p>
          <h2>Tommy &amp; <em>Lori Lee</em></h2>
          <p>Pastor Tommy Lee and his wife Lori have led Springhill with faithfulness, humility, and a heart for the people of this community.</p>
          <p>Pastor Lee's preaching is marked by a love for the Word and genuine compassion for souls. His door is open to longtime members and first-time visitors alike.</p>
          <a href="mailto:pastor@spcwesson.com" className="sh-link">Email Pastor Tommy Lee <span aria-hidden="true">↗</span></a>
        </Prose>
        <ArchPhoto src="/photography/spc-pastor-cropped.webp" alt="Pastor Tommy and First Lady Lori Lee" position="center 30%" caption="Pastor Tommy & Lori Lee" />
      </Split>
    </Section>

    <Section tone="forest">
      <Heading light eyebrow="The Apostolic message" title="What we" accent="preach." lede="We are a Oneness Pentecostal church. We preach the new birth as recorded in the book of Acts." />
      <div className="sh-steps">
        {[{ title: 'Repentance', ref: 'Luke 24:47 · Acts 2:38' }, { title: 'Baptism in Jesus’ name', ref: 'Acts 2:38 · Acts 19:5' }, { title: 'The Holy Ghost', ref: 'Acts 2:4 · Acts 2:38' }].map((v, i) => <div className="sh-step spc-reveal" key={v.title}><span aria-hidden="true">0{i + 1}</span><h3>{v.title}</h3><p>{v.ref}</p></div>)}
      </div>
      <div className="sh-center-action"><Link href="/beliefs" className="sh-btn sh-btn--ghost-light">Our full statement of faith <span aria-hidden="true">→</span></Link></div>
    </Section>

    <Quote cite="Acts 2:42">“And they continued stedfastly in the apostles' doctrine and fellowship, and in breaking of bread, and in prayers.”</Quote>
    <Cta eyebrow="You're invited" title="Come be part of the family." description="Join us for a service, bring a friend, or get in touch first. We'd be glad to meet you." primary={{ text: 'Plan your visit', href: '/new-here' }} secondary={{ text: 'Contact us', href: '/prayer' }} />
  </div>;
}
