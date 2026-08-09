import { motion } from "framer-motion";

const TAGS = ["FinTech", "B2B SaaS", "Financial Advisory", "LegalTech"];

export default function TrustStrip() {
  return (
    <section className="relative border-y border-line bg-surface/40">
      <div className="container-x flex flex-col items-center justify-between gap-5 py-7 md:flex-row">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2"
        >
          {TAGS.map((t) => (
            <span key={t} className="font-mono text-[11px] tracking-[0.18em] uppercase text-mist">
              {t}
            </span>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-2 rounded-full border border-line px-4 py-1.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-rose-soft animate-pulse" />
          <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-orchid-soft">
            Functional Prototype / Internal Alpha
          </span>
        </motion.div>
      </div>
    </section>
  );
}
