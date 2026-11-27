import { Clock, MapPin } from "lucide-react";
import { BowlyIcon } from "./Header/BowlyIcon";

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-[#E6E2D3] pt-16 pb-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#F7F5EB]">
          {/* Brand Column */}
          <div className="space-y-4">
            <BowlyIcon />
            <p className="text-sm text-[#252525]/70 leading-relaxed">
              Your Bowl, Your Rules. Freshly sliced sashimi-grade poke, crisp
              organic greens, and house-crafted umami sauces.
            </p>
            {/* <div className="flex items-center gap-3 pt-1">
                {[Instagra, Twitter, Facebook].map((SocialIcon, i) => (
                  <a
                    key={i}
                    href="#social"
                    onClick={(e) => {
                      e.preventDefault();
                    //   triggerToast('Follow @bowlypoke', 'Daily fresh catch updates & secret sauces!');
                    }}
                    className="w-9 h-9 rounded-full bg-[#F7F5EB] hover:bg-[#8BAF72] text-[#252525] hover:text-white flex items-center justify-center transition-colors"
                    aria-label="Social Link"
                  >
                    <SocialIcon className="w-4 h-4" />
                  </a>
                ))}
              </div> */}
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#252525] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#252525]/70">
              <li>
                <button className="hover:text-[#8BAF72]">Home</button>
              </li>
              <li>
                <button className="hover:text-[#8BAF72]">Signature Menu</button>
              </li>
              <li>
                <button className="hover:text-[#8BAF72]">
                  Build Your Bowl
                </button>
              </li>
              <li>
                <button className="hover:text-[#8BAF72]">
                  Sourcing & Story
                </button>
              </li>
            </ul>
          </div>

          {/* Locations & Hours */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#252525] mb-4">
              Visit Us
            </h4>
            <ul className="space-y-3 text-sm text-[#252525]/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F29B50] shrink-0 mt-0.5" />
                <span>412 Hayes Street, San Francisco, CA</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F29B50] shrink-0 mt-0.5" />
                <span>1180 Abbot Kinney Blvd, Venice, CA</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#8BAF72] shrink-0 mt-0.5" />
                <span>Daily: 10:30 AM – 9:30 PM</span>
              </li>
            </ul>
          </div>

          {/* Fresh Club Newsletter */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#252525] mb-4">
              Join the Fresh Club
            </h4>
            <p className="text-sm text-[#252525]/70 mb-3">
              Get $3 off your first custom bowl and early access to seasonal
              harvests.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                //   triggerToast('Welcome to the Fresh Club!', 'Check your inbox for your $3 bowl code.');
                e.target.reset();
              }}
              className="flex gap-2"
            >
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#F7F5EB] border border-[#E2DEC9] text-sm focus:outline-none focus:border-[#8BAF72]"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#8BAF72] hover:bg-[#7A9E61] text-white font-bold text-sm transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#252525]/50">
          <p>
            © {new Date().getFullYear()} BOWLY Kitchens Inc. All rights
            reserved.
          </p>
          <p>Crafted with fresh ingredients & clean code.</p>
        </div>
      </div>
    </footer>
  );
};
