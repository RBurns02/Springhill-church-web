import { PageHero } from '@/components/Heritage';
export default function NotFound() {
  return <div className="spc-subpage sh-page"><PageHero eyebrow="Page not found · 404" title="Let's get you" accent="back home." description="That page isn't available, but you're always welcome at Springhill." primary={{ text: 'Back to the homepage', href: '/' }} secondary={{ text: 'Plan your visit', href: '/new-here' }} /></div>;
}
