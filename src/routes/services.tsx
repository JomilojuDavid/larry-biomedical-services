import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PageLayout } from "../components/PageLayout";

const services = [
  "Medical Equipment Installation",
  "Preventive Maintenance",
  "Repair & Troubleshooting",
  "Calibration & Performance Testing",
  "Laboratory Equipment Servicing",
  "Spa & Aesthetic Equipment Servicing",
  "Inspection & Safety Testing",
  "Technical Consultancy",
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
            {services.map((service, index) => (
              <article className="service-card" key={service}>
                <div className="service-card-top">
                  <span className="service-icon">0{index + 1}</span>
                </div>
                <h3>{service}</h3>
                <p>Professional technical support tailored to the equipment type and facility requirement.</p>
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
