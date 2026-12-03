"use client";
import { useCartStore, type cartItemInterface } from "@/lib/store/useCartStore";
import toRupiah from "@develoka/angka-rupiah-js";
import { Minus, Plus, Trash2 } from "lucide-react";

export const CartItem = ({
  cartId,
  name,
  unitPrice,
  quantity,
  details,
  isCustom,
}: cartItemInterface) => {
  const { removeItem, updateQty } = useCartStore();

  return (
    <div
      key={cartId}
      className="bg-white rounded-3xl p-5 border border-[#E6E2D3] shadow-2xs space-y-3"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-extrabold text-base text-[#252525]">{name}</h4>
            {isCustom && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#8BAF72]/15 text-[#3B5928]">
                Custom
              </span>
            )}
          </div>
          <p className="text-xs text-[#252525]/65 mt-1">
            {details?.base} ·{" "}
            <strong className="text-[#252525]">{details?.protein}</strong>
          </p>
        </div>

        <button
          onClick={() => removeItem(cartId ?? "")}
          className="p-1.5 rounded-xl text-[#252525]/40 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
          aria-label="Remove item"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="text-xs text-[#252525]/70 bg-[#FAF9F4] p-3 rounded-2xl space-y-1 border border-[#EFECE0]">
        {Boolean(details?.toppings?.length) && (
          <p>
            <span className="font-semibold text-[#252525]">Toppings:</span>{" "}
            {details?.toppings?.join(", ")}
          </p>
        )}
        {Boolean(details?.sauces?.length) && (
          <p>
            <span className="font-semibold text-[#252525]">Sauce:</span>{" "}
            {details?.sauces?.join(", ")}
          </p>
        )}
        {Boolean(details?.extras?.length) && (
          <p>
            <span className="font-semibold text-[#F29B50]">Extras:</span>{" "}
            {details?.extras?.join(", ")}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2.5 bg-[#F7F5EB] px-2.5 py-1.5 rounded-xl">
          <button
            onClick={() => updateQty(cartId ?? "", -1)}
            className="w-6 h-6 rounded-lg bg-white flex items-center justify-center text-[#252525] hover:bg-[#8BAF72] hover:text-white transition-colors cursor-pointer"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="text-xs font-extrabold min-w-[16px] text-center">
            {quantity}
          </span>
          <button
            onClick={() => updateQty(cartId ?? "", 1)}
            className="w-6 h-6 rounded-lg bg-white flex items-center justify-center text-[#252525] hover:bg-[#8BAF72] hover:text-white transition-colors cursor-pointer"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>

        <span className="font-extrabold text-base text-[#252525]">
          {toRupiah(unitPrice * quantity, { dot: ",", floatingPoint: 0 })}
        </span>
      </div>
    </div>
  );
};
