import { Utensils } from "lucide-react";

export const CartEmpty = () => {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-20 h-20 rounded-full bg-white border border-[#E6E2D3] flex items-center justify-center mb-4">
        <Utensils className="w-9 h-9 text-[#8BAF72]" />
      </div>
      <h3 className="text-lg font-extrabold text-[#252525]">
        Your bowl bag is empty
      </h3>
      <p className="text-sm text-center text-[#252525]/65 max-w-xs mt-1.5 mb-6">
        Start from scratch in our interactive builder or pick a signature
        creation from the menu.
      </p>
      <button className="px-6 py-3 rounded-full bg-[#8BAF72] hover:bg-[#7A9E61] text-white font-bold text-sm shadow-sm transition-all cursor-pointer">
        Build Your Bowl
      </button>
    </div>
  );
};
