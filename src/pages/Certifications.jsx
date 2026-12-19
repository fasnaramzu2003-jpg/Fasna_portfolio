import { Link } from "react-router-dom";
import { certifications, education } from "../data/profile";
import "./Certifications.css";

export default function Certifications() {
  return (
    <div className="certpage">
      <header className="container certpage__head">
        <p className="label">LEARNING</p>
        <h1 className="certpage__title">Certifications and learning</h1>
        <p className="certpage__lead">
          Four courses from Infosys Springboard, completed in late 2026, alongside my
          B.Tech in Computer Science and Engineering.
        </p>
      </header>

      <section className="container certpage__grid" data-stagger>
        {certifications.map((c, i) => (
          <article key={c.title} className="cert">
            <div className="cert__top">
              <span className="label">{String(i + 1).padStart(2, "0")} / {c.area.toUpperCase()}</span>
              <span className="label">{c.date}</span>
            </div>
            <h2 className="cert__title">{c.title}</h2>
            <p className="cert__by">{c.by}</p>
            <div className="cert__rel">
              <span className="label">USED IN</span>
              <ul>
                {c.related.map(([name, id]) => (
                  <li key={id}>
                    <Link to={`/projects/${id}`}>{name} →</Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="container certpage__edu" data-reveal>
        <p className="label">ALONGSIDE</p>
        <h2 className="certpage__degree">{education.degree}</h2>
        <p>{education.school} · {education.university}</p>
        <p className="certpage__meta">
          {education.period} · {education.details.join(" · ")}
        </p>
        <Link className="btn btn--ghost" to="/#education">← Back to home</Link>
      </section>
    </div>
  );
}