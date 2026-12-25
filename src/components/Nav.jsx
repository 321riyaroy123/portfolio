import "./Nav.css";

const links = [
  { href: "#about", label: "about" },
  { href: "#experience", label: "experience" },
  { href: "#projects", label: "projects" },
  { href: "#skills", label: "skills" },
  { href: "#publications", label: "publications" },
];

export default function Nav() {
  return (
    <nav className="nav">
      <a href="#top" className="nav__logo display">
        riya<span className="nav__logo-dot">.</span>roy
      </a>
      <ul className="nav__links">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="mono">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
