import { addPresetToCart } from "@/lib/cart";
import { menuBowls } from "../../lib/data";
import { ChevronRight, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toRupiah from "@develoka/angka-rupiah-js";
import { useCartStore, type bowlInterface } from "@/lib/store/useCartStore";
import { ToasterTrigger } from "@/lib/toaster";
import { useBuilderStore } from "@/lib/store/useBuilderStore";

export const PopularBowl = () => {
  const { cart, addItem, updateQty } = useCartStore();
  const { setBowlConfigStore, setBowlNameStore } = useBuilderStore();
  const navigate = useNavigate();

  const handleCustomize = (bowl: any) => {
    navigate("/builder?builder=customize");
    setBowlConfigStore(bowl.preset);
    setBowlNameStore(bowl.name);
  };

  const handleAddToCart = (bowl: bowlInterface) => {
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
    <section className="py-20 bg-white/60 border-y border-[#E6E2D3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#8BAF72]">
              Crowd Favorites
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#252525] mt-1">
              Popular Bowl Combinations
            </h2>
          </div>
          <Link to="/menu">
            <button className="inline-flex items-center gap-1.5 text-sm font-bold text-[#252525] hover:text-[#8BAF72] transition-colors cursor-pointer">
              <span>View Full Menu</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuBowls.slice(0, 4).map((bowl) => (
            <div
              key={bowl.id}
              className="group bg-white rounded-3xl border border-[#E6E2D3] overflow-hidden flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-[#F7F5EB]">
                  <img
                    src={bowl.image}
                    alt={bowl.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {bowl.badge && (
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-[#252525] shadow-xs">
                      {bowl.badge}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-lg text-[#252525] leading-snug">
                      {bowl.name}
                    </h3>
                    <span className="font-extrabold text-base text-[#8BAF72] shrink-0">
                      {toRupiah(bowl.price, {
                        useUnit: true,
                        floatingPoint: 0,
                      })}
                    </span>
                  </div>
                  <p className="text-xs text-[#252525]/65 mt-2 line-clamp-2 leading-relaxed">
                    {bowl.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center gap-2">
                <button
                  onClick={() => handleCustomize(bowl)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#F7F5EB] hover:bg-[#8BAF72] text-[#252525] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Customize
                </button>
                <button
                  onClick={() => handleAddToCart(bowl)}
                  className="py-2.5 px-3.5 rounded-xl bg-[#252525] hover:bg-[#F29B50] text-white text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                  title="Quick Add to Cart"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
