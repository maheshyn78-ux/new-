import { motion } from "framer-motion";

// A dotted radial burst that echoes the Duolarity logo mark.
// Used sparingly as the page's signature graphic.
export default function BurstRing({ size = 120, ticks = 28, className = "", spin = true, color = "var(--color-orchid-soft)" }) {
  const items = Array.from({ length: ticks });
  const radius = size / 2;
  return (
    <motion.svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      animate={spin ? { rotate: 360 } : undefined}
      transition={spin ? { duration: 40, repeat: Infinity, ease: "linear" } : undefined}
    >
      {items.map((_, i) => {
        const angle = (i / ticks) * Math.PI * 2;
        const len = i % 3 === 0 ? 7 : 4;
        const x1 = 50 + Math.cos(angle) * (34 - len);
        const y1 = 50 + Math.sin(angle) * (34 - len);
        const x2 = 50 + Math.cos(angle) * 34;
        const y2 = 50 + Math.sin(angle) * 34;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth={i % 3 === 0 ? 1.6 : 1}
            strokeLinecap="round"
            opacity={0.55 + (i % 4) * 0.1}
          />
        );
      })}
    </motion.svg>
  );
}
