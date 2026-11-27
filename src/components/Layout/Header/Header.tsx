import { BowlyIcon } from "./BowlyIcon";
import { HeaderNavigation } from "./HeaderNavigation";
import { CartSheet } from "./Cart/CartSheet";

export const Header = () => {
  return (
    <header className="sticky top-0 z-40 bg-[#F7F5EB]/90 backdrop-blur-lg border-b border-[#E5E0CE] font-jakarta">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <button className="focus:outline-none group" aria-label="BOWLY Home">
          <BowlyIcon />
        </button>

        <HeaderNavigation />

        <div className="flex items-center gap-3">
          <button className="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold bg-[#252525] text-white hover:bg-[#3A3A3A] transition-colors cursor-pointer">
            <span>Start Building</span>
          </button>

          <CartSheet />
        </div>
      </div>
    </header>
  );
};
