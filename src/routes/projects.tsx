import { createFileRoute } from "@tanstack/react-router";

import { PageLayout } from "../components/PageLayout";
import aestheticEquipment from "../assets/aesthetic-equipment.jpg";
import calibrationBench from "../assets/calibration-bench.jpg";
import diagnosticLab from "../assets/diagnostic-lab.jpg";
import hospitalEquipment from "../assets/hospital-equipment.jpg";

const projects = [
  {
    name: "Placeholder Project 1",
    date: "Date to be supplied",
    location: "Location to be supplied",
    image: hospitalEquipment,
    alt: "Existing site image used as a project placeholder",
  },
  {
    name: "Placeholder Project 2",
    date: "Date to be supplied",
    location: "Location to be supplied",
    image: diagnosticLab,
    alt: "Existing site image used as a project placeholder",
  },
  {
    name: "Placeholder Project 3",
    date: "Date to be supplied",
    location: "Location to be supplied",
    image: calibrationBench,
    alt: "Existing site image used as a project placeholder",
  },
  {
    name: "Placeholder Project 4",
    date: "Date to be supplied",
    location: "Location to be supplied",
    image: aestheticEquipment,
    alt: "Existing site image used as a project placeholder",
  },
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
          <div className="industries-grid mt-10">
            {projects.map((project, index) => (
              <article className="industry-card" key={project.name}>
                <img
                  className="industry-image"
                  src={project.image}
                  alt={project.alt}
                  width={1792}
                  height={1008}
                  loading="lazy"
                />
                <div className="industry-content">
                  <span>Project 0{index + 1}</span>
                  <h2>{project.name}</h2>
                  <p>
                    {project.date} · {project.location}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
