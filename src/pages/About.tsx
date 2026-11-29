import { ShieldCheck, Heart, Award } from "lucide-react";

function About() {
  return (
    <section className="flex-1 py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Editorial Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8BAF72]">
              Our Story & Craft
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#252525] leading-tight">
              Born on the Coast. Built for Modern Life.
            </h1>
            <p className="text-base text-[#252525]/75 leading-relaxed">
              BOWLY started with a simple frustration: healthy fast-casual food
              shouldn't feel sterile, pre-packaged, or one-size-fits-all.
              Inspired by traditional Hawaiian poke craft and Pacific Rim
              coastal markets, we built a kitchen where every ingredient is
              prepped in small batches throughout the day.
            </p>
            <p className="text-base text-[#252525]/75 leading-relaxed">
              Whether you're fueling up after a morning run or grabbing a
              vibrant plant-based lunch between meetings, our interactive bowl
              philosophy puts complete control in your hands—
              <strong>Your Bowl, Your Rules.</strong>
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[36px] overflow-hidden bg-white p-3 border border-[#E6E2D3] shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85"
                alt="Fresh organic poke ingredients"
                className="w-full h-[380px] object-cover rounded-[28px]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: "100% Traceable Seafood",
              desc: "Every loin of Atlantic salmon and yellowfin tuna is certified sustainable and traceable back to the vessel and harvest date.",
            },
            {
              icon: Heart,
              title: "Zero Compostable Waste",
              desc: "Our takeaway bowls, cutlery, and napkins are 100% plant-fiber compostable, and dine-in guests enjoy custom stoneware.",
            },
            {
              icon: Award,
              title: "Full Macro Transparency",
              desc: "Real-time calorie and protein tracking built directly into your bowl customizer so you always know how you are fueling.",
            },
          ].map((val, i) => {
            const Icon = val.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-3xl p-7 border border-[#E6E2D3]"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#8BAF72]/15 text-[#8BAF72] flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-extrabold text-[#252525] mb-2">
                  {val.title}
                </h3>
                <p className="text-sm text-[#252525]/70 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
