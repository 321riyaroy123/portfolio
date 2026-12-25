import { projects } from "../data/info";
import "./Projects.css";

function ProjectLink({ href, label, variant }) {
  const isActive = Boolean(href);

  if (isActive) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn--sm btn--${variant} mono`}
      >
        {label}
      </a>
    );
  }

  return (
    <span
      className={`btn btn--sm btn--${variant} btn--disabled mono`}
      aria-disabled="true"
      title={`${label} link not available yet`}
    >
      {label}
    </span>
  );
}

export default function Projects() {
  if (!projects || projects.length === 0) return null;

  return (
    <section id="projects">
      <div className="section-label mono">// 03 — projects</div>
      <h2 className="section-title display">Selected work</h2>

      <div className="project-list">
        {projects.map((project, i) => (
          <div className="project-card" key={i}>
            {project.tag && (
              <div className="project-meta mono">{project.tag}</div>
            )}
            <h3 className="display">{project.title}</h3>
            <p>{project.description}</p>

            {project.tech && project.tech.length > 0 && (
              <div className="chip-row">
                {project.tech.map((tech) => (
                  <span className="chip" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            )}

            <div className="project-links">
              <ProjectLink
                href={project.liveUrl}
                label="View Live"
                variant="primary"
              />
              <ProjectLink
                href={project.githubUrl}
                label="GitHub"
                variant="ghost"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
