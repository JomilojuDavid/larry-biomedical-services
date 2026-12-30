import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  ClipboardCheck,
  FlaskConical,
  HeartPulse,
  Menu,
  Microscope,
  MonitorCog,
  Settings2,
  ShieldCheck,
  Stethoscope,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";

import aestheticEquipment from "../assets/aesthetic-equipment.jpg";
import engineerHero from "../assets/biomedical-engineer-hero.jpg";
import calibrationBench from "../assets/calibration-bench.jpg";
import diagnosticLab from "../assets/diagnostic-lab.jpg";
import hospitalEquipment from "../assets/hospital-equipment.jpg";

type IconItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: IconItem[] = [
  {
    icon: Settings2,
    title: "Medical Equipment Installation",
    description: "Installation, setup and commissioning support for medical equipment.",
  },
  {
    icon: ClipboardCheck,
    title: "Preventive Maintenance",
    description: "Planned servicing to support equipment performance and reduce avoidable downtime.",
  },
  {
    icon: Wrench,
    title: "Repair & Troubleshooting",
    description: "Technical diagnosis, fault identification and repair for medical and laboratory equipment.",
  },
  {
    icon: Activity,
    title: "Calibration & Performance Testing",
    description: "Calibration, accuracy verification and performance assessment, subject to equipment review.",
  },
  {
    icon: Microscope,
    title: "Laboratory Equipment Servicing",
    description: "Maintenance, inspection and repair support for laboratory and diagnostic equipment.",
  },
  {
    icon: HeartPulse,
    title: "Spa & Aesthetic Equipment Servicing",
    description: "Technical support and servicing for aesthetic and therapeutic equipment.",
  },
  {
    icon: ShieldCheck,
    title: "Inspection & Safety Testing",
    description: "Technical inspection and relevant safety and operational performance checks.",
  },
  {
    icon: BadgeCheck,
    title: "Technical Consultancy",
    description: "Professional guidance, equipment management and biomedical engineering consultancy.",
  },
];

const strengths: IconItem[] = [
  {
    icon: Stethoscope,
    title: "Technical Expertise",
    description: "Biomedical engineering knowledge applied to practical equipment needs.",
  },
  {
    icon: Activity,
    title: "Reliable Service",
    description: "Dependable support focused on equipment availability and performance.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "A commitment to accuracy, safety and operational reliability.",
  },
  {
    icon: Settings2,
    title: "Cost-Effective Solutions",
    description: "Practical engineering solutions that help facilities manage equipment costs.",
  },
  {
    icon: MonitorCog,
    title: "Comprehensive Support",
    description: "Support spanning installation, maintenance, repairs, calibration and consultancy.",
  },
  {
    icon: BadgeCheck,
    title: "Customer Commitment",
    description: "Professional communication, transparency and customer satisfaction.",
  },
];

const industries = [
  {
    title: "Hospitals & Healthcare Facilities",
    description: "Biomedical engineering support for healthcare equipment and facility needs.",
    image: hospitalEquipment,
    alt: "Medical equipment in a modern hospital environment",
  },
  {
    title: "Diagnostic & Medical Laboratories",
    description: "Technical support for laboratory and diagnostic equipment.",
    image: diagnosticLab,
    alt: "Diagnostic laboratory equipment",
  },
  {
    title: "Specialist Clinics",
    description: "Equipment servicing support tailored to specialist clinical settings.",
    image: calibrationBench,
    alt: "Biomedical equipment being inspected on a service bench",
  },
  {
    title: "Medical & Diagnostic Centres",
    description: "Maintenance and technical support for diagnostic environments.",
    image: diagnosticLab,
    alt: "Precision equipment in a diagnostic laboratory",
  },
  {
    title: "Spa & Aesthetic Facilities",
    description: "Servicing support for aesthetic and therapeutic equipment.",
    image: aestheticEquipment,
    alt: "Aesthetic treatment equipment in a clean professional setting",
  },
  {
    title: "Healthcare Institutions",
    description: "Technical consultancy and equipment support for healthcare organisations.",
    image: hospitalEquipment,
    alt: "Healthcare equipment in a clinical environment",
  },
];

const equipment: { icon: LucideIcon; title: string }[] = [
  { icon: HeartPulse, title: "Patient Monitoring Equipment" },
  { icon: FlaskConical, title: "Laboratory Equipment" },
  { icon: Activity, title: "Diagnostic Equipment" },
  { icon: MonitorCog, title: "Medical Imaging Equipment" },
  { icon: ShieldCheck, title: "Life-Support Equipment" },
  { icon: Settings2, title: "Therapeutic Equipment" },
  { icon: ClipboardCheck, title: "Surgical & Clinical Equipment" },
  { icon: HeartPulse, title: "Spa & Aesthetic Equipment" },
];

const processSteps = [
  {
    number: "01",
    title: "Request a Service",
    description: "Share your equipment or technical support requirements with our team.",
  },
  {
    number: "02",
    title: "Assessment & Diagnosis",
    description: "We assess the reported issue and determine an appropriate technical response.",
  },
  {
    number: "03",
    title: "Engineering Intervention",
    description: "We carry out the agreed installation, maintenance, repair or calibration service.",
  },
  {
    number: "04",
    title: "Testing & Verification",
    description: "We assess the equipment's operational condition following the intervention.",
  },
];

