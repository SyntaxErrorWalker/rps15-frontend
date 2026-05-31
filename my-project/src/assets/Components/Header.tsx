import { NavLink } from "react-router";

export default function Header() {
  return (
    <header className="w-full bg-black/50 backdrop-blur-sm border-b border-white/5">
      <div className="w-full max-w-7xl mx-auto px-8 h-14 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
            <span className="text-xs">⚡</span>
          </div>
          <span className="text-white/60 border-2 border-stale-100 rounded-full p-2 text-xs tracking-[0.2em] font-mono">
            BIG RPS
          </span>
        </div>
        <div className="flex gap-1">
          <NavLink
            to="/battle"
            end
            className="px-3 py-1.5 border-2 border-stale-100 rounded-full p-2 text-white/40 text-[10px] tracking-wider hover:text-white/80 
                             transition-colors duration-200 font-mono"
          >
            /battle
          </NavLink>
          <button
            className="px-3 border-2 border-stale-100 rounded-full p-2 py-1.5 text-white/40 text-[10px] tracking-wider hover:text-white/80 
                             transition-colors duration-200 font-mono"
          >
            /elements
          </button>
          <NavLink
            to="/game"
            end
            className="ml-2 border-2 border-stale-100 rounded-full p-2 px-4 py-1.5  bg-white/5 text-white/60 text-[10px] 
                             tracking-wider hover:bg-white/10 transition-all duration-200 font-mono"
          >
            /play
          </NavLink>
        </div>
      </div>
    </header>
  );
}
