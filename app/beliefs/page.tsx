import type { Metadata } from 'next';
import { PageHero, Section, Heading, Quote, Cta, Faq } from '@/components/Heritage';

export const metadata: Metadata = { title: 'What We Believe | Springhill Pentecostal Church', description: 'Our statement of Apostolic Pentecostal faith, including the Bible, one God, Jesus Christ, salvation, baptism, the Holy Ghost, prayer, and holy living.' };

// Original doctrinal statements and references retained, not rewritten into an abbreviated statement.
const beliefs = [
  { title:'The Bible', refs:'2 Timothy 3:15–17', body:`The Bible is divinely inspired and God-breathed. It is true in all that it teaches. As the infallible Word of God, it is our primary authority for what we believe and teach, and how we live our lives. "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness: That the man of God may be perfect, throughly furnished unto all good works." (2 Tim. 3:16–17)` },
  { title:'One God', refs:'Deuteronomy 6:4 · Isaiah 44:6–8 · Colossians 2:9 · Ephesians 4:5–6', body:`We strictly adhere to the Scriptural teaching of the Oneness of God found in Deuteronomy 6:4: "Hear, O Israel: The LORD our God is one LORD." The New Testament agrees with the Old Testament. Paul wrote: "One Lord, one faith, one baptism, One God and Father of all, who is above all, and through all, and in you all." (Eph. 4:5–6) All the fullness of the Godhead dwells bodily in Jesus Christ. (Col. 2:9)` },
  { title:'Jesus Christ', refs:'John 1:1–14 · Colossians 2:9 · Philippians 2:9–11', body:`We believe that Jesus Christ is the Son of God and God manifest in the flesh. "In the beginning was the Word, and the Word was with God, and the Word was God... And the Word was made flesh, and dwelt among us." (John 1:1, 14) He is the only Saviour: "Neither is there salvation in any other: for there is none other name under heaven given among men, whereby we must be saved." (Acts 4:12)` },
  { title:'Salvation', refs:'Romans 3:23 · Ephesians 2:8–9 · Acts 2:38', body:`Everyone has sinned and is in need of salvation. "For all have sinned, and come short of the glory of God." (Rom. 3:23) Salvation comes by grace through faith based on the atoning sacrifice of Jesus Christ. "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God." (Eph. 2:8) The new birth experience is received through obedience to the Gospel of Jesus Christ.` },
  { title:'Repentance', refs:'Luke 24:47 · Acts 2:38 · 2 Peter 3:9', body:`We must repent — turn away from sin and toward God. Jesus said: "Repentance and remission of sins should be preached in his name among all nations, beginning at Jerusalem." (Luke 24:47) The Lord is "not willing that any should perish, but that all should come to repentance." (2 Pet. 3:9) Repentance is a sincere change of heart and direction, turning from sin and surrendering to Christ.` },
  { title:'Water Baptism in Jesus’ Name', refs:'Acts 2:38 · Acts 8:16 · Acts 10:48 · Acts 19:5', body:`We must be water-baptized by immersion in the name of Jesus Christ for the remission of sins. Peter declared: "Repent, and be baptized every one of you in the name of Jesus Christ for the remission of sins, and ye shall receive the gift of the Holy Ghost." (Acts 2:38) Throughout the book of Acts, every recorded baptism was performed in the name of Jesus Christ.` },
  { title:'Receiving the Holy Ghost', refs:'Acts 2:4 · Acts 2:38–39 · John 7:37–39', body:`We are promised the gift of the Holy Ghost with the evidence of speaking in other tongues as the Spirit gives utterance. "And they were all filled with the Holy Ghost, and began to speak with other tongues, as the Spirit gave them utterance." (Acts 2:4) Jesus promised: "He that believeth on me, as the scripture hath said, out of his belly shall flow rivers of living water." (John 7:38) This gift is available to all who believe.` },
  { title:'Holy Living', refs:'1 Corinthians 6:19–20 · 2 Corinthians 7:1 · Galatians 5:22–26', body:`As Christians we are called to live holy lives, set apart for God both inwardly and outwardly. "What? know ye not that your body is the temple of the Holy Ghost which is in you, which ye have of God, and ye are not your own? For ye are bought with a price: therefore glorify God in your body, and in your spirit, which are God's." (1 Cor. 6:19–20) We are empowered to live godly lives through the Holy Ghost.` },
  { title:'Prayer', refs:'Philippians 4:6 · James 5:14–16 · 1 Thessalonians 5:17', body:`We believe in the power and necessity of prayer. "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God." (Phil. 4:6) We are commanded to "pray without ceasing." (1 Thes. 5:17) In every service, those who are ill are invited to come forward and be anointed with oil and prayed over. "The prayer of faith shall save the sick." (James 5:15)` },
  { title:'The Church', refs:'Acts 2:42–47 · 1 Corinthians 12:27 · Ephesians 4:11–16', body:`The Church is the body of Christ — a community of Spirit-filled believers who gather together for worship, teaching, fellowship, and the breaking of bread. "And they continued stedfastly in the apostles' doctrine and fellowship, and in breaking of bread, and in prayers." (Acts 2:42) God has set apostles, prophets, evangelists, pastors, and teachers in the Church for the edifying of the body. (Eph. 4:11–12)` },
  { title:'The Return of Christ', refs:'Acts 1:11 · 1 Thessalonians 4:16–17 · Revelation 20:11–15', body:`We believe that Jesus Christ is coming again. The angels declared: "This same Jesus, which is taken up from you into heaven, shall so come in like manner as ye have seen him go into heaven." (Acts 1:11) "For the Lord himself shall descend from heaven with a shout... and the dead in Christ shall rise first: Then we which are alive and remain shall be caught up together with them in the clouds, to meet the Lord in the air." (1 Thes. 4:16–17)` },
];

