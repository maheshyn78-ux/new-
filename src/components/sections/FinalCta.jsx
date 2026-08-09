import { motion } from "framer-motion";
import BurstRing from "../BurstRing.jsx";

const ease = [0.16, 1, 0.3, 1];

export default function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-36 md:py-48">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.15]">
        <BurstRing size={520} ticks={48} />
      </div>
      <div className="container-x relative flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="eyebrow"
        >
          Duolarity
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease, delay: 0.1 }}
          className="font-display text-balance mt-6 max-w-3xl text-[11vw] leading-[1.02] tracking-[-0.01em] text-paper sm:text-[7vw] md:text-[4.2rem]"
        >
          Build the future of CA practice.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease, delay: 0.25 }}
          className="mt-6 max-w-md text-[15px] leading-relaxed text-mist"
        >
          Practice management. Accounting automation. Virtual CFO intelligence.
        </motion.p>
        <motion.a
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease, delay: 0.4 }}
          href="mailto:adarshrajp212@gmail.com"
          className="mt-10 inline-flex items-center rounded-full bg-paper px-9 py-4 text-[14px] font-medium tracking-wide text-ink transition-transform duration-300 hover:scale-[1.04]"
        >
          Get in Touch
        </motion.a>
      </div>
    </section>
  );
}
