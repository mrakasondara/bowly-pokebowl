import { Check } from "lucide-react";

export const StepNavigationBar = ({ builderStep, setBuilderStep }: any) => {
  return (
    <div className="grid grid-cols-5 gap-2 sm:gap-3 mb-8">
      {[
        { step: 1, title: "Base", subtitle: "Step 1" },
        { step: 2, title: "Protein", subtitle: "Step 2" },
        { step: 3, title: "Toppings", subtitle: "Step 3" },
        { step: 4, title: "Sauce", subtitle: "Step 4" },
        { step: 5, title: "Extras", subtitle: "Step 5" },
      ].map((s) => {
        const isCurrent = builderStep === s.step;
        const isPast = builderStep > s.step;
        return (
          <button
            key={s.step}
            onClick={() => {
              setBuilderStep(s.step);
              console.log(isCurrent);
            }}
            className={`p-3 sm:p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              isCurrent
                ? "bg-[#252525] text-white border-[#252525] shadow-md"
                : isPast
                ? "bg-white text-[#252525] border-[#8BAF72]"
                : "bg-white/70 text-[#252525]/65 border-[#E6E2D3] hover:bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider ${
                  isCurrent ? "text-[#F29B50]" : "text-[#8BAF72]"
                }`}
              >
                {s.subtitle}
              </span>
              {isPast && <Check className="w-3.5 h-3.5 text-[#8BAF72]" />}
            </div>
            <p className="text-xs sm:text-base font-extrabold mt-0.5 truncate">
              {s.title}
            </p>
          </button>
        );
      })}
    </div>
  );
};
