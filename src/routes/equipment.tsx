import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ClipboardCheck,
  FlaskConical,
  HeartPulse,
  MonitorCog,
  Settings2,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { PageLayout } from "../components/PageLayout";

const equipment: { icon: LucideIcon; title: string }[] = [
  { icon: HeartPulse, title: "Patient Monitoring Equipment" },
  { icon: FlaskConical, title: "Laboratory Equipment" },
  { icon: Activity, title: "Diagnostic Equipment" },
  { icon: MonitorCog, title: "Medical Imaging Equipment" },
  { icon: ShieldCheck, title: "Life-Support Equipment" },
  { icon: Settings2, title: "Therapeutic Equipment" },
  { icon: ClipboardCheck, title: "Surgical & Clinical Equipment" },
  { icon: HeartPulse, title: "Spa & Aesthetic Equipment" },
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
            {equipment.map(({ icon: Icon, title }) => (
              <div className="equipment-item" key={title}>
                <Icon aria-hidden="true" />
                <span>{title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
