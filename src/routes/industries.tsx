import { createFileRoute } from "@tanstack/react-router";

import { PageLayout } from "../components/PageLayout";

const industries = [
  "Hospitals & Healthcare Facilities",
  "Diagnostic & Medical Laboratories",
  "Specialist Clinics",
  "Medical & Diagnostic Centres",
  "Spa & Aesthetic Facilities",
  "Healthcare Institutions",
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
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <article className="rounded-xl border border-[var(--brand-line)] p-6" key={industry}>
                <span className="section-index">Sector 0{index + 1}</span>
                <h2 className="mt-4 text-xl font-semibold text-[var(--brand-navy)]">{industry}</h2>
                <p className="mt-3 leading-7 text-[var(--brand-muted)]">
                  Biomedical engineering and equipment support tailored to the organisation's technical environment.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
