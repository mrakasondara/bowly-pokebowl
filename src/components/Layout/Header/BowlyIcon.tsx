export const BowlyIcon = () => {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative w-10 h-10 rounded-2xl bg-[#8BAF72] flex items-center justify-center shadow-sm overflow-hidden">
        <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
          <path
            d="M7 20C7 27.1797 12.8203 33 20 33C27.1797 33 33 27.1797 33 20H7Z"
            fill="#F7F5EB"
          />
          <path
            d="M14 17C14 12.5 18 9 23 9C23 13.5 19.5 17 14 17Z"
            fill="#F29B50"
          />
          <circle cx="25.5" cy="14.5" r="2.5" fill="#F7F5EB" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-extrabold text-xl tracking-tight text-[#252525] leading-none">
          BOWLY
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[#8BAF72] mt-0.5">
          Fresh Poke
        </span>
      </div>
    </div>
  );
};