export default function BeliefsPage() {
  return <div className="spc-subpage sh-page">
    <PageHero eyebrow="What we believe" title="Faith built on" accent="the Word." description="Our beliefs are rooted in Scripture and the foundational truths of Apostolic Pentecostal faith." image="/photography/2026/prayer-circle.webp" imageAlt="Men praying together at Springhill Pentecostal Church" position="center 14%" primary={{ text: 'Read our statement of faith', href: '#statement-of-faith' }} secondary={{ text: 'Ask us a question', href: '/prayer' }} />

    <Section>
      <Heading eyebrow="Our foundation" title="Jesus Christ is" accent="the center." />
      <p className="sh-statement spc-reveal">We believe that Jesus is the name of the Father, the Son, and the Holy Ghost. (Mat. 28:19; John 5:43, 10:30, 12:45, 14:8–9; Phil. 2:9–11) All the fullness of the Godhead rests bodily in Jesus Christ. (Col. 2:9) We believe salvation is a free gift to all who repent of their sins, are baptized in the name of the Lord Jesus Christ, and are filled with the Holy Ghost by the evidence of speaking in other tongues as the Spirit gives the utterance. (Acts 2:38, 4:12, 10:44–48; Eph. 2:8, 4:5) We believe that we are chosen people, separated from the world; and that we should live a holy life both inwardly and outwardly. (1 Pet. 2:9; 2 Cor. 6:17–18)</p>
    </Section>

    <Section tone="forest">
      <Heading light eyebrow="The Apostolic message" title="What does Pentecostal" accent="mean?" lede="On the Day of Pentecost, Peter proclaimed the new birth: repentance, baptism in Jesus' name, and the gift of the Holy Ghost. We believe these promises are for people today, just as they were for those first believers." />
      <div className="sh-steps">
        {[{ title: 'Repentance', ref: 'Luke 24:47 · Acts 2:38' }, { title: 'Baptism in Jesus’ name', ref: 'Acts 2:38 · Acts 19:5' }, { title: 'Receiving the Holy Ghost', ref: 'Acts 2:4 · Acts 2:38' }].map((v, i) => <div className="sh-step spc-reveal" key={v.title}><span aria-hidden="true">0{i + 1}</span><h3>{v.title}</h3><p>{v.ref}</p></div>)}
      </div>
    </Section>

    <Section id="statement-of-faith" tone="ivory">
      <Heading eyebrow="The details" title="Our statement" accent="of faith." lede="Select any teaching to read the full statement and its Scripture references." />
      <Faq items={beliefs.map(b => ({ q: b.title, note: b.refs, a: <p>{b.body}</p> }))} />
    </Section>

    <Quote cite="Acts 2:38">“Repent, and be baptized every one of you in the name of Jesus Christ for the remission of sins, and ye shall receive the gift of the Holy Ghost.”</Quote>
    <Cta eyebrow="Let's talk" title="Questions about our beliefs?" description="Scripture can bring deep questions. We'd love to open the Bible and talk with you." primary={{ text: 'Contact us', href: '/prayer' }} secondary={{ text: 'Plan your visit', href: '/new-here' }} />
  </div>;
}
