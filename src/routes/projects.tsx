import { createFileRoute } from "@tanstack/react-router";

import { PageLayout } from "../components/PageLayout";
import aestheticEquipment from "../assets/aesthetic-equipment.jpg";
import calibrationBench from "../assets/calibration-bench.jpg";
import diagnosticLab from "../assets/diagnostic-lab.jpg";
import hospitalEquipment from "../assets/hospital-equipment.jpg";

const projects = [
  { name: "Placeholder Project 1", date: "Date to be supplied", location: "Location to be supplied", image: hospitalEquipment, alt: "Existing site image used as a project placeholder" },
  { name: "Placeholder Project 2", date: "Date to be supplied", location: "Location to be supplied", image: diagnosticLab, alt: "Existing site image used as a project placeholder" },
  { name: "Placeholder Project 3", date: "Date to be supplied", location: "Location to be supplied", image: calibrationBench, alt: "Existing site image used as a project placeholder" },
  { name: "Placeholder Project 4", date: "Date to be supplied", location: "Location to be supplied", image: aestheticEquipment, alt: "Existing site image used as a project placeholder" },
];

export const Route = createFileRoute("/projects")({
  head: () => ({ meta: [{ title: "Our Projects | LARRY Biomedical Engineering Services" }] }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <PageLayout>
      <section className="section-pad">
        <div className="site-wrap">
          <p className="section-index">Our projects</p>
          <h1 className="section-title">Past Work & Project Gallery</h1>
          <p className="section-copy mt-6 max-w-3xl">
            Existing website images are shown as placeholders. Replace each project name, date,
            location and picture with confirmed past-work details when supplied.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article className="overflow-hidden rounded-xl border border-[var(--brand-line)] bg-white" key={project.name}>
                <img className="h-64 w-full object-cover" src={project.image} alt={project.alt} width={1792} height={1008} loading="lazy" />
                <div className="p-6">
                  <h2 className="text-2xl font-semibold text-[var(--brand-navy)]">{project.name}</h2>
                  <dl className="mt-5 grid gap-3 text-sm">
                    <div><dt className="font-semibold text-[var(--brand-navy)]">Date</dt><dd className="text-[var(--brand-muted)]">{project.date}</dd></div>
                    <div><dt className="font-semibold text-[var(--brand-navy)]">Location</dt><dd className="text-[var(--brand-muted)]">{project.location}</dd></div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
