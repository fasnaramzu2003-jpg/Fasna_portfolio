import { Link } from "react-router-dom";
import Hero3D from "../components/Hero3D";
import { profile } from "../data/profile";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__inner container">
        <div className="hero__text">
          <p className="label">00 / PYTHON FULL-STACK · GENERATIVE AI</p>
          <h1>
            Fasna
            <br />
            Fathima
          </h1>
          <p className="hero__intro">
            I build full-stack apps that turn documents into answers, with
            Django, React and retrieval-augmented generation.
          </p>
          <div className="hero__cta">
            <a className="btn" href="#projects">View projects</a>
            <a className="btn btn--ghost" href="#contact">Contact me</a>
          </div>
          <a className="hero__resume" href={profile.resume} download>
            Download resume (PDF)
          </a>
          <Link className="hero__resume" to="/resume">View resume page</Link>
        </div>

        <div className="hero__visual">
          <Hero3D />
          <span className="hero__caption">
            FIG. 01 · DOCUMENTS → VECTORS → ANSWERS · CLICK TO EXPAND
          </span>
        </div>
      </div>
    </section>
  );
}