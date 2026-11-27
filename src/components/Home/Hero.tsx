import { Fish, ArrowRight, Leaf, Clock, Star, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-10 pb-20 lg:pt-16 lg:pb-28 bg-[#F7F5EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E2DEC9] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#8BAF72] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#252525]/80">
                Your Bowl, Your Rules.
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#252525] leading-[1.08]">
              Fresh Ingredients.{" "}
              <span className="text-[#8BAF72] block sm:inline">Endless</span>{" "}
              Possibilities.
            </h1>

            <p className="text-base sm:text-lg text-[#252525]/75 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Craft your ideal poke bowl from sashimi-grade wild-caught fish,
              crisp farm-harvested greens, and small-batch umami sauces made
              fresh every morning.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link to="/builder">
                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#8BAF72] hover:bg-[#7A9E61] text-white font-bold text-base shadow-md shadow-[#8BAF72]/25 transition-all active:scale-95 cursor-pointer">
                  <span>Build Your Bowl</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>

              <Link to="/menu">
                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-[#FAF9F4] text-[#252525] border border-[#DFD9C5] font-bold text-base transition-all active:scale-95 cursor-pointer">
                  <span>Explore Our Menu</span>
                </button>
              </Link>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-[#252525]/70 font-medium">
              <div className="flex items-center gap-2">
                <Fish className="w-4 h-4 text-[#F29B50]" />
                <span>100% Wild & Sustainable</span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-[#8BAF72]" />
                <span>Organic Local Produce</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#252525]" />
                <span>Ready in 10 Mins</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[500px]">
              <div className="relative rounded-[42px] overflow-hidden bg-white p-3.5 shadow-xl border border-[#E6E2D3] animate-float-slow">
                <img
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1100&q=85"
                  alt="Fresh customized salmon poke bowl with avocado, edamame, and sesame seeds"
                  className="w-full aspect-[4/3.8] object-cover rounded-[32px]"
                />
              </div>

              <div className="absolute -bottom-5 -left-2 sm:-left-6 bg-white/95 backdrop-blur-md p-4 rounded-3xl shadow-lg border border-[#E6E2D3] flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-[#F29B50]/15 flex items-center justify-center text-[#F29B50]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#252525]/50">
                    Custom Crafted
                  </p>
                  <p className="text-sm font-extrabold text-[#252525]">
                    2,400+ Flavor Combos
                  </p>
                </div>
              </div>

              <div className="absolute -top-4 -right-2 sm:-right-4 bg-[#252525] text-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-2">
                <Star className="w-4 h-4 fill-[#F29B50] text-[#F29B50]" />
                <span className="text-sm font-bold">4.9</span>
                <span className="text-xs text-white/70">(1.8k+ bowls)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
