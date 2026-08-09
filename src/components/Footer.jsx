export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink py-12">
      <div className="container-x flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 40 40" className="h-6 w-6">
            {Array.from({ length: 16 }).map((_, i) => {
              const a = (i / 16) * Math.PI * 2;
              const len = i % 4 === 0 ? 6 : 3.5;
              const x1 = 20 + Math.cos(a) * (14 - len);
              const y1 = 20 + Math.sin(a) * (14 - len);
              const x2 = 20 + Math.cos(a) * 14;
              const y2 = 20 + Math.sin(a) * 14;
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8f8a96" strokeWidth="1.3" strokeLinecap="round" />;
            })}
          </svg>
          <div>
            <p className="font-display text-[15px] text-paper">Duolarity Private Limited</p>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-mist">
              FinTech · B2B SaaS · Financial Advisory
            </p>
          </div>
        </div>

        <a href="mailto:adarshrajp212@gmail.com" className="text-[13.5px] text-mist hover:text-paper transition-colors">
          adarshrajp212@gmail.com
        </a>

        <p className="font-mono text-[11px] text-mist">© {new Date().getFullYear()} Duolarity Private Limited</p>
      </div>
    </footer>
  );
}
