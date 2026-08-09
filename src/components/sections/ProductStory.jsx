import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1];
const STAGES = ["Operations", "Accounting Intelligence", "Advisory Intelligence"];

export default function ProductStory() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 md:py-32">
      <div className="container-x">
        <div className="relative mx-auto max-w-4xl">
          <div className="flex flex-col items-center gap-0">
            {STAGES.map((s, i) => (
              <div key={s} className="flex w-full flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease, delay: i * 0.15 }}
                  className="relative w-full max-w-sm rounded-2xl border border-line bg-surface/70 px-8 py-6 text-center backdrop-blur-sm"
                  style={{
                    boxShadow: i === 2 ? "0 0 60px -12px rgba(239,47,143,0.35)" : "none",
                  }}
                >
                  <span className="font-mono text-[11px] tracking-[0.16em] text-mist">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display mt-1 text-[20px] text-paper md:text-[22px]">{s}</h3>
                </motion.div>
                {i < STAGES.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0, opacity: 0 }}
                    whileInView={{ scaleY: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease, delay: i * 0.15 + 0.25 }}
                    className="h-14 w-[1.5px] origin-top bg-gradient-to-b from-orchid-soft/70 to-rose-soft/70 md:h-16"
                  />
                )}
              </div>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-14 text-center text-[14px] tracking-[0.02em] text-mist"
          >
            <span className="text-paper">Execution</span> → <span className="text-paper">Automation</span> → <span className="text-paper">Advisory</span>
          </motion.p>
        </div>
      </div>
    </section>
  );
}
