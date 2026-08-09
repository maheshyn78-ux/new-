import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1];
const STEPS = ["Fragmented Work", "Automated Execution", "Intelligent Advisory"];

export default function Transformation() {
  return (
    <section className="relative border-y border-line bg-surface/30 py-24 md:py-28">
      <div className="container-x">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-center md:gap-4 md:text-left">
          {STEPS.map((s, i) => (
            <motion.div key={s} className="flex items-center gap-4 md:gap-5">
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: i * 0.15 }}
                className={`font-display text-[7vw] leading-none sm:text-[4vw] md:text-[2.4rem] ${
                  i === 2 ? "text-orchid-soft italic" : "text-paper/90"
                }`}
              >
                {s}
              </motion.span>
              {i < STEPS.length - 1 && (
                <ArrowRight className="hidden shrink-0 text-mist md:block" size={26} strokeWidth={1.3} />
              )}
            </motion.div>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mx-auto mt-10 max-w-xl text-center text-[14.5px] leading-relaxed text-mist"
        >
          Duolarity is designed to help CA firms move beyond repetitive
          operational work toward strategic financial advisory.
        </motion.p>
      </div>
    </section>
  );
}
