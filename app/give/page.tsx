import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, Section, Heading, Split, Prose, ArchPhoto, Cards, Lines, Quote, Cta } from '@/components/Heritage';

export const metadata: Metadata = { title: 'Give | Springhill Pentecostal Church', description: 'Learn about giving to the work of Springhill Pentecostal Church, in person or through Tithe.ly.' };
const GIVE_URL = 'https://give.tithe.ly/?formId=b092eb22-6865-11ee-90fc-1260ab546d11'; // Verified public giving form for Springhill Pentecostal Church, Wesson.
const MY_CHURCH_URL = 'https://give.tithe.ly/my-church'; // Existing donor My Church portal.
const uses = [
  { title: 'Worship & ministry', copy: 'Helping make regular worship services, Biblical teaching, and music ministry possible.' },
  { title: 'Missions', copy: 'Supporting the spread of the Gospel and mission work beyond our community.' },
  { title: 'Outreach', copy: 'Serving our neighbors through local church events and outreach.' },
  { title: 'Church operations', copy: 'Maintaining the facilities and resources needed to continue the ministry.' },
];

export default function GivePage() {
  return <div className="spc-subpage sh-page">
    <PageHero eyebrow="Giving & generosity" title="Giving is an act" accent="of worship." description="We give because we believe in what God is doing through His church, in Wesson and beyond." image="/photography/2026/piano.webp" imageAlt="Music ministry at Springhill Pentecostal Church" position="center 6%" primary={{ text: 'Give online', href: GIVE_URL }} secondary={{ text: 'Other ways to give', href: '#ways-to-give' }} />

    <Section>
      <Split>
        <Prose>
          <p className="sh-eyebrow">Why we give</p>
          <h2>Generosity has <em>a purpose.</em></h2>
          <p>Giving is an expression of worship and trust. Through tithes and offerings, our church family helps provide for preaching, missions, outreach, youth ministry, music, and the work of Springhill Pentecostal Church.</p>
          <p>We are thankful for everyone who supports the ministry and helps us serve our community with the love of Christ.</p>
          <Link href="/prayer" className="sh-link">Questions about giving? <span aria-hidden="true">→</span></Link>
        </Prose>
        <ArchPhoto src="/photography/2026/sanctuary-worship.webp" alt="Worship in the sanctuary at Springhill" position="center 45%" />
      </Split>
    </Section>

    <Section tone="sand">
      <Heading eyebrow="Where it goes" title="Supporting the work" accent="of the church." lede="From worship on Sunday to ministry throughout the week, your giving plays a part." />
      <Cards items={uses} />
    </Section>

    <Section id="ways-to-give">
      <Heading eyebrow="Ways to give" title="Give in the way that" accent="works for you." />
      <Split>
        <div className="sh-panel spc-reveal">
          <p className="sh-eyebrow sh-eyebrow--light">Online giving</p>
          <h3>Give through Tithe.ly</h3>
          <p>Give directly to <strong>Springhill Pentecostal Church in Wesson, Mississippi</strong> using our Tithe.ly giving form. There's no need to search for the church.</p>
          <a href={GIVE_URL} target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn--gold">Give now to Springhill <span aria-hidden="true">↗</span></a>
          <small>Opens Springhill Pentecostal Church's dedicated Tithe.ly form in a new tab.</small>
          <a href={MY_CHURCH_URL} target="_blank" rel="noopener noreferrer" className="sh-link">Already giving? Open My Church <span aria-hidden="true">↗</span></a>
          <small>For returning donors who want to sign in or manage giving through Tithe.ly.</small>
        </div>
        <Lines items={[
          { title: 'Give in person', copy: 'Bring your tithe or offering to a service at Springhill. Offering envelopes are available.' },
          { title: 'Mail a check', copy: 'Make checks payable to Springhill Pentecostal Church and mail to 1090 Springhill Road, Wesson, MS 39191.' },
        ]} />
      </Split>
    </Section>

    <Section tone="ivory">
      <Heading eyebrow="From Scripture" title="What the Bible says" accent="about giving." />
      <div className="sh-verses">
        <blockquote className="sh-verse spc-reveal"><p>“Bring ye all the tithes into the storehouse, that there may be meat in mine house, and prove me now herewith, saith the LORD of hosts, if I will not open you the windows of heaven, and pour you out a blessing.”</p><cite>Malachi 3:10</cite></blockquote>
        <blockquote className="sh-verse spc-reveal"><p>“Honour the LORD with thy substance, and with the firstfruits of all thine increase: So shall thy barns be filled with plenty.”</p><cite>Proverbs 3:9–10</cite></blockquote>
      </div>
    </Section>

    <Quote cite="2 Corinthians 9:7">“Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.”</Quote>
    <Cta eyebrow="Questions?" title="We're happy to help." description="Questions about giving or reaching the church office? Please get in touch." primary={{ text: 'Contact us', href: '/prayer' }} />
  </div>;
}
