import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1];

const PHASES = [
  {
    n: "01",
    label: "Current Foundation",
    time: "Active",
    body: "Functional prototype complete. Core task allocation engine, AI statement parser and preliminary CFO insight modules undergoing internal pilot testing.",
  },
  {
    n: "02",
    label: "Market Validation",
    time: "0–6 months",
    body: "DPIIT onboarding and commercial MVP rollout across 25+ partner CA firms.",
  },
  {
    n: "03",
    label: "Commercial Scale",
    time: "6–18 months",
    body: "Nationwide India launch and deeper integrations with banking portals, ERPs and tax-filing platforms.",
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative bg-surface/30 py-28 md:py-36">
      <div className="container-x">
        <p className="eyebrow">Roadmap</p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="font-display mt-5 max-w-2xl text-[9vw] leading-[1.05] tracking-[-0.01em] text-paper sm:text-[6vw] md:text-[3.2rem]"
        >
          Strategic milestones.
        </motion.h2>

        <div className="relative mt-20">
          <div className="absolute left-[15px] top-2 bottom-2 w-[1.5px] bg-line md:left-1/2 md:-translate-x-1/2" />
          <div className="space-y-14 md:space-y-20">
            {PHASES.map((p, i) => (
              <motion.div
                key={p.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease, delay: i * 0.1 }}
                className={`relative flex flex-col gap-4 pl-10 md:w-1/2 md:pl-0 ${
                  i % 2 === 0 ? "md:pr-14 md:ml-0 md:text-right" : "md:pl-14 md:ml-auto"
                }`}
              >
                <span className="absolute top-1 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-rose-soft/50 bg-ink font-mono text-[11px] text-rose-soft md:hidden">
                  {p.n}
                </span>
                <span
                  className="hidden md:flex absolute top-1 h-8 w-8 items-center justify-center rounded-full border border-rose-soft/50 bg-ink font-mono text-[11px] text-rose-soft"
                  style={i % 2 === 0 ? { right: -16, transform: "translateX(50%)" } : { left: -16, transform: "translateX(-50%)" }}
                >
                  {p.n}
                </span>
                <div>
                  <div className={`flex items-baseline gap-3 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                    <h3 className="font-display text-[21px] text-paper">{p.label}</h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-orchid-soft">{p.time}</span>
                  </div>
                  <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-mist md:inline-block">{p.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
