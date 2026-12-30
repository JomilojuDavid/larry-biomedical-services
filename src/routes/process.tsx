import { createFileRoute } from "@tanstack/react-router";

import { PageLayout } from "../components/PageLayout";

const steps = [
  ["01", "Request a Service", "Share your equipment or technical support requirements with our team."],
  ["02", "Assessment & Diagnosis", "We assess the reported issue and determine an appropriate technical response."],
  ["03", "Engineering Intervention", "We carry out the agreed installation, maintenance, repair or calibration service."],
  ["04", "Testing & Verification", "We assess the equipment's operational condition following the intervention."],
];

export const Route = createFileRoute("/process")({
  head: () => ({ meta: [{ title: "Our Process | LARRY Biomedical Engineering Services" }] }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <PageLayout>
      <section className="section-pad">
        <div className="site-wrap">
          <p className="section-index">Our process</p>
          <h1 className="section-title">Simple, Professional and Reliable Service</h1>
          <div className="process-grid mt-10">
            {steps.map(([number, title, description]) => (
              <article className="process-step" key={number}>
                <span className="process-number">{number}</span>
                <h2>{title}</h2>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
