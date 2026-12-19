import { Link } from "react-router-dom";
import { education, certifications } from "../data/profile";
import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="edu">
      <div className="container edu__inner">
        <div>
          <p className="label">04 / EDUCATION</p>
          <h2 className="edu__title"><span data-heading>Where I studied</span></h2>
          <div className="edu__card" data-reveal>
            <span className="label">{education.period}</span>
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
            <p className="edu__uni">{education.university}</p>
            <ul className="edu__details">
              {education.details.map((d) => (
                <li key={d} className="tag">{d}</li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <p className="label">05 / CERTIFICATIONS</p>
          <h2 className="edu__title"><span data-heading>What I've completed</span></h2>
          <ol className="certs" data-stagger>
            {certifications.map((c) => (
              <li key={c.title} className="certs__item">
                <span className="label">{c.date}</span>
                <h3>{c.title}</h3>
                <p>{c.by}</p>
              </li>
            ))}
          </ol>
          <Link className="btn btn--ghost" to="/certifications" style={{ marginTop: 24 }}>
              All certifications →
          </Link>
        </div>
      </div>
    </section>
  );
}