import { experience } from "../data/info";
import "./Experience.css";

export default function Experience() {
  if (!experience || experience.length === 0) return null;

  return (
    <section id="experience">
      <div className="section-label mono">// 02 — experience</div>
      <h2 className="section-title display">Where I've worked</h2>

      <div className="exp-list">
        {experience.map((item, i) => (
          <div className="exp-item" key={i}>
            <div className="exp-date mono">{item.date}</div>
            <div className="exp-role display">{item.role}</div>
            {item.org && <div className="exp-org mono">{item.org}</div>}
            <p className="exp-desc">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
