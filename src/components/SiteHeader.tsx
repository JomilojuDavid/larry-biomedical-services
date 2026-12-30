import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

import logo from "../assets/Untitled-1.jpg";

const navigation = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Industries", to: "/industries" },
  { label: "Equipment", to: "/equipment" },
  { label: "Our Process", to: "/process" },
  { label: "Our Projects", to: "/projects" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-wrap site-nav-inner">
        <Link className="brand-lockup" to="/" onClick={closeMenu} aria-label="LARRY Biomedical Engineering Services, home">
          <img className="brand-logo" src={logo} alt="" width={1890} height={1417} />
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="site-nav-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          id="site-nav-menu"
          className={`site-nav-links${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          <Link className="button-link button-link-dark nav-cta" to="/contact" onClick={closeMenu}>
            Request a Service <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
