import { skills } from "../data/info";
import "./Skills.css";

export default function Skills() {
  if (!skills || skills.length === 0) return null;

  return (
    <section id="skills">
      <div className="section-label mono">// 04 — skills</div>
      <h2 className="section-title display">Toolbox</h2>

      <div className="skills-grid">
        {skills.map((group, i) => (
          <div className="skill-cat" key={i}>
            <h4 className="mono">{group.category.toUpperCase()}</h4>
            <div className="skill-tags">
              {group.items.map((item) => (
                <span className="skill-tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
