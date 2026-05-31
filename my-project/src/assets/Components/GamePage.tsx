import { NavLink } from "react-router";
import { useEffect, useState } from "react";
import { requestAPI } from "../../utils/request";

const API = "https://vanya.kiberone.shide.world";

type Item = {
  id: number;
  slug: string;
  emoji: string;
  name: string;
  stat: string;
  gradient: string;
};

type Outcome = "win" | "lose" | "draw";

type Round = {
  id: number;
  player: Item;
  bot: Item;
  outcome: Outcome;
  result_title: string;
  log: string;
  reason: string;
  confidence: number;
  physics_engine: string;
  created_at: string;
};

export default function GamePage() {
  const [items, setItems] = useState<Item[]>([]);
  const [round, setRound] = useState<Round | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [playing, setPlaying] = useState<boolean>(false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  useEffect(() => {
    void loadInitialData();
  }, []);

  async function loadInitialData() {
    try {
      setError(null);
      const [loadedItems] = await Promise.all([
        requestAPI<Item[]>("/api/items"),
      ]);
      setItems(loadedItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Backend is unvailable");
    }
  }

  async function play(item: Item) {
    try {
      setError(null);
      setPlaying(true);
      setSelectedSlug(item.slug);
      const nextRound = await requestAPI<Round>("/api/rounds", {
        method: "POST",
        body: JSON.stringify({ player_slug: item.slug }),
      });
      setRound(nextRound);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Backend is unvailable");
    } finally {
      setPlaying(false);
    }
  }

  return (
    <>
      <div className="flex w-full max-w-6xl items-center">
        <div className="w-full flex gap-4 h-fit items-stretch">
          {/* Левая сетка - дерзкий минимализм */}
          <div className="flex-2 grid grid-cols-5 gap-3 p-8">
            {items.map((item) => (
              <a
                onClick={() => void play(item)}
                key={item.id}
                className="group relative flex flex-col items-center justify-center 
                             aspect-square rounded-2xl bg-white/5 backdrop-blur-sm
                             border border-white/10 hover:border-white/30
                             transition-all duration-300 cursor-pointer
                             hover:bg-white/10 hover:scale-[0.98]"
              >
                <div className="flex flex-col items-center justify-center gap-1.5 p-3">
                  <p className="text-4xl transition-transform duration-300 group-hover:scale-110">
                    {item.emoji}
                  </p>
                  <p className="text-white/80 font-medium text-xs tracking-wide">
                    {item.name}
                  </p>
                  <p className="text-white/30 text-[9px] font-mono">
                    {item.stat}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Правая панель - минималистичный стеклянный блок */}
          <div
            className="flex flex-col flex-1 bg-white/5 backdrop-blur-md rounded-3xl 
                            border border-white/10 p-5 gap-5"
          >
            {/* Блок VS - Apple стиль */}
            <div className="flex-1 w-full bg-black/40 rounded-2xl p-5">
              <div className="flex flex-row items-center h-full gap-4">
                {/* Player card */}
                <div
                  className="flex-1 h-full bg-white/5 rounded-xl p-4 
                                  border border-white/5 flex flex-col items-center justify-center gap-2"
                >
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                    <p className="text-3xl">{round?.player.emoji ?? "?"}</p>
                  </div>
                  <p className="text-white/60 text-[10px] font-medium tracking-wider">
                    PLAYER
                  </p>
                  <p className="text-white/40 text-[8px]">waiting...</p>
                </div>

                {/* VS badge */}
                <div className="shrink-0">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <p className="text-white/50 text-xs font-bold">VS</p>
                  </div>
                </div>

                {/* Computer card */}
                <div
                  className="flex-1 h-full bg-white/5 rounded-xl p-4 
                                  border border-white/5 flex flex-col items-center justify-center gap-2"
                >
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                    <p className="text-3xl">{round?.bot.emoji ?? "?"}</p>
                  </div>
                  <p className="text-white/60 text-[10px] font-medium tracking-wider">
                    CPU
                  </p>
                  <p className="text-white/40 text-[8px]">ready</p>
                </div>
              </div>
            </div>

            {/* Нижний блок - минималистичный результат */}
            <div className="flex-2 w-full bg-black/40 rounded-2xl p-5">
              <div className="h-full flex flex-col items-center justify-center gap-2">
                <p className="text-white/30 text-[10px] tracking-[0.2em] font-mono">
                  STATUS
                </p>
                <p className="text-white/70 text-sm font-light tracking-wide text-center">
                  {round?.outcome}
                  <br />
                  {round?.reason}
                </p>

                <div className="flex gap-1 mt-1">
                  <div className="w-1 h-1 rounded-full bg-white/30"></div>
                  <div className="w-1 h-1 rounded-full bg-white/30"></div>
                  <div className="w-1 h-1 rounded-full bg-white/30"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
