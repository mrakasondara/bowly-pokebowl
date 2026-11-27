import { Fish, Leaf, Utensils } from "lucide-react";

const highlightItem = [
  {
    icon: Fish,
    accent: "#F29B50",
    title: "Sashimi-Grade Wild Catch",
    desc: "Delivered chilled every morning from Monterey Bay and North Atlantic partner boats. Never frozen, never compromised.",
  },
  {
    icon: Leaf,
    accent: "#8BAF72",
    title: "Farm-to-Bowl Greens",
    desc: "Our Hass avocados, crisp cucumbers, and baby greens are harvested within 48 hours of hitting your ceramic bowl.",
  },
  {
    icon: Utensils,
    accent: "#252525",
    title: "House-Crafted Umami Sauces",
    desc: "Zero refined corn syrups or artificial thickeners. We simmer our teriyaki and emulsify our yuzu ponzu in-house daily.",
  },
];

export const Highlight = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F29B50]">
            The BOWLY Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#252525] mt-2">
            Real Food, Thoughtfully Sourced
          </h2>
          <p className="text-sm sm:text-base text-[#252525]/70 mt-3">
            We partner directly with sustainable fisheries and regional organic
            growers so every bite bursts with clean flavor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlightItem.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border border-[#E6E2D3] hover:border-[#8BAF72] transition-colors"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                  style={{
                    backgroundColor: `${item.accent}18`,
                    color: item.accent,
                  }}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-[#252525] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#252525]/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
