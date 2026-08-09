import { motion } from "framer-motion";
import { LayoutGrid, ScanText, LineChart } from "lucide-react";
import TiltCard from "../TiltCard.jsx";

const ease = [0.16, 1, 0.3, 1];

const PILLARS = [
  {
    n: "01",
    icon: LayoutGrid,
    label: "Practice Management",
    title: "Built-for-purpose CA Practice Management ERP",
    body: "Centralized workspace for job allocation, stage tracking, employee bandwidth and compliance reminders.",
  },
  {
    n: "02",
    icon: ScanText,
    label: "AI Ledger Automation",
    title: "Turn financial documents into structured accounting data.",
    body: "AI-powered ingestion of PDF and Excel bank statements to generate structured, audit-ready double-entry ledger entries.",
  },
  {
    n: "03",
    icon: LineChart,
    label: "Virtual CFO",
    title: "Turn financial data into strategic insight.",
    body: "Cash-flow forecasting, working-capital insights, growth recommendations and financial intelligence.",
  },
];

export default function Platform() {
  return (
    <section id="platform" className="relative bg-surface/30 py-28 md:py-36">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">The Platform</p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
              className="font-display mt-5 text-[9vw] leading-[1.05] tracking-[-0.01em] text-paper sm:text-[6vw] md:text-[3.2rem]"
            >
              One platform.<br />Three layers of intelligence.
            </motion.h2>
          </div>
        </div>

        <div className="mt-16 space-y-5">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease, delay: i * 0.1 }}
            >
              <TiltCard intensity={4} className="rounded-2xl border border-line bg-surface/70 p-8 md:p-10">
                <div className="flex flex-col gap-8 md:flex-row md:items-center">
                  <div className="flex items-center gap-5 md:w-64 shrink-0">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-rose to-rose-soft/70 text-paper">
                      <p.icon size={20} strokeWidth={1.6} />
                    </span>
                    <div>
                      <span className="font-mono text-[11px] text-mist">{p.n}</span>
                      <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-orchid-soft">
                        {p.label}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-[24px] leading-snug text-paper md:text-[28px]">
                      {p.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-mist">{p.body}</p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
