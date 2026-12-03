import { ArrowRight, ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CartEmpty } from "./CartEmpty";
import { CartItem } from "./CartItem";
import { useCartStore } from "@/lib/store/useCartStore";
import toRupiah from "@develoka/angka-rupiah-js";

export const CartSheet = () => {
  const { cart, getTotalPrice } = useCartStore();

  const subTotal = getTotalPrice();
  const estimatedTax = subTotal * 0.1;
  const totalPrice = subTotal + estimatedTax;

  return (
    <Sheet>
      <SheetTrigger className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-[#E2DEC9] hover:border-[#8BAF72] text-[#252525] font-semibold text-sm shadow-2xs cursor-pointer transition-all">
        <ShoppingBag className="w-4 h-4 text-[#8BAF72]" />
        Open
        <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-xs font-bold transition-colors bg-[#F7F5EB] text-[#252525]/60">
          {cart.length}
        </span>
      </SheetTrigger>
      <SheetContent className="bg-[#F7F5EB]/90">
        <SheetHeader className="p-5 bg-white">
          <SheetTitle className="flex items-center gap-2 text-xl font-bold">
            <ShoppingBag className="w-5 h-5 text-[#8BAF72]" />
            Your Order
            <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-xs font-bold transition-colors bg-[#F7F5EB] ml-2">
              {cart.length} bowls
            </span>
          </SheetTitle>
        </SheetHeader>
        <div
          className={`flex flex-col gap-y-5 p-3 overflow-y-auto no-scrollbar ${
            !cart.length && "items-center justify-center h-full"
          }`}
        >
          {Boolean(cart.length) &&
            cart.map((item, index) => {
              return <CartItem key={index} {...item} />;
            })}

          {!cart.length && <CartEmpty />}
        </div>

        {Boolean(cart.length) && (
          <div className="mt-auto p-6 bg-white border-t border-[#E6E2D3] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#252525]/70">
                <span>Subtotal</span>
                <span className="font-semibold text-[#252525]">
                  {toRupiah(subTotal, { dot: ",", floatingPoint: 0 })}
                </span>
              </div>
              <div className="flex justify-between text-[#252525]/70">
                <span>Estimated Tax</span>
                <span className="font-semibold text-[#252525]">
                  {toRupiah(estimatedTax, {
                    dot: ",",
                    floatingPoint: 0,
                  })}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#252525] pt-2 border-t border-[#F7F5EB]">
                <span>Total</span>
                <span>
                  {toRupiah(totalPrice, {
                    dot: ",",
                    floatingPoint: 0,
                  })}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                // setCartOpen(false);
                // setOrderSuccess(null);
                // setCheckoutModalOpen(true);
              }}
              className="w-full py-4 px-6 rounded-2xl bg-[#F29B50] hover:bg-[#E38A3E] text-white font-extrabold text-base shadow-lg shadow-[#F29B50]/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
