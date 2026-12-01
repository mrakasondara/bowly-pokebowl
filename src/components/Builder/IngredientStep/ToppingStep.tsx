import { Check, Plus } from "lucide-react";
import { toppings } from "@/lib/data";
import toRupiah from "@develoka/angka-rupiah-js";

export const ToppingStep = ({ bowlConfig, setBowlConfig }: any) => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D3] shadow-2xs animate-[fadeIn_0.25s_ease-out]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#8BAF72]">
            Step 3 of 5 · Multi-Select
          </span>
          <h2 className="text-2xl font-extrabold text-[#252525] mt-0.5">
            Choose Your Toppings
          </h2>
        </div>
        <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#8BAF72]/15 text-[#3B5928]">
          {bowlConfig.toppings.length} Selected
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
        {toppings.map((topping) => {
          const selected = bowlConfig.toppings.includes(topping.id);
          return (
            <button
              key={topping.id}
              onClick={() => {
                setBowlConfig((prev: any) => {
                  const exists = prev.toppings.includes(topping.id);
                  return {
                    ...prev,
                    toppings: exists
                      ? prev.toppings.filter((id: string) => id !== topping.id)
                      : [...prev.toppings, topping.id],
                  };
                });
              }}
              className={`p-4 rounded-2xl border-2 text-left transition-all flex flex-col justify-between cursor-pointer ${
                selected
                  ? "border-[#8BAF72] bg-[#8BAF72]/12 shadow-xs"
                  : "border-[#EAE5D3] bg-[#FAF9F4] hover:border-[#8BAF72]/50"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className="w-7 h-7 rounded-full border border-black/10"
                  style={{ backgroundColor: topping.color }}
                />
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center border ${
                    selected
                      ? "bg-[#8BAF72] border-[#8BAF72] text-white"
                      : "border-[#CFC9B4] bg-white"
                  }`}
                >
                  {selected ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 text-[#252525]/40" />
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-sm text-[#252525]">
                  {topping.name}
                </h3>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[11px] text-[#252525]/55">
                    {topping.calories} kcal
                  </span>
                  <span className="text-xs font-extrabold text-[#8BAF72]">
                    {topping.price === 0
                      ? "Free"
                      : `+${toRupiah(topping.price, {
                          useUnit: true,
                          floatingPoint: 0,
                        })}`}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
