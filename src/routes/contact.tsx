import { createFileRoute } from "@tanstack/react-router";

import { PageLayout } from "../components/PageLayout";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact | LARRY Biomedical Engineering Services" }] }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageLayout>
      <section className="section-pad">
        <div className="site-wrap max-w-4xl">
          <p className="section-index">Contact</p>
          <h1 className="section-title">Request Biomedical Engineering Support</h1>
          <p className="mt-6 text-lg leading-8 text-[var(--brand-muted)]">
            Contact our team to discuss equipment installation, maintenance, repair, calibration or consultancy.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--brand-line)] p-6">
              <h2 className="text-xl font-semibold text-[var(--brand-navy)]">Telephone</h2>
              <p className="mt-3 text-[var(--brand-muted)]">+234 910 157 8502</p>
            </div>
            <div className="rounded-xl border border-[var(--brand-line)] p-6">
              <h2 className="text-xl font-semibold text-[var(--brand-navy)]">Email</h2>
              <p className="mt-3 text-[var(--brand-muted)]">info@larrybiomedical.com,ng</p>
            </div>
            <div className="rounded-xl border border-[var(--brand-line)] p-6">
              <h2 className="text-xl font-semibold text-[var(--brand-navy)]">Office</h2>
              <p className="mt-3 text-[var(--brand-muted)]">2 Egbeda Bus Stop, Egbeda - Idimu Road, Lagos, Nigeria</p>
            </div>
            <div className="rounded-xl border border-[var(--brand-line)] p-6">
              <h2 className="text-xl font-semibold text-[var(--brand-navy)]">Business hours</h2>
              <p className="mt-3 text-[var(--brand-muted)]">Weekdays: 9:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
