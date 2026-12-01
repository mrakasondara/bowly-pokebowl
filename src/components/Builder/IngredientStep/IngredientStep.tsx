import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { BaseStep } from "./BaseStep";
import { ProteinStep } from "./ProteinStep";
import { ToppingStep } from "./ToppingStep";
import { SauceStep } from "./SauceStep";
import { ExtraStep } from "./ExtraStept";

export const IngredientStep = ({
  bowlConfig,
  setBowlConfig,
  setBuilderStep,
  builderStep,
  bowlName,
  setBowlName,
}: any) => {
  const stepProps = { bowlConfig, setBowlConfig };
  const extraProps = { ...stepProps, bowlName, setBowlName };
  return (
    <div className="lg:col-span-7 space-y-6">
      {builderStep === 1 && <BaseStep {...stepProps} />}
      {builderStep === 2 && <ProteinStep {...stepProps} />}
      {builderStep === 3 && <ToppingStep {...stepProps} />}
      {builderStep === 4 && <SauceStep {...stepProps} />}
      {builderStep === 5 && <ExtraStep {...extraProps} />}

      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => setBuilderStep((prev: any) => Math.max(1, prev - 1))}
          disabled={builderStep === 1}
          className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm transition-all ${
            builderStep === 1
              ? "opacity-40 cursor-not-allowed bg-white text-[#252525]"
              : "bg-white border border-[#DFD9C5] hover:border-[#252525] text-[#252525]"
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Step</span>
        </button>

        {builderStep < 5 ? (
          <button
            onClick={() => setBuilderStep((prev: any) => Math.min(5, prev + 1))}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#252525] hover:bg-[#3A3A3A] text-white font-bold text-sm shadow-sm transition-all"
          >
            <span>Next Step</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            //   onClick={handleAddCustomBowlToCart}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8BAF72] hover:bg-[#7A9E61] text-white font-bold text-sm shadow-md transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Finish & Add to Cart</span>
          </button>
        )}
      </div>
    </div>
  );
};
