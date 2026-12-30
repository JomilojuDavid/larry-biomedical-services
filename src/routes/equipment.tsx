import { createFileRoute } from "@tanstack/react-router";

import { PageLayout } from "../components/PageLayout";

const equipment = [
  "Patient Monitoring Equipment",
  "Laboratory Equipment",
  "Diagnostic Equipment",
  "Medical Imaging Equipment",
  "Life-Support Equipment",
  "Therapeutic Equipment",
  "Surgical & Clinical Equipment",
  "Spa & Aesthetic Equipment",
];

export const Route = createFileRoute("/equipment")({
  head: () => ({ meta: [{ title: "Equipment | LARRY Biomedical Engineering Services" }] }),
  component: EquipmentPage,
});

function EquipmentPage() {
  return (
    <PageLayout>
      <section className="section-pad equipment-section">
        <div className="site-wrap">
          <p className="section-index">Equipment</p>
          <h1 className="section-title">Supporting Critical Healthcare Technology</h1>
          <p className="section-copy mt-6 max-w-3xl">
            Service availability depends on equipment type, model and technical assessment.
          </p>
          <div className="equipment-grid mt-10">
            {equipment.map((item) => (
              <div className="equipment-item" key={item}><span>{item}</span></div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
