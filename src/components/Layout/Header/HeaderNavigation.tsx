import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { link: "/", label: "Home" },
  { link: "/menu", label: "Our Menu" },
  { link: "/builder", label: "Build Your Bowl" },
  { link: "/about", label: "About" },
];

export const HeaderNavigation = () => {
  const { pathname } = useLocation();
  console.log(pathname);
  return (
    <nav className="hidden md:flex items-center gap-2 bg-white/70 p-1.5 rounded-full border border-[#E5E0CE]">
      {navLinks.map((item, index) => {
        const isActive = pathname === item.link;
        return (
          <Link to={`${item.link}`} key={index}>
            <button
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#8BAF72] text-white shadow-xs"
                  : "text-[#252525]/75 hover:text-[#252525] hover:bg-[#F7F5EB]"
              }`}
            >
              {item.label}
            </button>
          </Link>
        );
      })}
    </nav>
  );
};
