import { Link } from "react-router-dom";
import { useRef } from "react";

export default function ProjectCard({ p, index }) {
  const ref = useRef(null);

  const canTilt = () =>
    window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches;

  const onMove = (e) => {
    if (!canTilt()) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.classList.add("is-tilting");
  };

  const onLeave = () => ref.current.classList.remove("is-tilting");
  return (
    <article
      ref={ref}
      data-card
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`project project--${p.variant} project--${p.id}`}
    >
      <div className="project__top">
        <span className="label">{String(index + 1).padStart(2, "0")} / {p.tag}</span>
        <h3 className="project__title">{p.title}</h3>
        <p className="project__summary">{p.summary}</p>
      </div>

      <dl className="project__story">
        <div><dt>Problem</dt><dd>{p.problem}</dd></div>
        <div><dt>Solution</dt><dd>{p.solution}</dd></div>
      </dl>

      <ul className="project__features">
        {p.features.map((f) => <li key={f}>{f}</li>)}
      </ul>

      <p className="project__contribution"><strong>My part:</strong> {p.contribution}</p>

      <ul className="project__tech">
        {p.tech.map((t) => <li key={t} className="tag">{t}</li>)}
      </ul>

      {(p.live || p.github || p.caseStudy) && (
        <div className="project__links">
          {p.live && (
            <a className="project__link" href={p.live} target="_blank" rel="noopener noreferrer">
              Live demo <span aria-hidden="true">↗</span>
            </a>
          )}
          {p.caseStudy && (
            <Link className="project__link project__link--primary" to={`/projects/${p.id}`}>
              View case study <span aria-hidden="true">→</span>
            </Link>
          )}
          {p.github && (
            <a className="project__link" href={p.github} target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}