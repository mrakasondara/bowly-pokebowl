import { bases, extras, proteins, sauces, toppings } from "./data";
import type { bowlInterface } from "./store/useCartStore";

export const addCustomBowlToCart = ({
  builderMetrics,
  bowlName,
  builderQty,
  setBuilderQty,
}: any) => {
  const { baseObj, proteinObj, toppingObjs, sauceObjs, extraObjs, unitPrice } =
    builderMetrics;

  const newItem = {
    cartId: `custom-${Date.now()}`,
    name: bowlName.trim() || "Custom Poke Bowl",
    unitPrice,
    quantity: builderQty,
    details: {
      base: baseObj.name,
      protein: proteinObj.name,
      toppings: toppingObjs.map((t: any) => t.name),
      sauces: sauceObjs.map((s: any) => s.name),
      extras: extraObjs.map((e: any) => e.name),
    },
    isCustom: true,
  };

  setBuilderQty(1);

  return newItem;
};

export const addPresetToCart = (bowl: bowlInterface) => {
  const baseObj = bases.find((b) => b.id === bowl?.preset?.base);
  const proteinObj = proteins.find((p) => p.id === bowl?.preset?.protein);
  const toppingsObjs = toppings.filter((t) =>
    bowl?.preset?.toppings?.includes(t.id)
  );
  const saucesObjs = sauces.filter((s) => bowl?.preset?.sauces?.includes(s.id));
  const extrasObjs = extras.filter((e) => bowl?.preset?.extras?.includes(e.id));

  const item = {
    cartId: `${bowl?.id}-${Date.now()}`,
    customizeId: bowl.id,
    name: bowl?.name,
    unitPrice: bowl?.price,
    quantity: 1,
    details: {
      base: baseObj?.name || "Sushi Rice",
      protein: proteinObj?.name || "Salmon",
      toppings: toppingsObjs.map((t) => t.name),
      sauces: saucesObjs.map((s) => s.name),
      extras: extrasObjs.map((e) => e.name),
    },
    image: bowl?.image,
  };

  return item;
};
