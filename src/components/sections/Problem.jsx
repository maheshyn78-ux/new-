import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TiltCard from "../TiltCard.jsx";
import BurstRing from "../BurstRing.jsx";

const ease = [0.16, 1, 0.3, 1];

const ITEMS = [
  {
    n: "01",
    title: "Fragmented Practice Operations",
    body: "Disconnected tools make job assignment, deadline tracking and employee capacity difficult to manage.",
  },
  {
    n: "02",
    title: "The Ledger Bottleneck",
    body: "Manual conversion of unstructured bank statements into double-entry accounting consumes valuable accounting time.",
  },
  {
    n: "03",
    title: "Reactive Client Service",
    body: "Operational work leaves less time for proactive business growth, cash-flow and risk advisory.",
  },
];

export default function Problem() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-ink py-28 md:py-36">
      <motion.div style={{ y: bgY, rotate }} className="pointer-events-none absolute -right-24 top-10 opacity-[0.12] md:-right-10">
        <BurstRing size={340} ticks={40} spin={false} />
      </motion.div>
      <div className="container-x">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="eyebrow"
        >
          The Problem
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.05 }}
          className="font-display text-balance mt-5 max-w-3xl text-[9vw] leading-[1.05] tracking-[-0.01em] text-paper sm:text-[6vw] md:text-[3.4rem]"
        >
          CA firms are buried in operational friction when they should be
          creating strategic value.
        </motion.h2>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease, delay: i * 0.12 }}
            >
              <TiltCard className="h-full rounded-2xl border border-line bg-surface/60 p-8">
                <span className="font-mono text-[13px] text-rose-soft">{item.n}</span>
                <h3 className="font-display mt-4 text-[22px] leading-snug text-paper">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-mist">{item.body}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
