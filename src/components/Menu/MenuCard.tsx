"use client";
import { ShoppingBag, Sparkles } from "lucide-react";
import toRupiah from "@develoka/angka-rupiah-js";
import type { MenuInterface } from "@/lib/type";
import { addPresetToCart } from "@/lib/cart";
import { useCartStore, type bowlInterface } from "@/lib/store/useCartStore";
import { ToasterTrigger } from "@/lib/toaster";
import { useNavigate } from "react-router-dom";
import { useBuilderStore } from "@/lib/store/useBuilderStore";

interface MenuCardInterface extends MenuInterface {
  baseLabel?: string;
  proteinLabel?: string;
  toppingLabels?: string[];
}

export const MenuCard = ({
  id,
  name,
  category,
  description,
  price,
  calories,
  protein,
  image,
  badge,
  preset,
  baseLabel,
  proteinLabel,
  toppingLabels,
}: MenuCardInterface) => {
  const navigate = useNavigate();
  const { cart, addItem, updateQty } = useCartStore();
  const { setBowlConfigStore, setBowlNameStore } = useBuilderStore();

  const bowl = {
    id,
    name,
    category,
    description,
    price,
    calories,
    protein,
    image,
    badge,
    preset,
    baseLabel,
    proteinLabel,
    toppingLabels,
  };

  const handleCustomize = (bowl: any) => {
    navigate("/builder?builder=customize");
    setBowlConfigStore(bowl.preset);
    console.log(bowl.preset);
    setBowlNameStore(bowl.name);
  };

  const handleAddPreset = (bowl: bowlInterface) => {
    const isItemExist = cart.find((item) => item.customizeId == bowl.id);
    if (isItemExist) {
      updateQty(isItemExist.cartId ?? "", 1);
      ToasterTrigger.success({
        title: isItemExist.name,
        descriptionText: "Ready when you are!",
      });
    } else {
      const item = addPresetToCart({ ...bowl, customizeId: bowl.id });
      addItem(item);
      ToasterTrigger.success({
        title: item.name,
        descriptionText: "Ready when you are!",
      });
    }
  };

  return (
    <div
      key={id}
      className="bg-white rounded-3xl border border-[#E6E2D3] overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300"
    >
      <div>
        <div className="relative h-60 overflow-hidden bg-[#F7F5EB]">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-[#252525] shadow-xs">
              {category}
            </span>
            {badge && (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F29B50] text-white shadow-xs">
                {badge}
              </span>
            )}
          </div>
          <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-[#252525]/80 text-white backdrop-blur-xs">
            {calories} kcal · {protein} protein
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-extrabold text-[#252525]">{name}</h3>
            <span className="text-lg font-extrabold text-[#8BAF72]">
              {toRupiah(price ?? 0, {
                useUnit: true,
                floatingPoint: 0,
              })}
            </span>
          </div>
          <p className="text-sm text-[#252525]/70 mt-2.5 leading-relaxed">
            {description}
          </p>

          <div className="mt-4 pt-4 border-t border-[#F7F5EB]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#252525]/45 mb-2">
              What's Inside
            </p>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F7F5EB] text-[#252525]">
                {baseLabel}
              </span>
              <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F29B50]/15 text-[#B5590B]">
                {proteinLabel}
              </span>
              {toppingLabels?.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#8BAF72]/15 text-[#3B5928]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2 flex items-center gap-3">
        <button
          onClick={() => handleCustomize(bowl)}
          className="flex-1 py-3 px-4 rounded-2xl border-2 border-[#8BAF72] text-[#3B5928] hover:bg-[#8BAF72] hover:text-white font-bold text-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Customize</span>
        </button>
        <button
          onClick={() => handleAddPreset(bowl)}
          className="flex-1 py-3 px-4 rounded-2xl bg-[#252525] hover:bg-[#3A3A3A] text-white font-bold text-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
};
