import Link from 'next/link';
import { mapsUrl } from '@/components/Heritage';

const explore = [
  { href: '/new-here', label: 'Plan your visit' }, { href: '/about', label: 'About Springhill' },
  { href: '/beliefs', label: 'What we believe' }, { href: '/events', label: 'Events & calendar' },
  { href: '/blast', label: 'BLAST Kids' }, { href: '/services', label: 'Messages' },
  { href: '/give', label: 'Give' }, { href: '/prayer', label: 'Prayer & contact' },
];

export default function Footer() {
  return (
    <footer className="sh-footer spc-static-footer">
      <div className="sh-wrap">
        <div className="spc-footer-season"><p>Glory to God in the highest, and on earth peace, good will toward men.</p><small>Luke 2:14 · Merry Christmas from Springhill</small></div>
        <div className="sh-footer-grid">
          <div className="sh-footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-gold-transparent.png" alt="" aria-hidden="true" loading="lazy" />
            <div>
              <h3>Springhill Pentecostal Church</h3>
              <p>Rooted in the Word. Growing in faith. Together in Wesson, Mississippi since 1935.</p>
            </div>
          </div>
          <div>
            <h4>Visit</h4>
            <address>1090 Springhill Road<br />Wesson, MS 39191</address>
            <p style={{ marginTop: 10 }}><a href={mapsUrl} target="_blank" rel="noopener noreferrer">Get directions ↗</a></p>
            <p style={{ marginTop: 10 }}><a href="mailto:pastor@spcwesson.com">pastor@spcwesson.com</a></p>
          </div>
          <div>
            <h4>Service times</h4>
            <dl>
              <dt>Sunday</dt><dd>10:00 AM &amp; 6:00 PM</dd>
              <dt>First Sunday</dt><dd>2:00 PM only</dd>
              <dt>Wednesday</dt><dd>7:30 PM</dd>
              <dt>Prayer</dt><dd>As announced</dd>
            </dl>
          </div>
          <div>
            <h4>Explore</h4>
            <nav className="sh-footer-links" aria-label="Footer navigation">
              {explore.map(l => <Link key={l.href} href={l.href}>{l.label}</Link>)}
            </nav>
          </div>
        </div>
        <div className="sh-footer-bottom">
          <span>© {new Date().getFullYear()} Springhill Pentecostal Church</span>
          <nav aria-label="Social media">
            <a href="https://www.facebook.com/share/1GpFMM7VC2/" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://www.instagram.com/spcwesson" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://soundcloud.com/spcwesson" target="_blank" rel="noopener noreferrer">SoundCloud</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
