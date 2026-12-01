import { bases } from "@/lib/data";
import toRupiah from "@develoka/angka-rupiah-js";
import { Check } from "lucide-react";

export const BaseStep = ({ bowlConfig, setBowlConfig }: any) => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D3] shadow-2xs animate-[fadeIn_0.25s_ease-out]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#8BAF72]">
            Step 1 of 5 · Pick 1
          </span>
          <h2 className="text-2xl font-extrabold text-[#252525] mt-0.5">
            Choose Your Base
          </h2>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F7F5EB] text-[#252525]/70">
          Foundation
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {bases.map((base) => {
          const selected = bowlConfig.base === base.id;
          return (
            <button
              key={base.id}
              onClick={() =>
                setBowlConfig((prev: any) => ({ ...prev, base: base.id }))
              }
              className={`p-5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between cursor-pointer cursor-pointer ${
                selected
                  ? "border-[#8BAF72] bg-[#8BAF72]/10 shadow-xs"
                  : "border-[#EAE5D3] bg-[#FAF9F4] hover:border-[#8BAF72]/50"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span
                    className="w-8 h-8 rounded-full border border-black/10 shrink-0 shadow-inner"
                    style={{ backgroundColor: base.color }}
                  />
                  <div>
                    <h3 className="font-bold text-base text-[#252525]">
                      {base.name}
                    </h3>
                    <span className="text-xs text-[#252525]/55">
                      {base.calories} kcal
                    </span>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                    selected
                      ? "bg-[#8BAF72] border-[#8BAF72] text-white"
                      : "border-[#CFC9B4] bg-white"
                  }`}
                >
                  {selected && <Check className="w-3.5 h-3.5" />}
                </div>
              </div>
              <p className="text-xs text-[#252525]/70 mt-3">{base.desc}</p>
              <p className="text-xs font-extrabold text-[#8BAF72] mt-3">
                {base.price === 0
                  ? "Included"
                  : `+${toRupiah(base.price, {
                      useUnit: true,
                      floatingPoint: 0,
                    })}`}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
