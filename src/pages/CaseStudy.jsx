import { useParams, Link, Navigate } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../data/profile";
import RagPipeline from "../components/RagPipeline";
import "./CaseStudy.css";

const list = projects.filter((p) => p.caseStudy);

const refresh = () => ScrollTrigger.refresh();

function Clip({ src, title }) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <video
      className="cs__clip"
      src={src}
      aria-label={`${title} short demo clip`}
      muted
      loop
      playsInline
      autoPlay={!reduced}
      controls={reduced}
      preload="metadata"
      onLoadedMetadata={refresh}
    />
  );
}

export default function CaseStudy() {
  const { id } = useParams();
  const i = list.findIndex((p) => p.id === id);
  if (i === -1) return <Navigate to="/" replace />;

  const p = list[i];
  const next = list[(i + 1) % list.length];

  return (
    <article className="cs">
      <header className="cs__hero container">
        <div className="cs__intro">
          <p className="label">
            PROJECT {String(i + 1).padStart(2, "0")} / {p.tag}
          </p>
          <h1 className={`cs__title ${p.title.length > 20 ? "cs__title--long" : ""}`}>{p.title}</h1>
          <p className="cs__summary">{p.summary}</p>
          <div className="cs__links">
            {p.live && (
              <a className="btn" href={p.live} target="_blank" rel="noopener noreferrer">
                Live demo ↗
              </a>
            )}
            {p.github && (
              <a className="btn btn--ghost" href={p.github} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            )}
            {p.linkedin && (
              <a className="btn btn--ghost" href={p.linkedin} target="_blank" rel="noopener noreferrer">
                Watch demo on LinkedIn ↗
              </a>
            )}
          </div>
        </div>

        <dl className="cs__facts">
          {p.facts.map(([k, v]) => (
            <div key={k}>
              <dt className="label">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {p.clip && (
        <div className="container cs__clipwrap" data-reveal>
          <Clip src={p.clip} title={p.title} />
        </div>
      )}

      {p.pipeline && (
        <section className="cs__band">
          <div className="container">
            <p className="label">HOW IT WORKS · RETRIEVAL-AUGMENTED GENERATION</p>
            <RagPipeline steps={p.pipeline} />
          </div>
        </section>
      )}

      {p.results && (
        <section className="container cs__results">
          <p className="label">RESULTS</p>
          <ul className="cs__stats">
            {p.results.stats.map(([v, l]) => (
              <li key={l}>
                <span className="cs__statval">{v}</span>
                <span className="label">{l}</span>
              </li>
            ))}
          </ul>
          <figure className="cs__fig">
            <img src={p.results.image} alt={p.results.alt} onLoad={refresh} />
            <figcaption>{p.results.caption}</figcaption>
          </figure>
          <p className="cs__note">{p.results.note}</p>
        </section>
      )}

      {p.demo && (
        <section className="container cs__demo">
          <p className="label">DEMO APP</p>
          <div className="cs__demogrid">
            {p.demo.map((d) => (
              <figure key={d.src} className="cs__fig">
                <img src={d.src} alt={d.alt} onLoad={refresh} />
                <figcaption>{d.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="cs__note">{p.demoNote}</p>
        </section>
      )}

      <section className="container cs__body">
        <div className="cs__col" data-reveal>
          <div>
            <p className="label">PROBLEM</p>
            <p>{p.problem}</p>
          </div>
          <div>
            <p className="label">SOLUTION</p>
            <p>{p.solution}</p>
          </div>
          <div>
            <p className="label">MY PART</p>
            <p>{p.contribution}</p>
          </div>
        </div>

        <div className="cs__col" data-reveal>
          <div>
            <p className="label">KEY FEATURES</p>
            <ul className="cs__features">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            {p.note && <p className="cs__note">{p.note}</p>}
          </div>
          <div>
            <p className="label">TECHNOLOGIES</p>
            <ul className="cs__tech">
              {p.tech.map((t) => <li key={t} className="tag">{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <footer className="container cs__next">
        <Link to={`/projects/${next.id}`}>
          <span className="label">NEXT PROJECT</span>
          <span className="cs__nextname">{next.title} →</span>
        </Link>
        <Link to="/#projects" className="btn btn--ghost">← All projects</Link>
      </footer>
    </article>
  );
}