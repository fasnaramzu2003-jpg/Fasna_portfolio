import { useState } from "react";
import { profile, navLinks } from "../data/profile";
import useActiveSection from "../hooks/useActiveSection";
import "./Navbar.css";
import ScrollProgress from "./ScrollProgress";
const ids = ["home", ...navLinks.map((l) => l.id)];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  return (
    <header className="nav">
      <div className="nav__bar container">
        <a href="#home" className="nav__logo" onClick={() => setOpen(false)}>
          {profile.name}
        </a>

        <button
          className="nav__toggle"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen(!open)}
        >
          <span /><span />
        </button>

        <nav id="nav-menu" className={`nav__menu ${open ? "is-open" : ""}`}>
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? "is-active" : ""}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a className="btn" href={profile.resume} download>
            Resume
          </a>
        </nav>
      </div>
      <ScrollProgress />
    </header>
  );
}