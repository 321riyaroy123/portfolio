import { profile } from "../data/info";
import { renderHighlighted } from "../utils/highlightText";
import "./Hero.css";

export default function Hero() {
  const hasResume = Boolean(profile.resumeUrl);

  return (
    <section className="hero" id="top">
      <div className="hero__eyebrow mono">
        <span className="hero__pip" />
        {profile.tagline}
      </div>

      <h1 className="hero__headline display">
        {profile.name}
        <br />
        teaches machines
        <br />
        to <span className="hero__accent">{profile.heroAccent}</span>
      </h1>

      <p className="hero__sub">{renderHighlighted(profile.heroSubtitle)}</p>

      <div className="hero__btn-row">
        <a href="#projects" className="btn btn--primary mono">
          View Projects
        </a>
        {hasResume ? (
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost mono"
          >
            Download Resume
          </a>
        ) : (
          <span
            className="btn btn--ghost btn--disabled mono"
            aria-disabled="true"
            title="Resume link coming soon"
          >
            Download Resume
          </span>
        )}
      </div>
    </section>
  );
}
