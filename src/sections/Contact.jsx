import { profile } from "../data/profile";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact__inner" data-reveal>
        <p className="label">06 / CONTACT</p>
        <h2 className="contact__title"><span data-heading>Let’s build something.</span></h2>
        <p className="contact__text">
          I'm looking for an entry-level Full-Stack Python Developer role. If
          you'd like to talk, I'd love to hear from you.
        </p>

        <a className="btn contact__btn" href={`mailto:${profile.email}`}>
          Email me
        </a>

        <ul className="contact__list">
          <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </li>
        </ul>
      </div>
    </section>
  );
}