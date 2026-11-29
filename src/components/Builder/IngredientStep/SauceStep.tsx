import { sauces } from "@/lib/data";
import { Check } from "lucide-react";

export const SauceStep = ({ bowlConfig, setBowlConfig }: any) => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D3] shadow-2xs animate-[fadeIn_0.25s_ease-out]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#F29B50]">
            Step 4 of 5 · Pick up to 2
          </span>
          <h2 className="text-2xl font-extrabold text-[#252525] mt-0.5">
            Choose Your Sauce
          </h2>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F7F5EB] text-[#252525]/70">
          House-Made
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sauces.map((sauce) => {
          const selected = bowlConfig.sauces.includes(sauce.id);
          return (
            <button
              key={sauce.id}
              onClick={() => {
                setBowlConfig((prev: any) => {
                  const exists = prev.sauces.includes(sauce.id);
                  if (exists) {
                    return {
                      ...prev,
                      sauces: prev.sauces.filter(
                        (id: string) => id !== sauce.id
                      ),
                    };
                  }
                  const nextSauces =
                    prev.sauces.length >= 2
                      ? [prev.sauces[1], sauce.id]
                      : [...prev.sauces, sauce.id];
                  return { ...prev, sauces: nextSauces };
                });
              }}
              className={`p-5 rounded-2xl border-2 text-left transition-all flex items-start justify-between gap-3 cursor-pointer ${
                selected
                  ? "border-[#F29B50] bg-[#F29B50]/10 shadow-xs"
                  : "border-[#EAE5D3] bg-[#FAF9F4] hover:border-[#F29B50]/50"
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className="w-8 h-8 rounded-full mt-0.5 shrink-0 shadow-xs"
                  style={{ backgroundColor: sauce.color }}
                />
                <div>
                  <h3 className="font-bold text-base text-[#252525]">
                    {sauce.name}
                  </h3>
                  <p className="text-xs text-[#252525]/65 mt-1">{sauce.desc}</p>
                  <span className="inline-block text-xs font-extrabold text-[#8BAF72] mt-2">
                    Included · {sauce.calories} kcal
                  </span>
                </div>
              </div>

              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center border shrink-0 ${
                  selected
                    ? "bg-[#F29B50] border-[#F29B50] text-white"
                    : "border-[#CFC9B4] bg-white"
                }`}
              >
                {selected && <Check className="w-3.5 h-3.5" />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
