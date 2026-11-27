import { ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";

const testimonialItems = [
  {
    name: "Maya Lin",
    role: "Product Designer",
    quote:
      "BOWLY ruined regular takeout for me. Seeing my bowl build layer by layer and knowing the salmon was cut that morning makes lunch the highlight of my day.",
    rating: 5,
    bowl: "Pacific Sunset Salmon",
  },
  {
    name: "Marcus Vance",
    role: " Marathon Runner",
    quote:
      "The macro transparency and fresh ingredients are unmatched. Brown rice, herb chicken, extra egg, and sesame sauce is my post-long-run ritual.",
    rating: 5,
    bowl: "Shogun Double Protein",
  },
  {
    name: "Elena Rostova",
    role: "Graduate Student",
    quote:
      "Cleanest, brightest flavors in the city. The crispy organic tofu with citrus ponzu and mango tastes like sunshine in a ceramic bowl.",
    rating: 5,
    bowl: "Zen Garden Tofu",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-20 bg-[#8BAF72]/12 border-t border-[#E6E2D3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8BAF72]">
            Community Love
          </span>
          <h2 className="text-3xl font-extrabold text-[#252525] mt-1">
            Loved by Bowl Enthusiasts
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-7 border border-[#E6E2D3] flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#F29B50] text-[#F29B50]"
                    />
                  ))}
                </div>
                <p className="text-sm text-[#252525]/80 leading-relaxed italic">
                  "{item.quote}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F7F5EB] flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#252525]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#252525]/55">{item.role}</p>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#F7F5EB] text-[#8BAF72]">
                  {item.bowl}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-[36px] bg-[#252525] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              Ready to design your signature bowl?
            </h3>
            <p className="text-sm sm:text-base text-white/75 mt-2">
              Pick your base, layer your favorite sashimi or plant proteins, and
              watch your bowl come to life in real time.
            </p>
          </div>
          <Link to="/builder">
            <button className="px-8 py-4 rounded-full bg-[#F29B50] hover:bg-[#E38A3E] text-white font-bold text-base shadow-lg transition-all active:scale-95 shrink-0 flex items-center gap-2 cursor-pointer">
              <span>Build Your Bowl Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};
