export default function Footer() {
  return (
    <footer className="w-full bg-black/30 border-t border-white/5">
      <div className="w-full max-w-7xl mx-auto px-8 py-4">
        <div className="flex justify-between items-center">
          <p className="text-white/20 text-[8px] tracking-[0.2em] font-mono">
            BIG RPS // 2024
          </p>
          <div className="flex gap-3">
            <span className="text-white/20 text-[8px] tracking-wider">⚡</span>
            <span className="text-white/20 text-[8px] tracking-wider">🎯</span>
            <span className="text-white/20 text-[8px] tracking-wider">🔥</span>
          </div>
          <p className="text-white/20 text-[8px] tracking-[0.2em] font-mono">
            v1.0 — STABLE
          </p>
        </div>
      </div>
    </footer>
  );
}
