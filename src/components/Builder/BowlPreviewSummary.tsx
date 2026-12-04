"use client";
import { useMemo } from "react";
import { LiveBowlPreview } from "./LiveBowlPreview";
import { bases, extras, proteins, sauces, toppings } from "@/lib/data";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { addCustomBowlToCart } from "@/lib/cart";
import { useCartStore } from "@/lib/store/useCartStore";
import toRupiah from "@develoka/angka-rupiah-js";
import { ToasterTrigger } from "@/lib/toaster";

export const BowlPreviewSummary = ({
  bowlName,
  bowlConfig,
  builderQty,
  setBuilderQty,
}: any) => {
  const { addItem } = useCartStore();

  const builderMetrics = useMemo(() => {
    const baseObj = bases.find((b) => b.id === bowlConfig.base) || bases[0];
    const proteinObj =
      proteins.find((p) => p.id === bowlConfig.protein) || proteins[0];
    const toppingObjs = toppings.filter((t) =>
      bowlConfig.toppings.includes(t.id)
    );
    const sauceObjs = sauces.filter((s) => bowlConfig.sauces.includes(s.id));
    const extraObjs = extras.filter((e) => bowlConfig.extras.includes(e.id));

    const toppingsTotal = toppingObjs.reduce((acc, t) => acc + t.price, 0);
    const extrasTotal = extraObjs.reduce((acc, e) => acc + e.price, 0);
    const unitPrice =
      baseObj.price + proteinObj.price + toppingsTotal + extrasTotal;

    const totalCalories =
      baseObj.calories +
      proteinObj.calories +
      toppingObjs.reduce((acc, t) => acc + t.calories, 0) +
      sauceObjs.reduce((acc, s) => acc + s.calories, 0) +
      extraObjs.reduce((acc, e) => acc + e.calories, 0);

    const totalProtein =
      proteinObj.protein +
      (bowlConfig.extras.includes("extra-protein")
        ? Math.round(proteinObj.protein * 0.75)
        : 0) +
      (bowlConfig.extras.includes("extra-egg") ? 6 : 0) +
      (bowlConfig.toppings.includes("edamame") ? 5 : 0);

    return {
      baseObj,
      proteinObj,
      toppingObjs,
      sauceObjs,
      extraObjs,
      unitPrice,
      totalPrice: unitPrice * builderQty,
      totalCalories,
      totalProtein,
    };
  }, [bowlConfig, builderQty]);

  const handleAddToCart = () => {
    const item = addCustomBowlToCart({
      builderMetrics,
      bowlName,
      builderQty,
      setBuilderQty,
    });
    addItem(item);
    ToasterTrigger.success({
      title: item.name,
      descriptionText: "Ready when you are!",
    });
  };

  return (
    <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
      <div className="bg-white rounded-[32px] p-6 sm:p-7 border border-[#E6E2D3] shadow-lg">
        <div className="text-center mb-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#8BAF72]">
            Live Bowl Preview
          </span>
          <h3 className="text-lg font-extrabold text-[#252525] truncate">
            {bowlName || "My Custom Poke Bowl"}
          </h3>
        </div>

        <LiveBowlPreview
          config={bowlConfig}
          totalCalories={builderMetrics.totalCalories}
          totalProtein={builderMetrics.totalProtein}
        />

        {/* Real-Time Ingredient Breakdown & Pricing */}
        <div className="mt-6 pt-5 border-t border-[#EAE5D3] space-y-2.5 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-[#252525]/65">
              Base:
              <strong className="text-[#252525]">
                {builderMetrics.baseObj.name}
              </strong>
            </span>
            <span className="font-semibold text-[#252525]">
              {builderMetrics.baseObj.price > 0
                ? `${toRupiah(builderMetrics.baseObj.price, {
                    useUnit: true,
                    floatingPoint: 0,
                  })}`
                : "Included"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[#252525]/65">
              Protein:{" "}
              <strong className="text-[#252525]">
                {builderMetrics.proteinObj.name}
              </strong>
            </span>
            <span className="font-semibold text-[#252525]">
              {toRupiah(builderMetrics.proteinObj.price, {
                useUnit: true,
                floatingPoint: 0,
              })}
            </span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <span className="text-[#252525]/65">
              Toppings:{" "}
              <strong className="text-[#252525]">
                {builderMetrics.toppingObjs.length > 0
                  ? builderMetrics.toppingObjs.map((t) => t.name).join(", ")
                  : "None selected"}
              </strong>
            </span>
            <span className="font-semibold text-[#252525] shrink-0">
              {builderMetrics.toppingObjs.reduce((s, t) => s + t.price, 0) > 0
                ? `${toRupiah(
                    builderMetrics.toppingObjs.reduce((s, t) => s + t.price, 0),
                    {
                      useUnit: true,
                      floatingPoint: 0,
                    }
                  )}`
                : "Free"}
            </span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <span className="text-[#252525]/65">
              Sauce:{" "}
              <strong className="text-[#252525]">
                {builderMetrics.sauceObjs.length > 0
                  ? builderMetrics.sauceObjs.map((s) => s.name).join(", ")
                  : "No sauce"}
              </strong>
            </span>
            <span className="font-semibold text-[#8BAF72] shrink-0">
              Included
            </span>
          </div>

          {builderMetrics.extraObjs.length > 0 && (
            <div className="flex items-start justify-between gap-4">
              <span className="text-[#252525]/65">
                Extras:{" "}
                <strong className="text-[#252525]">
                  {builderMetrics.extraObjs.map((e) => e.name).join(", ")}
                </strong>
              </span>
              <span className="font-semibold text-[#252525] shrink-0">
                +
                {toRupiah(
                  builderMetrics.extraObjs.reduce((s, e) => s + e.price, 0),
                  {
                    useUnit: true,
                    floatingPoint: 0,
                  }
                )}
              </span>
            </div>
          )}
        </div>

        {/* Total Price, Quantity Controls & Add to Cart */}
        <div className="mt-6 pt-5 border-t border-[#EAE5D3]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#252525]/50 block">
                Bowl Total
              </span>
              <span className="text-3xl font-extrabold text-[#252525]">
                {toRupiah(builderMetrics.totalPrice, {
                  useUnit: true,
                  floatingPoint: 0,
                })}
              </span>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-3 bg-[#F7F5EB] px-3 py-2 rounded-2xl border border-[#E2DEC9]">
              <button
                onClick={() => setBuilderQty((q: number) => Math.max(1, q - 1))}
                className="w-7 h-7 rounded-xl bg-white flex items-center justify-center text-[#252525] hover:bg-[#8BAF72] hover:text-white transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-extrabold text-base min-w-[20px] text-center">
                {builderQty}
              </span>
              <button
                onClick={() => setBuilderQty((q: number) => q + 1)}
                className="w-7 h-7 rounded-xl bg-white flex items-center justify-center text-[#252525] hover:bg-[#8BAF72] hover:text-white transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full py-4 px-6 rounded-2xl bg-[#8BAF72] hover:bg-[#7A9E61] text-white font-extrabold text-base shadow-lg shadow-[#8BAF72]/25 transition-all active:scale-[0.99] flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>
              Add Bowl to Cart ·{" "}
              {toRupiah(builderMetrics.totalPrice, {
                useUnit: true,
                floatingPoint: 0,
              })}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