const navigation = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Equipment", href: "#equipment" },
  { label: "Our Process", href: "#process" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LARRY Biomedical Engineering Services | Reliable Equipment Support" },
      {
        name: "description",
        content:
          "Biomedical engineering support for medical, laboratory and aesthetic equipment, including installation, maintenance, repair and calibration.",
      },
      { property: "og:title", content: "LARRY Biomedical Engineering Services" },
      {
        property: "og:description",
        content:
          "Reliable biomedical engineering solutions for medical, laboratory and aesthetic equipment.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="larry-site" id="top">
      <div className="site-topline">
        <div className="site-wrap site-topline-inner">
          <span className="topline-label">
            <span className="topline-dot" aria-hidden="true" />
            Biomedical Engineering Services
          </span>
          <span className="site-topline-note">Installation · Maintenance · Repair · Calibration</span>
        </div>
      </div>

      <header className="site-header">
        <div className="site-wrap site-nav-inner">
          <a className="brand-lockup" href="#top" onClick={closeMenu} aria-label="LARRY Biomedical Engineering Services, home">
            <span className="brand-word">LARRY</span>
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-subtitle">Biomedical<br />Engineering Services</span>
          </a>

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
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a className="button-link button-link-dark nav-cta" href="#contact" onClick={closeMenu}>
              Request a Service <ArrowUpRight aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src={engineerHero}
            alt="Biomedical engineer inspecting medical equipment in a modern technical environment"
            width={1792}
            height={1008}
            fetchPriority="high"
          />
          <div className="hero-grid-overlay" aria-hidden="true" />
          <div className="hero-content">
            <p className="hero-kicker"><span className="hero-dot" aria-hidden="true" /> Reliable healthcare technology support</p>
            <h1 id="hero-title">Engineering Precision.<br /><span>Empowering Better Healthcare.</span></h1>
            <p className="hero-copy">
              Reliable biomedical engineering solutions for medical equipment installation,
              maintenance, repair, calibration and technical support.
            </p>
            <div className="hero-actions">
              <a className="button-link button-link-primary" href="#contact">
                Request a Service <ArrowRight aria-hidden="true" />
              </a>
              <a className="button-link button-link-outline" href="#services">
                Explore Our Services <ArrowRight aria-hidden="true" />
              </a>
            </div>
            <p className="hero-signature"><BadgeCheck aria-hidden="true" /> Supporting healthcare through reliable medical technology.</p>
          </div>
          <aside className="hero-rail" aria-label="Service focus">
            <p className="hero-rail-kicker">Our focus</p>
            <strong>Equipment performance</strong>
            <span>Support across the equipment lifecycle</span>
          </aside>
          <div className="hero-floor">
            <span className="hero-floor-label">Reliable Equipment. Quality Engineering. Better Healthcare.</span>
            <span className="hero-floor-list"><span>Medical</span><span>Laboratory</span><span>Aesthetic</span></span>
          </div>
        </section>

        <section className="section-pad" id="about" aria-labelledby="about-title">
          <div className="site-wrap about-grid">
            <div className="about-photo-wrap">
              <img
                className="about-photo"
                src={calibrationBench}
                alt="Biomedical equipment prepared for technical inspection and calibration"
                width={1792}
                height={1008}
                loading="lazy"
              />
              <div className="about-photo-note">
                <span>Engineering support</span>
                <strong>For the technology healthcare depends on</strong>
              </div>
            </div>
            <div className="about-copy">
              <p className="section-index">01 / About LARRY</p>
              <h2 className="section-title" id="about-title">Your Trusted Partner in Biomedical Engineering</h2>
              <p>
                LARRY Biomedical Engineering Services delivers professional, reliable and
                cost-effective technical solutions for medical, laboratory and aesthetic
                equipment. We help healthcare facilities maintain equipment performance,
                accuracy and safety through engineering services and dedicated technical support.
              </p>
              <p>
                Our work spans installation, preventive and corrective maintenance, repair,
                calibration, inspection and technical consultancy. Every service begins with
                understanding the equipment and the needs of the facility.
              </p>
              <div className="about-tagline">Reliable Equipment. Quality Engineering. Better Healthcare.</div>
              <a className="button-link button-link-dark" href="#services">
                Discover Our Approach <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="section-pad section-pad-mist" id="services" aria-labelledby="services-title">
          <div className="site-wrap">
            <div className="section-heading-row">
              <div>
                <p className="section-index">02 / What we do</p>
                <h2 className="section-title" id="services-title">Comprehensive Biomedical Engineering Solutions</h2>
              </div>
              <p className="section-copy">
                From equipment installation to routine maintenance and technical
                troubleshooting, we provide dependable engineering support throughout the
                equipment lifecycle.
              </p>
            </div>
            <div className="services-grid">
              {services.map(({ icon: Icon, title, description }, index) => (
                <article className="service-card" key={title}>
                  <div className="service-card-top">
                    <span className="service-icon"><Icon aria-hidden="true" /></span>
                    <span className="service-index">0{index + 1}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a href="#contact">Discuss this service <ArrowRight aria-hidden="true" /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad why-section" aria-labelledby="why-title">
          <div className="site-wrap why-grid">
            <div>
              <p className="section-index">03 / The LARRY difference</p>
              <h2 className="section-title" id="why-title">Engineering Excellence You Can Depend On</h2>
              <p className="why-intro">
                Professional biomedical engineering support, built around reliable equipment,
                thoughtful technical work and the needs of healthcare facilities.
              </p>
            </div>
            <div className="why-list">
              {strengths.map(({ icon: Icon, title, description }, index) => (
                <article className="why-item" key={title}>
                  <div className="why-item-top">
                    <Icon aria-hidden="true" />
                    <small>0{index + 1}</small>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad" id="industries" aria-labelledby="industries-title">
          <div className="site-wrap">
            <div className="section-heading-row">
              <div>
                <p className="section-index">04 / Who we support</p>
                <h2 className="section-title" id="industries-title">Supporting Healthcare Across Multiple Sectors</h2>
              </div>
              <p className="section-copy">
                Biomedical engineering and equipment support for organisations working across
                healthcare, diagnostics and aesthetic services.
              </p>
            </div>
            <div className="industries-grid">
              {industries.map((industry, index) => (
                <article className="industry-card" key={industry.title}>
                  <img
                    className="industry-image"
                    src={industry.image}
                    alt={industry.alt}
                    width={1792}
                    height={1008}
                    loading="lazy"
                  />
                  <div className="industry-content">
                    <span>Sector 0{index + 1}</span>
                    <h3>{industry.title}</h3>
                    <p>{industry.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad equipment-section" id="equipment" aria-labelledby="equipment-title">
          <div className="site-wrap">
            <div className="section-heading-row">
              <div>
                <p className="section-index">05 / Equipment categories</p>
                <h2 className="section-title" id="equipment-title">Supporting Critical Healthcare Technology</h2>
              </div>
              <p className="section-copy">
                Service availability depends on equipment type, model and technical assessment.
                Contact us to discuss your equipment requirements.
              </p>
            </div>
            <div className="equipment-grid">
              {equipment.map(({ icon: Icon, title }) => (
                <div className="equipment-item" key={title}>
                  <Icon aria-hidden="true" />
                  <span>{title}</span>
                </div>
              ))}
            </div>
            <p className="equipment-note"><Building2 aria-hidden="true" /> Equipment support is subject to equipment type, model and technical assessment.</p>
          </div>
        </section>

        <section className="section-pad" id="process" aria-labelledby="process-title">
          <div className="site-wrap">
            <p className="section-index">06 / How we work</p>
            <h2 className="section-title" id="process-title">Simple, Professional and Reliable Service</h2>
            <div className="process-grid">
              {processSteps.map((step) => (
                <article className="process-step" key={step.number}>
                  <span className="process-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad" id="contact" aria-labelledby="contact-title">
          <div className="site-wrap">
            <div className="cta-panel">
              <div>
                <p className="section-index">Ready to get started?</p>
                <h2 className="cta-title" id="contact-title">Let’s Keep Your Medical Equipment Performing at Its Best.</h2>
                <p className="cta-copy">
                  Whether you need equipment installation, maintenance, repair, calibration or
                  technical consultancy, LARRY Biomedical Engineering Services is ready to
                  support your facility.
                </p>
              </div>
              <div className="cta-actions">
                <a className="button-link button-link-primary" href="#footer-contact">
                  Talk to Our Team <ArrowUpRight aria-hidden="true" />
                </a>
                <a className="button-link button-link-outline" href="#footer-contact">
                  Request a Service <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              <a className="brand-lockup" href="#top" aria-label="LARRY Biomedical Engineering Services, back to top">
                <span className="brand-word">LARRY</span>
                <span className="brand-divider" aria-hidden="true" />
                <span className="brand-subtitle">Biomedical<br />Engineering Services</span>
              </a>
              <p className="footer-brand-copy">
                Professional biomedical engineering support for medical, laboratory and
                aesthetic equipment.
              </p>
              <strong className="footer-tagline">Reliable Equipment. Quality Engineering. Better Healthcare.</strong>
            </div>
            <div className="footer-col">
              <h2>Explore</h2>
              <ul className="footer-links">
                {navigation.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h2>Services</h2>
              <ul className="footer-links">
                <li><a href="#services">Installation & commissioning</a></li>
                <li><a href="#services">Maintenance & repair</a></li>
                <li><a href="#services">Calibration & testing</a></li>
                <li><a href="#services">Technical consultancy</a></li>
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
              <p className="footer-placeholder-note">Official contact details will be added when supplied by LARRY Biomedical Engineering Services.</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} LARRY Biomedical Engineering Services.</span>
            <a className="back-to-top" href="#top">Back to top <ArrowUp aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}