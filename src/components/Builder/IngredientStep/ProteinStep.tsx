import { proteins } from "@/lib/data";
import toRupiah from "@develoka/angka-rupiah-js";
import { Check } from "lucide-react";

export const ProteinStep = ({ bowlConfig, setBowlConfig }: any) => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E6E2D3] shadow-2xs animate-[fadeIn_0.25s_ease-out]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#F29B50]">
            Step 2 of 5 · Pick 1
          </span>
          <h2 className="text-2xl font-extrabold text-[#252525] mt-0.5">
            Choose Your Protein
          </h2>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F7F5EB] text-[#252525]/70">
          Sashimi & Grilled
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {proteins.map((prot) => {
          const selected = bowlConfig.protein === prot.id;
          return (
            <button
              key={prot.id}
              onClick={() =>
                setBowlConfig((prev: any) => ({
                  ...prev,
                  protein: prot.id,
                }))
              }
              className={`p-5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between cursor-pointer ${
                selected
                  ? "border-[#F29B50] bg-[#F29B50]/10 shadow-xs"
                  : "border-[#EAE5D3] bg-[#FAF9F4] hover:border-[#F29B50]/50"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span
                    className="w-9 h-9 rounded-2xl shrink-0 shadow-xs"
                    style={{ backgroundColor: prot.color }}
                  />
                  <div>
                    <h3 className="font-bold text-base text-[#252525]">
                      {prot.name}
                    </h3>
                    <span className="text-xs text-[#252525]/55">
                      {prot.protein}g protein · {prot.calories} kcal
                    </span>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                    selected
                      ? "bg-[#F29B50] border-[#F29B50] text-white"
                      : "border-[#CFC9B4] bg-white"
                  }`}
                >
                  {selected && <Check className="w-3.5 h-3.5" />}
                </div>
              </div>
              <p className="text-xs text-[#252525]/70 mt-3">{prot.desc}</p>
              <p className="text-sm font-extrabold text-[#252525] mt-3">
                {toRupiah(prot.price, {
                  useUnit: true,
                  floatingPoint: 0,
                })}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
