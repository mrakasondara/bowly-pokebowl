import { bases, proteins, toppings, sauces } from "@/lib/data";
import { Flame, Sparkles } from "lucide-react";

export const LiveBowlPreview = ({
  config,
  totalCalories,
  totalProtein,
}: any) => {
  const selectedBase = bases.find((b) => b.id === config.base) || bases[0];
  const selectedProtein = proteins.find((p) => p.id === config.protein);
  const selectedToppings = toppings.filter((t) =>
    config.toppings.includes(t.id)
  );
  const selectedSauces = sauces.filter((s) => config.sauces.includes(s.id));
  const hasEgg = config.extras.includes("extra-egg");
  const hasExtraProtein = config.extras.includes("extra-protein");
  const hasExtraAvocado = config.extras.includes("extra-avocado");

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Subtle Ambient Organic Halo */}
      <div className="relative w-full max-w-[360px] aspect-square flex items-center justify-center">
        <div
          className="absolute inset-4 rounded-full transition-colors duration-700 blur-2xl opacity-35"
          style={{
            backgroundColor: selectedProtein
              ? selectedProtein.color
              : "#8BAF72",
          }}
        />

        {/* Overhead Ceramic Bowl SVG */}
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full drop-shadow-[0_22px_35px_rgba(37,37,37,0.14)] transition-transform duration-500"
        >
          <defs>
            {/* Ceramic Rim Gradient */}
            <radialGradient id="ceramicRim" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="75%" stopColor="#F5F2E6" />
              <stop offset="100%" stopColor="#E3DEC9" />
            </radialGradient>

            {/* Inner Bowl Shadow */}
            <radialGradient id="innerShadow" cx="50%" cy="50%" r="50%">
              <stop offset="78%" stopColor="rgba(37,37,37,0)" />
              <stop offset="100%" stopColor="rgba(37,37,37,0.14)" />
            </radialGradient>

            {/* Clip Path for Ingredients inside the Bowl */}
            <clipPath id="bowlInteriorClip">
              <circle cx="200" cy="200" r="158" />
            </clipPath>
          </defs>

          {/* Outer Ceramic Bowl Body */}
          <circle
            cx="200"
            cy="200"
            r="184"
            fill="url(#ceramicRim)"
            stroke="#EAE5D3"
            strokeWidth="2"
          />
          {/* Inner Rim Bevel */}
          <circle
            cx="200"
            cy="200"
            r="164"
            fill="#EFECE0"
            stroke="#DFD9C5"
            strokeWidth="1.5"
          />

          {/* Clipped Bowl Contents */}
          <g clipPath="url(#bowlInteriorClip)">
            {/* 1. BASE LAYER */}
            <g className="transition-all duration-500">
              {selectedBase.layerImage &&
                (selectedBase.id === "lettuce" ? (
                  [0, 90, 180, 270].map((angle) => (
                    <image
                      key={angle}
                      href={selectedBase.layerImage}
                      x="105"
                      y="48"
                      width="190"
                      height="190"
                      transform={`rotate(${angle} 200 200) scale(1.2)`}
                      preserveAspectRatio="xMidYMid meet"
                    />
                  ))
                ) : (
                  <image
                    href={selectedBase.layerImage}
                    x="40"
                    y="40"
                    width="320"
                    height="320"
                    preserveAspectRatio="xMidYMid slice"
                  />
                ))}
            </g>

            {/* 2. TOPPINGS LAYER (Arranged in vibrant poke bowl quadrants around the bowl) */}
            <g className="transition-all duration-500">
              {/* 1. Edamame — Posisi Kiri Atas (Jam 10) */}
              {config.toppings.includes("edamame") && (
                <image
                  href={toppings.find((t) => t.id === "edamame")?.layerImage}
                  x={116 - 42}
                  y={128 - 42}
                  width={84}
                  height={84}
                  transform="rotate(-12 116 128)"
                  preserveAspectRatio="xMidYMid meet"
                  className="animate-[fadeIn_0.35s_ease-out]"
                />
              )}

              {/* 2. Hass Avocado — Posisi Tengah Atas (Jam 12) */}
              {(config.toppings.includes("avocado") || hasExtraAvocado) && (
                <image
                  href={toppings.find((t) => t.id === "avocado")?.layerImage}
                  x={198 - 46}
                  y={104 - 46}
                  width={hasExtraAvocado ? 102 : 92}
                  height={hasExtraAvocado ? 102 : 92}
                  transform="rotate(-6 198 104)"
                  preserveAspectRatio="xMidYMid meet"
                  className="animate-[fadeIn_0.35s_ease-out]"
                />
              )}

              {/* 3. Shredded Carrot — Posisi Kanan Atas (Jam 2) */}
              {config.toppings.includes("carrot") && (
                <image
                  href={toppings.find((t) => t.id === "carrot")?.layerImage}
                  x={278 - 42}
                  y={132 - 42}
                  width={84}
                  height={84}
                  transform="rotate(14 278 132)"
                  preserveAspectRatio="xMidYMid meet"
                  className="animate-[fadeIn_0.35s_ease-out]"
                />
              )}

              {/* 4. Wakame Seaweed — Posisi Kanan Bawah (Jam 4) */}
              {config.toppings.includes("seaweed") && (
                <image
                  href={toppings.find((t) => t.id === "seaweed")?.layerImage}
                  x={286 - 41}
                  y={216 - 41}
                  width={82}
                  height={82}
                  transform="rotate(-8 286 216)"
                  preserveAspectRatio="xMidYMid meet"
                  className="animate-[fadeIn_0.35s_ease-out]"
                />
              )}

              {/* 5. Fresh Mango — Posisi Bawah Kanan (Jam 5) */}
              {config.toppings.includes("mango") && (
                <image
                  href={toppings.find((t) => t.id === "mango")?.layerImage}
                  x={236 - 40}
                  y={282 - 40}
                  width={80}
                  height={80}
                  transform="rotate(10 236 282)"
                  preserveAspectRatio="xMidYMid meet"
                  className="animate-[fadeIn_0.35s_ease-out]"
                />
              )}

              {/* 6. Sweet Corn — Posisi Bawah Kiri (Jam 7) */}
              {config.toppings.includes("sweet-corn") && (
                <image
                  href={toppings.find((t) => t.id === "sweet-corn")?.layerImage}
                  x={154 - 39}
                  y={282 - 39}
                  width={78}
                  height={78}
                  transform="rotate(-10 154 282)"
                  preserveAspectRatio="xMidYMid meet"
                  className="animate-[fadeIn_0.35s_ease-out]"
                />
              )}

              {/* 7. Cucumber Slices — Posisi Kiri Bawah (Jam 8-9) */}
              {config.toppings.includes("cucumber") && (
                <image
                  href={toppings.find((t) => t.id === "cucumber")?.layerImage}
                  x={110 - 41}
                  y={212 - 41}
                  width={82}
                  height={82}
                  transform="rotate(8 110 212)"
                  preserveAspectRatio="xMidYMid meet"
                  className="animate-[fadeIn_0.35s_ease-out]"
                />
              )}
            </g>

            {/* 3. HERO PROTEIN LAYER (Centerpiece Cubes / Slices) */}
            {selectedProtein?.layerImage && (
              <image
                href={selectedProtein.layerImage}
                x={200 - 58}
                y={200 - 58}
                width={hasExtraProtein ? 128 : 116}
                height={hasExtraProtein ? 128 : 116}
                preserveAspectRatio="xMidYMid meet"
                className="transition-all duration-300"
              />
            )}

            {/* 4. EXTRA RAMEN EGG */}
            {hasEgg && (
              <image
                href="/ingredient-images/extras/egg.png"
                x={252 - 34}
                y={238 - 34}
                width={68}
                height={68}
                transform="rotate(14 252 238)"
                preserveAspectRatio="xMidYMid meet"
                className="animate-[fadeIn_0.35s_ease-out]"
              />
            )}

            {/* 5. ARTISANAL SAUCE DRIZZLE */}
            {selectedSauces.map((sauce, sIdx) => (
              <image
                key={sauce.id}
                href={
                  sauce.layerImage ??
                  `/ingredient-images/sauces/${sauce.id}.png`
                }
                x="52"
                y="52"
                width="296"
                height="296"
                transform={`rotate(${sIdx * 72} 200 200)`}
                preserveAspectRatio="xMidYMid meet"
                opacity="0.88"
                className="pointer-events-none transition-opacity duration-500"
              />
            ))}

            {/* Subtle Inner Rim Depth Shadow */}
            <circle
              cx="200"
              cy="200"
              r="158"
              fill="url(#innerShadow)"
              pointerEvents="none"
            />
          </g>
        </svg>

        {/* Floating Macro Pill Top-Left */}
        <div className="absolute -top-2 left-0 sm:left-2 bg-white/95 backdrop-blur-md border border-[#E6E2D3] px-3.5 py-2 rounded-2xl shadow-sm flex items-center gap-2">
          <Flame className="w-4 h-4 text-[#F29B50]" />
          <span className="text-xs font-bold text-[#252525]">
            {totalCalories} kcal
          </span>
        </div>

        {/* Floating Protein Pill Top-Right */}
        <div className="absolute -top-2 right-0 sm:right-2 bg-white/95 backdrop-blur-md border border-[#E6E2D3] px-3.5 py-2 rounded-2xl shadow-sm flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#8BAF72]" />
          <span className="text-xs font-bold text-[#252525]">
            {totalProtein}g Protein
          </span>
        </div>
      </div>

      {/* Interactive Selected Ingredient Tags below Bowl */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 max-w-md">
        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#F7F5EB] text-[#252525] border border-[#E2DEC9]">
          {selectedBase.name}
        </span>
        {selectedProtein && (
          <span
            className="px-2.5 py-1 rounded-full text-xs font-semibold text-white shadow-xs"
            style={{ backgroundColor: selectedProtein.color }}
          >
            {selectedProtein.name}
          </span>
        )}
        {selectedToppings.map((t) => (
          <span
            key={t.id}
            className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#8BAF72]/15 text-[#3B5928]"
          >
            {t.name}
          </span>
        ))}
        {selectedSauces.map((s) => (
          <span
            key={s.id}
            className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#F29B50]/15 text-[#A8530E]"
          >
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
};
