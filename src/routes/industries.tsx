import { createFileRoute } from "@tanstack/react-router";

import { PageLayout } from "../components/PageLayout";
import aestheticEquipment from "../assets/aesthetic-equipment.jpg";
import calibrationBench from "../assets/calibration-bench.jpg";
import diagnosticLab from "../assets/diagnostic-lab.jpg";
import hospitalEquipment from "../assets/hospital-equipment.jpg";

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

export const Route = createFileRoute("/industries")({
  head: () => ({ meta: [{ title: "Industries | LARRY Biomedical Engineering Services" }] }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <PageLayout>
      <section className="section-pad">
        <div className="site-wrap">
          <p className="section-index">Industries</p>
          <h1 className="section-title">Supporting Healthcare Across Multiple Sectors</h1>
          <div className="industries-grid mt-10">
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
                  <h2>{industry.title}</h2>
                  <p>{industry.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
