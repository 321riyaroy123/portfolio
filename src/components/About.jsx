import { about, stats } from "../data/info";
import { renderHighlighted } from "../utils/highlightText";
import "./About.css";

export default function About() {
  return (
    <section id="about">
      <div className="section-label mono">// 01 — about</div>
      <h2 className="section-title display">Behind the model</h2>

      <div className="about-grid">
        <div className="about-text">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{renderHighlighted(p)}</p>
          ))}

          <div className="human-card">
            <div className="human-avatar mono">
              {about.humanNote.initials}
            </div>
            <div className="human-note">
              {about.humanNote.text}
              <span className="human-note__sign mono">
                — {about.humanNote.signature}
              </span>
            </div>
          </div>
        </div>

        <div className="stats-col">
          {stats.map((stat, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-num mono">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
