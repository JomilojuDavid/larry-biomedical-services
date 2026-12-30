import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PageLayout } from "../components/PageLayout";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About | LARRY Biomedical Engineering Services" }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageLayout>
      <section className="section-pad">
        <div className="site-wrap max-w-4xl">
          <p className="section-index">About LARRY</p>
          <h1 className="section-title">Your Trusted Partner in Biomedical Engineering</h1>
          <p className="mt-6 text-lg leading-8 text-[var(--brand-muted)]">
            LARRY Biomedical Engineering Services delivers professional, reliable and cost-effective
            technical solutions for medical, laboratory and aesthetic equipment.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold text-[var(--brand-navy)]">Our purpose</h2>
              <p className="mt-3 leading-7 text-[var(--brand-muted)]">
                We help healthcare facilities maintain equipment performance, accuracy and safety through
                practical engineering services and dedicated technical support.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-[var(--brand-navy)]">Our approach</h2>
              <p className="mt-3 leading-7 text-[var(--brand-muted)]">
                Every service begins by understanding the equipment, the reported issue and the needs of
                the facility before an appropriate technical response is planned.
              </p>
            </div>
          </div>
          <Link className="button-link button-link-dark mt-10" to="/services">
            Explore our services <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
