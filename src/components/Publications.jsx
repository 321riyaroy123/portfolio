import { publications } from "../data/info";
import "./Publications.css";

export default function Publications() {
  if (!publications || publications.length === 0) return null;

  return (
    <section id="publications">
      <div className="section-label mono">// 05 — publications</div>
      <h2 className="section-title display">Published work</h2>

      <div className="pub-list">
        {publications.map((pub, i) => {
          const hasLink = Boolean(pub.paperUrl);
          const Wrapper = hasLink ? "a" : "div";
          const wrapperProps = hasLink
            ? {
                href: pub.paperUrl,
                target: "_blank",
                rel: "noopener noreferrer",
              }
            : {};

          return (
            <Wrapper
              className={`pub-card${hasLink ? " pub-card--linked" : ""}`}
              key={i}
              {...wrapperProps}
            >
              {pub.tag && <div className="pub-tag mono">{pub.tag}</div>}
              <h3 className="display">{pub.title}</h3>
              {pub.description && <p>{pub.description}</p>}
              {!hasLink && (
                <span className="pub-card__note mono">
                  link coming soon
                </span>
              )}
            </Wrapper>
          );
        })}
      </div>
    </section>
  );
}
