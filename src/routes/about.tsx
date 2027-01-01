import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PageLayout } from "../components/PageLayout";
import calibrationBench from "../assets/calibration-bench.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About | LARRY Biomedical Engineering Services" }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageLayout>
      <section className="section-pad">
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
            <h1 className="section-title">Your Trusted Partner in Biomedical Engineering</h1>
            <p>
              LARRY Biomedical Engineering Services delivers professional, reliable and
              cost-effective technical solutions for medical, laboratory and aesthetic equipment.
            </p>
            <p>
              We help healthcare facilities maintain equipment performance, accuracy and safety
              through practical engineering services and dedicated technical support.
            </p>
            <div className="about-tagline">
              Reliable Equipment. Quality Engineering. Better Healthcare.
            </div>
            <Link className="button-link button-link-dark" to="/services">
              Explore our services <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
