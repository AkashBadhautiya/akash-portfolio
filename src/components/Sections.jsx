import React from 'react';
import { ArrowDown, ArrowUpRight, Mail, BrainCircuit, Workflow, Network, ShieldCheck, FileText, Code2, GraduationCap, BriefcaseBusiness, Camera, BookOpen, Layers, MapPin } from 'lucide-react';
import { profile } from '../content/profile';
import { experience } from '../content/experience';
import { education } from '../content/education';
import { projects } from '../content/projects';
import { skillGroups } from '../content/skills';
import { publications } from '../content/research';

const icons = { github: Code2, linkedin: BriefcaseBusiness, scholar: GraduationCap, medium: FileText, instagram: Camera, brain: BrainCircuit, workflow: Workflow, network: Network, shield: ShieldCheck };
const External = ({href, children, className, ...props}) => <a href={href} className={className} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
const Heading = ({title, children}) => <div className="section-head"><h2>{title}</h2>{children}</div>;
const Tags = ({items}) => <div className="tag-row">{items.map(item => <span key={item}>{item}</span>)}</div>;

export function SocialLinks({className, includeEmail = false}) {
  return <div className={className}>{includeEmail && <a href={'mailto:'+profile.email}><Mail size={17}/> Email</a>}
    {profile.socialLinks.map(link => { const Icon = icons[link.icon] || ArrowUpRight; return <External key={link.label} href={link.href}><Icon size={17}/>{link.label}</External>; })}
  </div>;
}
export function Hero() {
  return <>
    <section className="hero wrap" id="home">
      <div className="hero-copy">
        <div className="status"><span/>{profile.title}</div>
        <h1>{profile.firstName}<br/><span>{profile.lastName}.</span></h1>
        <p className="hero-headline">{profile.headline}</p>
        <p className="hero-sub">{profile.summary}</p>
        <div className="hero-actions"><a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={16}/></a><a className="btn secondary" href="#contact">Get in touch <Mail size={15}/></a></div>
        <SocialLinks className="hero-social"/>
      </div>
      <div className="hero-art">
        <div className="portrait-frame"><img src={profile.portrait} alt={profile.firstName+' '+profile.lastName} width="1254" height="1254" fetchPriority="high"/></div>
        <div className="portrait-note"><GraduationCap size={23}/><div><strong>{profile.educationHighlight.institute}</strong><small>{profile.educationHighlight.degree}</small></div></div>
      </div>
      <a className="scroll-cue" href="#about"><ArrowDown size={15}/> Scroll to explore</a>
    </section>
    <div className="intro-strip"><div className="wrap strip-inner">{profile.interests.map((interest,i)=><React.Fragment key={interest}>{i>0 && <i aria-hidden="true">✳</i>}<span>{interest}</span></React.Fragment>)}</div></div>
  </>;
}
export function About() {
  return <section id="about" className="section wrap"><Heading title={profile.about.title}/>
    <div className="about-grid"><div><p className="big-copy">{profile.about.lead}</p>{profile.about.paragraphs.map(p=><p key={p} className="body-copy">{p}</p>)}</div>
      <div className="about-facts">{profile.about.focus.map(f=><div key={f.title}><strong>{f.title}</strong><small>{f.description}</small></div>)}</div>
    </div></section>;
}
export function Experience() {
  return <section id="experience" className="section section-alt"><div className="wrap"><Heading title="Professional experience."/>
    <div className="timeline">{experience.map(e=><article key={e.company} className="timeline-item"><div className="timeline-date">{e.period}</div><div className="timeline-marker"/><div className="timeline-content"><div className="timeline-top"><div><h3>{e.role}</h3><p className="company">{e.company} <span>· {e.location}</span></p></div>{e.current && <span className="work-tag">Current</span>}</div><ul>{e.highlights.map(h=><li key={h}>{h}</li>)}</ul><Tags items={e.technologies}/></div></article>)}</div>
  </div></section>;
}
export function Education() {
  return <section id="education" className="section wrap"><Heading title="Education."/><div className="education-grid">{education.map(e=><article key={e.institute} className="education-card"><GraduationCap size={27}/><div><h3>{e.institute}</h3><p>{e.degree}</p><div className="education-meta"><span>{e.period}</span></div></div></article>)}</div></section>;
}
export function Projects() {
  return <section id="projects" className="section section-alt"><div className="wrap"><Heading title="Selected AI projects."><External className="text-link" href={profile.socialLinks.find(l=>l.icon==='github').href}>All repositories <ArrowUpRight size={16}/></External></Heading><div className="project-grid">{projects.map(p=>{const Icon=icons[p.icon]||Layers;return <article key={p.id} className="project-card"><div className="project-top"><Icon size={24}/>{p.period && <span className="project-date">{p.period}</span>}</div><p className="eyebrow">{p.category}</p><h3>{p.title}</h3><p className="project-desc">{p.description}</p><div className="metrics">{p.metrics.map(m=><div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div><Tags items={p.tags}/><div className="project-bottom"><External className="text-link" href={p.url}>View on GitHub <ArrowUpRight size={16}/></External></div></article>})}</div></div></section>;
}
export function Research() {
  return <section id="research" className="section wrap"><Heading title="Research & publications."/><div className="publication-list">{publications.map(p=><article key={p.title} className="research-card"><div className="research-icon"><BookOpen size={27}/></div><div><span className="eyebrow">{p.year} · Publication</span><h3>{p.title}</h3><p className="body-copy">{p.authors}</p><p className="body-copy">{p.venue}</p></div><External href={p.url} className="text-link research-type">Google Scholar <ArrowUpRight size={16}/></External></article>)}</div></section>;
}
export function Skills() {
  return <section id="skills" className="section section-alt"><div className="wrap"><Heading title="Technical skills."/><div className="skill-grid">{skillGroups.map(group=><article className="skill-card" key={group.title}><h3>{group.title}</h3><Tags items={group.skills}/></article>)}</div></div></section>;
}
export function Contact() {
  return <section className="contact-section" id="contact"><div className="wrap contact-wrap"><h2>{profile.contact.title}</h2><p>{profile.contact.description}</p><a className="btn primary" href={'mailto:'+profile.email}>Email me <ArrowUpRight size={16}/></a><External href={profile.resume} className="btn contact-resume">View resume <ArrowUpRight size={16}/></External><SocialLinks className="contact-links" includeEmail/><p className="contact-location"><MapPin size={15}/>{profile.location}</p></div></section>;
}
