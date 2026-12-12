import PageSchema from '@/components/PageSchema';
import { pageMetadata } from '@/lib/metadata';
import { Arrow, BriefLink } from '@/components/Site';
import { team } from '@/lib/content';
export const metadata = pageMetadata('Team & Contact · FAST NUCES Islamabad', 'Meet Muhammad Abdullah and Usman Khan, who are developing the SentinelOT OT/ICS monitoring research prototype at FAST NUCES Islamabad. Contact the team.', '/about/');
export default function About() {
  return <>
    <PageSchema name="Team & Contact" path="/about/" description="The SentinelOT research team at FAST NUCES Islamabad and approved contact details." />
    <section className="page-intro has-aside shell">
      <div><p className="eyebrow">The people behind SentinelOT</p><h1>Built from research. <br />Driven by the process.</h1><p>We’re a team at FAST NUCES Islamabad exploring how industrial monitoring can stay local, understandable and practical.</p></div>
      <dl className="intro-facts">
        <div><dt>Team</dt><dd>{team.map(person => person.name).join(' · ')}</dd></div>
        <div><dt>Institution</dt><dd>FAST NUCES Islamabad</dd></div>
        <div><dt>Stage</dt><dd>Research prototype</dd></div>
        <div><dt>Contact</dt><dd><a href="#contact">Email the team <Arrow size={16} /></a></dd></div>
      </dl>
    </section>
    <section className="about-mission"><div className="shell research-teaser"><div><p className="eyebrow">Why we’re building</p><h2>Industrial visibility, <br />closer to the source.</h2></div><div><p className="lead">Understanding a control network shouldn’t depend on a constant cloud connection.</p><p>SentinelOT brings observed assets, industrial protocol events, rule-based alerts and offline vulnerability context into a local monitoring workflow. Our focus is evidence an operator can inspect and decisions they can explain.</p><p>Today, that work is a research prototype in an isolated lab. The next step is careful hardware and field validation.</p></div></div></section>
    <section className="section shell" id="team"><div className="section-heading"><div><p className="eyebrow">The team</p><h2>Meet the builders.</h2></div><p>Complementary areas of focus, working toward the same industrial monitoring platform.</p></div><div className="team-grid">{team.map(person => <article key={person.email} id={person.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}><span className="avatar" aria-hidden="true">{person.name.split(' ').map(part => part[0]).join('')}</span><h3>{person.name}</h3><p className="team-role">{person.role}</p><a href={`mailto:${person.email}`}>{person.email} <Arrow /></a></article>)}</div><p className="affiliation">Research project · FAST NUCES Islamabad</p></section>
    <section className="contact-section section" id="contact"><div className="shell contact-layout"><div><p className="eyebrow">Start a conversation</p><h2>Let’s talk about <br />your environment.</h2><p>For prototype discussions, research collaboration or interest in a future evaluation, email the team directly.</p><BriefLink /></div><div className="contact-addresses">{team.map(person => <article key={person.email}><span className="contact-label">{person.primary ? 'Primary contact' : 'Additional contact'}</span><h3>{person.name}</h3><a href={`mailto:${person.email}`}>{person.email} <Arrow /></a></article>)}<p className="small-copy">Email links open your email application. This website does not collect or send messages.</p></div></div></section>
  </>;
}
