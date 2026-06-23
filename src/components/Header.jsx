import { useState } from "react";
import { ArrowRightIcon, MenuIcon } from "./Icons";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Network", href: "#network" },
  { label: "About", href: "#about" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="page-shell nav-shell">
        <a aria-label="Abhinandana Media Services home" className="brand" href="#top" onClick={closeMenu}>
          <img alt="" aria-hidden="true" className="brand-mark" src="/images/abhinandana-mark.png" />
          <span className="brand-copy">
            <strong>Abhinandana</strong>
            <span>Media Services</span>
          </span>
        </a>
        <nav aria-label="Primary navigation" className={menuOpen ? "nav-links is-open" : "nav-links"}>
          {navItems.map((item) => (
            <a href={item.href} key={item.label} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="mobile-campaign-link" href="#enquire" onClick={closeMenu}>
            Plan a campaign <ArrowRightIcon />
          </a>
        </nav>
        <a className="header-cta" href="#enquire">
          Plan a campaign
        </a>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="menu-button"
          onClick={() => setMenuOpen((current) => !current)}
          type="button"
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>
    </header>
  );
}
