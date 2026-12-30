import { Link } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";

import logo from "../assets/Untitled-1.jpg";

const exploreLinks = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Industries", to: "/industries" },
  { label: "Equipment", to: "/equipment" },
  { label: "Our Process", to: "/process" },
  { label: "Our Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand-lockup" to="/" aria-label="LARRY Biomedical Engineering Services, home">
              <img className="brand-logo" src={logo} alt="" width={1890} height={1417} />
            </Link>
            <p className="footer-brand-copy">
              Professional biomedical engineering support for medical, laboratory and aesthetic equipment.
            </p>
            <strong className="footer-tagline">Reliable Equipment. Quality Engineering. Better Healthcare.</strong>
          </div>
          <div className="footer-col">
            <h2>Explore</h2>
            <ul className="footer-links">
              {exploreLinks.map((item) => (
                <li key={item.to}><Link to={item.to}>{item.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h2>Services</h2>
            <ul className="footer-links">
              <li><Link to="/services">Installation & commissioning</Link></li>
              <li><Link to="/services">Maintenance & repair</Link></li>
              <li><Link to="/services">Calibration & testing</Link></li>
              <li><Link to="/services">Technical consultancy</Link></li>
            </ul>
          </div>
          <div className="footer-col" id="footer-contact">
            <h2>Contact</h2>
            <ul className="footer-placeholders">
              <li>Telephone: +234 910 157 8502</li>
              <li>Email: info@larrybiomedical.com,ng</li>
              <li>Office address: 2 Egbeda Bus Stop, Egbeda - Idimu Road, Lagos, Nigeria</li>
              <li>Business hours: Weekdays: 9:00 AM - 5:00 PM</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} LARRY Biomedical Engineering Services.</span>
          <a className="back-to-top" href="#top">Back to top <ArrowUp aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
