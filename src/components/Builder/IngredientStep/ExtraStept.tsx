import { extras } from "@/lib/data";
import toRupiah from "@develoka/angka-rupiah-js";
import { Check, Plus } from "lucide-react";

export const ExtraStep = ({
  bowlConfig,
  setBowlConfig,
  bowlName,
  setBowlName,
}: any) => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D3] shadow-2xs animate-[fadeIn_0.25s_ease-out]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#8BAF72]">
            Step 5 of 5 · Optional Boosts
          </span>
          <h2 className="text-2xl font-extrabold text-[#252525] mt-0.5">
            Add Extras
          </h2>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F7F5EB] text-[#252525]/70">
          Power Ups
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {extras.map((extra) => {
          const selected = bowlConfig.extras.includes(extra.id);
          return (
            <button
              key={extra.id}
              onClick={() => {
                setBowlConfig((prev: any) => {
                  const exists = prev.extras.includes(extra.id);
                  return {
                    ...prev,
                    extras: exists
                      ? prev.extras.filter((id: string) => id !== extra.id)
                      : [...prev.extras, extra.id],
                  };
                });
              }}
              className={`p-5 rounded-2xl border-2 text-left transition-all flex items-start justify-between gap-3 cursor-pointer ${
                selected
                  ? "border-[#8BAF72] bg-[#8BAF72]/12 shadow-xs"
                  : "border-[#EAE5D3] bg-[#FAF9F4] hover:border-[#8BAF72]/50"
              }`}
            >
              <div>
                <h3 className="font-bold text-base text-[#252525]">
                  {extra.name}
                </h3>
                <p className="text-xs text-[#252525]/65 mt-1">{extra.desc}</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-sm font-extrabold text-[#252525]">
                    +
                    {toRupiah(extra.price, {
                      useUnit: true,
                      floatingPoint: 0,
                    })}
                  </span>
                  <span className="text-xs text-[#252525]/50">
                    · +{extra.calories} kcal
                  </span>
                </div>
              </div>

              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center border shrink-0 ${
                  selected
                    ? "bg-[#8BAF72] border-[#8BAF72] text-white"
                    : "border-[#CFC9B4] bg-white"
                }`}
              >
                {selected ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Plus className="w-4 h-4 text-[#252525]/50" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-[#EAE5D3]">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#252525]/65 mb-2">
          Name Your Creation (Optional)
        </label>
        <input
          type="text"
          value={bowlName}
          onChange={(e) => setBowlName(e.target.value)}
          placeholder="e.g., Friday Salmon Power Bowl"
          className="w-full px-4 py-3 rounded-2xl bg-[#FAF9F4] border border-[#DFD9C5] text-sm font-semibold text-[#252525] focus:outline-none focus:border-[#8BAF72]"
        />
      </div>
    </div>
  );
};
