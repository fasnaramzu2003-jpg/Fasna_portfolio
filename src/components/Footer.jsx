import { Link } from "react-router-dom";
import { profile, navLinks } from "../data/profile";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">{profile.name}</div>

        <nav className="footer__nav" aria-label="Footer">
          {navLinks.map((l) => (
            <Link key={l.id} to={`#${l.id}`}>{l.label}</Link>
          ))}
        </nav>

        <div className="footer__social">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <Link to="/certifications">Certifications</Link>
          <Link to="/resume">Resume page</Link>
        </div>

        <button
          className="footer__top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to top ↑
        </button>
      </div>
      <p className="footer__copy container">© {year} {profile.name}. All rights reserved.</p>
    </footer>
  );
}