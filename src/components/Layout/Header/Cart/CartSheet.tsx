import { ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CartEmpty } from "./CartEmpty";

export const CartSheet = () => {
  const bowls = [];
  return (
    <Sheet>
      <SheetTrigger className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-[#E2DEC9] hover:border-[#8BAF72] text-[#252525] font-semibold text-sm shadow-2xs cursor-pointer transition-all">
        <ShoppingBag className="w-4 h-4 text-[#8BAF72]" />
        Open
        <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-xs font-bold transition-colors bg-[#F7F5EB] text-[#252525]/60">
          {bowls.length}
        </span>
      </SheetTrigger>
      <SheetContent className="bg-[#F7F5EB]/90">
        <SheetHeader className="p-5 bg-white">
          <SheetTitle className="flex items-center gap-2 text-xl font-bold">
            <ShoppingBag className="w-5 h-5 text-[#8BAF72]" />
            Your Order
            <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-xs font-bold transition-colors bg-[#F7F5EB] ml-2">
              {bowls.length} bowls
            </span>
          </SheetTitle>
        </SheetHeader>
        <div
          className={`flex flex-col ${
            !bowls.length && "items-center justify-center h-full"
          }`}
        >
          {!bowls.length && <CartEmpty />}
        </div>
      </SheetContent>
    </Sheet>
  );
};
