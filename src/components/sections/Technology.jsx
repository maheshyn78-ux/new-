import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ScanEye, ShieldCheck, BrainCircuit } from "lucide-react";
import TiltCard from "../TiltCard.jsx";

const ease = [0.16, 1, 0.3, 1];

const LAYERS = [
  {
    icon: ScanEye,
    title: "Vision-Language AI",
    body: "For document ingestion and difficult banking statement layouts.",
  },
  {
    icon: ShieldCheck,
    title: "Deterministic Financial Rules Engine",
    body: "Applies strict Indian accounting and tax logic to generated ledger entries.",
  },
  {
    icon: BrainCircuit,
    title: "AI Virtual CFO & Compliance Intelligence",
    body: "Identifies financial trends, cost leakages, margin changes, concentration risks and compliance triggers.",
  },
];

export default function Technology() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const gridY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.3, 0.1]);

  return (
    <section id="technology" ref={ref} className="relative overflow-hidden bg-[#0c0a0e] py-28 md:py-36">
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          y: gridY,
        }}
      />
      <motion.div
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-rose-soft blur-[130px]"
      />
      <div className="container-x relative">
        <p className="eyebrow">Technology</p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="font-display mt-5 max-w-2xl text-[9vw] leading-[1.05] tracking-[-0.01em] text-paper sm:text-[6vw] md:text-[3.2rem]"
        >
          Automation with financial discipline.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-5 max-w-xl text-[15px] leading-relaxed text-mist"
        >
          AI handles complexity. Deterministic rules enforce financial correctness.
        </motion.p>

        <div className="relative mt-16 grid gap-6 md:grid-cols-3">
          {/* connecting line for md+ */}
          <div className="pointer-events-none absolute left-0 right-0 top-[52px] hidden h-[1px] bg-gradient-to-r from-transparent via-line to-transparent md:block" />
          {LAYERS.map((l, i) => (
            <motion.div
              key={l.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease, delay: i * 0.12 }}
            >
              <TiltCard className="relative h-full rounded-2xl border border-line bg-surface/50 p-8">
                <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ink text-orchid-soft">
                  <l.icon size={18} strokeWidth={1.6} />
                </span>
                <h3 className="font-display mt-6 text-[19px] leading-snug text-paper">{l.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-mist">{l.body}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
