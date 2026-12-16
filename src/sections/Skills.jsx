import { skillGroups } from "../data/profile";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <p className="label">02 / STACK MAP</p>
        <h2 className="skills__title heading">
          <span data-heading>What I work with</span>
        </h2>
        <div className="skills__grid" data-stagger>
          {skillGroups.map((g, i) => (
            <div key={g.title} className="skills__group">
              <span className="label">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="skills__name">{g.title}</h3>
              <p className="skills__role">{g.role}</p>
              <ul className="skills__list" data-stagger>
                {g.items.map((s) => (
                  <li key={s} className="tag">{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}