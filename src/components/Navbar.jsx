import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Platform", href: "#platform" },
  { label: "Technology", href: "#technology" },
  { label: "Roadmap", href: "#roadmap" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-xl bg-ink/70 border-b border-line" : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="container-x flex items-center justify-between h-[76px]">
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <span className="relative flex h-7 w-7 items-center justify-center">
            <svg viewBox="0 0 40 40" className="h-7 w-7">
              {Array.from({ length: 16 }).map((_, i) => {
                const a = (i / 16) * Math.PI * 2;
                const len = i % 4 === 0 ? 6 : 3.5;
                const x1 = 20 + Math.cos(a) * (14 - len);
                const y1 = 20 + Math.sin(a) * (14 - len);
                const x2 = 20 + Math.cos(a) * 14;
                const y2 = 20 + Math.sin(a) * 14;
                return (
                  <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c9b6e0" strokeWidth="1.4" strokeLinecap="round" />
                );
              })}
            </svg>
          </span>
          <span className="font-display text-[18px] tracking-tight text-paper">Duolarity</span>
        </a>

        <div className="hidden md:flex items-center gap-9">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13.5px] text-mist hover:text-paper transition-colors duration-300 tracking-wide"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-full border border-line px-5 py-2 text-[13px] tracking-wide text-paper hover:border-orchid-soft/60 hover:bg-surface-2 transition-all duration-300"
        >
          Get in Touch
        </a>

        <button
          className="md:hidden text-paper"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-ink/95 backdrop-blur-xl border-b border-line"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-[15px] text-mist hover:text-paper border-b border-line last:border-b-0"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex items-center justify-center rounded-full border border-line px-5 py-2.5 text-[13px] text-paper"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
