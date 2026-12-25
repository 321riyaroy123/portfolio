import { profile } from "../data/info";
import "./Footer.css";

function ContactLink({ href, label }) {
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="mono">
      {label}
    </a>
  );
}

export default function Footer() {
  const hasAnyLink = profile.email || profile.github || profile.linkedin;

  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <div className="footer__name display">{profile.name}</div>
          {profile.location && (
            <div className="footer__location mono">{profile.location}</div>
          )}
        </div>

        {hasAnyLink && (
          <div className="footer__links">
            <ContactLink
              href={profile.email ? `mailto:${profile.email}` : ""}
              label="Email"
            />
            <ContactLink href={profile.github} label="GitHub" />
            <ContactLink href={profile.linkedin} label="LinkedIn" />
          </div>
        )}
      </div>
      <div className="footer__bottom mono">
        built with care · {new Date().getFullYear()}
      </div>
    </footer>
  );
}
