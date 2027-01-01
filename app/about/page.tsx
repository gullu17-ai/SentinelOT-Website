import PageSchema from '@/components/PageSchema';
import { pageMetadata } from '@/lib/metadata';
import { Arrow, BriefLink, DemoLink } from '@/components/Site';
import { team } from '@/lib/content';
export const metadata = pageMetadata('Team & Contact · FAST NUCES Islamabad', 'Meet Muhammad Abdullah, Usman Khan and Momin Amin, who are developing the SentinelOT OT/ICS monitoring research prototype at FAST NUCES Islamabad. Contact the team.', '/about/');
export default function About() {
  return <>
    <PageSchema name="Team & Contact" path="/about/" description="The SentinelOT research team at FAST NUCES Islamabad and approved contact details." />
    <section className="page-hero shell" aria-labelledby="about-title">
      <div>
        <h1 id="about-title">Built from research, for the people who run the process.</h1>
        <p className="lede">We are a team at FAST NUCES Islamabad exploring how industrial monitoring can stay local, understandable and practical.</p>
      </div>
      <dl className="facts">
        <div><dt>Team</dt><dd>{team.map(person => person.name).join(' · ')}</dd></div>
        <div><dt>Institution</dt><dd>FAST NUCES Islamabad</dd></div>
        <div><dt>Stage</dt><dd>Research prototype</dd></div>
        <div><dt>Contact</dt><dd><a className="text-link" href="#contact">Email the team <Arrow size={16} /></a></dd></div>
      </dl>
    </section>
    <section className="section soft" aria-labelledby="mission-title"><div className="shell mission">
      <h2 id="mission-title">Industrial visibility, closer to the source.</h2>
      <div className="copy">
        <p>Understanding a control network should not depend on a constant cloud connection.</p>
        <p>SentinelOT brings observed assets, industrial protocol events, rule-based alerts and offline vulnerability context into a local monitoring workflow. Our focus is evidence an operator can inspect and decisions they can explain.</p>
        <p>Today, that work is a research prototype in an isolated lab. The next step is careful hardware and field validation.</p>
      </div>
    </div></section>
    <section className="section shell" id="team" aria-labelledby="team-title">
      <div className="section-head"><h2 id="team-title">The team.</h2><p>Complementary areas of focus, working toward the same industrial monitoring platform.</p></div>
      <div className="team-row">{team.map(person => <article key={person.email} className="person" id={person.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
        <span className="avatar" aria-hidden="true">{person.name.split(' ').map(part => part[0]).join('')}</span>
        <h3>{person.name}</h3><p className="role">{person.role}</p><a href={`mailto:${person.email}`}>{person.email}</a>
        {person.bio && <p className="person-bio">{person.bio}</p>}
        {person.links && <p className="person-links">{person.links.map(link => <a key={link.href} href={link.href} rel="me noopener">{link.label}</a>)}</p>}
      </article>)}</div>
      <div className="team-foot"><span>Research project · FAST NUCES Islamabad</span></div>
    </section>
    <section className="section soft" id="contact" aria-labelledby="contact-title"><div className="shell split">
      <div>
        <h2 id="contact-title">Let’s talk about your environment.</h2>
        <p className="lede">For a demo, prototype discussions, research collaboration or interest in a future evaluation, email the team directly.</p>
        <div className="hero-actions"><DemoLink /><BriefLink /></div>
      </div>
      <div>
        <div className="contact-grid">{team.map(person => <article key={person.email}><span className="contact-label">{person.role}</span><h3>{person.name}</h3><a href={`mailto:${person.email}`}>{person.email} <Arrow size={15} /></a></article>)}</div>
        <p className="small-copy more-link">Email links open your email application. This website does not collect or send messages.</p>
      </div>
    </div></section>
  </>;
}
