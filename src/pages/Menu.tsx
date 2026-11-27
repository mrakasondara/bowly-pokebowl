import { useState } from "react";
import type { MenuInterface } from "../../lib/type";
import { bases, proteins, toppings, menuBowls } from "../../lib/data";
import { MenuCard } from "@/components/Menu/MenuCard";

function Menu() {
  const [menuCategory, setMenuCategory] = useState("All");

  const filteredMenuBowls =
    menuCategory === "All"
      ? menuBowls
      : menuBowls.filter((menu) => menu.category == menuCategory);

  return (
    <section className="flex-1 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8BAF72]">
            Curated Creations
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#252525] mt-2">
            Our Poke Menu
          </h1>
          <p className="text-base text-[#252525]/70 mt-3">
            Order a chef-crafted favorite as-is, or hit{" "}
            <span className="font-semibold text-[#252525]">Customize</span> on
            any bowl to swap bases, proteins, and toppings in our live builder.
          </p>
        </div>

        <div className="mt-8 flex items-center gap-2.5 overflow-x-auto pb-2">
          {[
            "All",
            "Signature Bowls",
            "Protein Bowls",
            "Vegetarian Bowls",
            "Seasonal Specials",
          ].map((cat) => {
            const active = menuCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setMenuCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? "bg-[#252525] text-white shadow-xs"
                    : "bg-white text-[#252525]/75 border border-[#E2DEC9] hover:border-[#8BAF72]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMenuBowls.map((bowl: MenuInterface) => {
            const baseLabel = bases.find(
              (b) => b.id === bowl?.preset?.base
            )?.name;
            const proteinLabel = proteins.find(
              (p) => p.id === bowl?.preset?.protein
            )?.name;
            const toppingLabels = toppings
              .filter((t) => bowl?.preset?.toppings?.includes(t.id))
              .map((t) => t.name);

            const labels = { baseLabel, proteinLabel, toppingLabels };
            return <MenuCard key={bowl.id} {...bowl} {...labels} />;
          })}
        </div>
      </div>
    </section>
  );
}

export default Menu;
