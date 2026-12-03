import { ToasterTrigger } from "@/lib/toaster";
import { RotateCcw } from "lucide-react";

export const BuilderHeader = ({
  setBowlConfig,
  setBowlName,
  setBuilderStep,
}: any) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
      <div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#8BAF72]/20 text-[#3B5928] text-xs font-bold uppercase tracking-wider">
            Interactive Builder
          </span>
          <span className="text-xs font-semibold text-[#252525]/55">
            Your Bowl, Your Rules.
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#252525] mt-1.5">
          Build Your Custom Poke Bowl
        </h1>
      </div>

      {/* Reset Button */}
      <button
        onClick={() => {
          setBowlConfig({
            base: "white-rice",
            protein: "salmon",
            toppings: [],
            sauces: ["sesame"],
            extras: [],
          });
          setBowlName("My Custom Poke Bowl");
          setBuilderStep(1);
          ToasterTrigger.success({
            title: "Bowl Reset",
            descriptionText: "Starting fresh with a clean bowl.",
          });
        }}
        className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E2DEC9] hover:border-[#252525] text-xs font-bold text-[#252525]/75 transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Start Fresh</span>
      </button>
    </div>
  );
};
