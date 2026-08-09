import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";
import BurstRing from "../BurstRing.jsx";
import heroVideo from "../../assets/hero.mp4";

const ease = [0.16, 1, 0.3, 1];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // mouse parallax
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 60, damping: 20 });
  const smy = useSpring(my, { stiffness: 60, damping: 20 });
  const burstX = useTransform(smx, [0, 1], [-24, 24]);
  const burstY = useTransform(smy, [0, 1], [-24, 24]);
  const glowX = useTransform(smx, [0, 1], [-40, 40]);
  const glowY = useTransform(smy, [0, 1], [-40, 40]);

  useEffect(() => {
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] flex flex-col overflow-hidden bg-ink">
      <motion.div style={{ y: videoY, scale: videoScale }} className="absolute inset-0">
        <video
          className="h-full w-full object-cover opacity-[0.62]"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-ink/45 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-ink/80" />
      </motion.div>

      {/* drifting glow that follows the cursor */}
      <motion.div
        aria-hidden
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[90px]"
      >
        <div className="h-full w-full rounded-full bg-gradient-to-br from-rose-soft via-orchid to-transparent" />
      </motion.div>

      {/* ambient bursts, echo the logo mark, drift with cursor + scroll */}
      <motion.div
        style={{ x: burstX, y: burstY }}
        className="absolute -right-10 top-24 md:right-10 md:top-28 opacity-60"
      >
        <BurstRing size={180} ticks={32} />
      </motion.div>
      <motion.div
        style={{ x: useTransform(burstX, (v) => -v * 0.6), y: useTransform(burstY, (v) => -v * 0.6) }}
        className="absolute left-4 bottom-16 hidden opacity-30 md:block"
      >
        <BurstRing size={110} ticks={24} spin={false} color="var(--color-rose-soft)" />
      </motion.div>

      <motion.div style={{ y: contentY, opacity: fade }} className="relative z-10 flex-1 flex flex-col justify-center">
        <div className="container-x">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
            className="eyebrow mb-7"
          >
            Duolarity Private Limited
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease, delay: 0.25 }}
              className="font-display text-balance text-[13vw] leading-[0.98] tracking-[-0.02em] text-paper sm:text-[9vw] md:text-[6.4vw] lg:text-[86px]"
            >
              The operating system
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease, delay: 0.38 }}
              className="font-display text-balance text-[13vw] leading-[0.98] tracking-[-0.02em] text-orchid-soft italic sm:text-[9vw] md:text-[6.4vw] lg:text-[86px]"
            >
              for modern CA practice.
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.6 }}
            className="mt-8 max-w-[520px] text-[16px] leading-relaxed text-mist md:text-[17px]"
          >
            Unifying practice management, AI ledger automation, and Virtual CFO
            intelligence into a single, disciplined system.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.75 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#platform"
              className="inline-flex items-center rounded-full bg-paper px-7 py-3.5 text-[13.5px] font-medium tracking-wide text-ink transition-transform duration-300 hover:scale-[1.03]"
            >
              Explore the Platform
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-line px-7 py-3.5 text-[13.5px] tracking-wide text-paper transition-colors duration-300 hover:border-orchid-soft/60"
            >
              Talk to Duolarity
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="relative z-10 mb-10 flex justify-center"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-9 w-[1px] bg-gradient-to-b from-transparent via-orchid-soft/70 to-transparent"
        />
      </motion.div>
    </section>
  );
}
