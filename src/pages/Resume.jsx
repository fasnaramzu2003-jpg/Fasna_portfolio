import { Link } from "react-router-dom";
import { profile, projects, education, certifications, resumeSkills, resumeExtra, about } from "../data/profile";
import "./Resume.css";

const Block = ({ title, children }) => (
  <section className="rs__block">
    <h2 className="label rs__h">{title}</h2>
    {children}
  </section>
);

export default function Resume() {
  return (
    <div className="container rs">
      <div className="rs__actions">
        <a className="btn" href={profile.resume} download>Download PDF</a>
        <Link className="btn btn--ghost" to="/">← Back to home</Link>
      </div>

      <article className="rs__sheet">
        <header className="rs__head">
          <h1>{profile.name}</h1>
          <p className="rs__role">{profile.title}</p>
          <p className="rs__contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </p>
        </header>

        <Block title="PROFESSIONAL SUMMARY">
          <p>{resumeExtra.summary} {about.direction}</p>
        </Block>

        <Block title="TECHNICAL SKILLS">
          <dl className="rs__skills">
            {resumeSkills.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </Block>

        <Block title="PROJECTS">
          {projects.map((p) => (
            <div key={p.id} className="rs__item">
              <div className="rs__row">
                <h3>{p.title}</h3>
                <span className="label">{p.tag.split("·").pop().trim()}</span>
              </div>
              <p className="rs__tech">{p.tech.join(" · ")}</p>
              <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              {p.caseStudy && <Link to={`/projects/${p.id}`}>Read the case study →</Link>}
            </div>
          ))}
        </Block>

        <Block title="EDUCATION">
          <div className="rs__row"><h3>{education.degree}</h3><span className="label">{education.period}</span></div>
          <p>{education.school} · {education.university}</p>
          <p className="rs__tech">{education.details.join(" · ")}</p>
        </Block>

        <Block title="CERTIFICATIONS">
          <ul className="rs__plain">
            {certifications.map((c) => (
              <li key={c.title}><span>{c.title} · {c.by}</span><span className="label">{c.date}</span></li>
            ))}
          </ul>
        </Block>

        <Block title="VOLUNTEER EXPERIENCE">
          <p>{about.volunteer}</p>
        </Block>

        <Block title="CORE COMPETENCIES">
          <ul className="rs__chips">{resumeExtra.competencies.map((c) => <li key={c} className="tag">{c}</li>)}</ul>
        </Block>

        <Block title="SOFT SKILLS">
          <ul className="rs__chips">{resumeExtra.soft.map((c) => <li key={c} className="tag">{c}</li>)}</ul>
        </Block>

        <Block title="LANGUAGES">
          <p>{resumeExtra.languages.join(" · ")}</p>
        </Block>
      </article>
    </div>
  );
}