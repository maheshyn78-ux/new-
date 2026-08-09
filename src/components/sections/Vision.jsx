import { motion } from "framer-motion";
import BurstRing from "../BurstRing.jsx";

const ease = [0.16, 1, 0.3, 1];

export default function Vision() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 md:py-36">
      <div className="pointer-events-none absolute -left-16 bottom-0 opacity-20 md:-left-6">
        <BurstRing size={220} ticks={36} />
      </div>
      <div className="container-x relative">
        <p className="eyebrow text-center">Vision</p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="font-display text-balance mx-auto mt-6 max-w-3xl text-center text-[10vw] leading-[1.05] tracking-[-0.01em] text-paper sm:text-[6vw] md:text-[3.4rem]"
        >
          Transforming CA execution.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease, delay: 0.15 }}
          className="mx-auto mt-4 max-w-2xl text-center font-display italic text-[22px] text-orchid-soft md:text-[26px]"
        >
          From operational friction to strategic advisory.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease, delay: 0.3 }}
          className="mx-auto mt-8 max-w-xl text-center text-[15px] leading-relaxed text-mist"
        >
          Duolarity's vision is to build the definitive operating system for
          Chartered Accountant firms — merging daily practice administration,
          automated accounting execution, and AI-driven Virtual CFO advisory.
        </motion.p>
      </div>
    </section>
  );
}
