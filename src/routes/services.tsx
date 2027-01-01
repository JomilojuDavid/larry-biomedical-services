import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  HeartPulse,
  Microscope,
  Settings2,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { PageLayout } from "../components/PageLayout";

const services: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Settings2,
    title: "Medical Equipment Installation",
    description: "Installation, setup and commissioning support for medical equipment.",
  },
  {
    icon: ClipboardCheck,
    title: "Preventive Maintenance",
    description:
      "Planned servicing to support equipment performance and reduce avoidable downtime.",
  },
  {
    icon: Wrench,
    title: "Repair & Troubleshooting",
    description:
      "Technical diagnosis, fault identification and repair for medical and laboratory equipment.",
  },
  {
    icon: Activity,
    title: "Calibration & Performance Testing",
    description:
      "Calibration, accuracy verification and performance assessment, subject to equipment review.",
  },
  {
    icon: Microscope,
    title: "Laboratory Equipment Servicing",
    description:
      "Maintenance, inspection and repair support for laboratory and diagnostic equipment.",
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
    description:
      "Professional guidance, equipment management and biomedical engineering consultancy.",
  },
];

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [{ title: "Services | LARRY Biomedical Engineering Services" }] }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <PageLayout>
      <section className="section-pad section-pad-mist">
        <div className="site-wrap">
          <p className="section-index">Our services</p>
          <h1 className="section-title">Comprehensive Biomedical Engineering Solutions</h1>
          <div className="services-grid mt-10">
            {services.map(({ icon: Icon, title, description }, index) => (
              <article className="service-card" key={title}>
                <div className="service-card-top">
                  <span className="service-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="service-index">0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <Link to="/contact">
                  Discuss this service <ArrowRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <Link className="button-link button-link-dark mt-10" to="/contact">
            Request a service <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
