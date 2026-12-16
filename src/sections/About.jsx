import { about, facts } from "../data/profile";
import CountUp from "../components/CountUp";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <p className="label">01 / ABOUT</p>

        <div className="about__top">
          <h2 className="about__headline heading">
            <span data-heading>{about.headline}</span>
          </h2>
          <div className="about__body" data-reveal>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="about__direction">{about.direction}</p>
            <ul className="about__tags">
              {about.interests.map((i) => (
                <li key={i} className="tag">{i}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="facts" data-stagger>
          {facts.map((f) => (
            <div key={f.label} className="fact">
              <span className="fact__value">
                {f.text ?? <CountUp to={f.value} decimals={f.decimals} />}
              </span>
              <span className="label">{f.label}</span>
            </div>
          ))}
        </div>

        <p className="beyond" data-reveal>
          <span className="label">BEYOND CODE</span>
          {about.volunteer}
        </p>
      </div>
    </section>
  );
}