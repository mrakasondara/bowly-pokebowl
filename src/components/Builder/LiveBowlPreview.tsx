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
              <circle cx="200" cy="200" r="160" fill={selectedBase.color} />

              {/* Texture details for Base */}
              {selectedBase.id === "lettuce" ? (
                // Crisp Ruffled Greens Leaves
                <g opacity="0.85">
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => (
                    <g key={angle} transform={`rotate(${angle} 200 200)`}>
                      <path
                        d="M200 65 C235 80, 255 130, 220 175 C195 190, 170 155, 175 110 C178 85, 188 72, 200 65 Z"
                        fill={idx % 2 === 0 ? "#6A9C4C" : "#89B968"}
                        stroke="#57853B"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M200 80 L205 155"
                        stroke="#A7D487"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </g>
                  ))}
                </g>
              ) : (
                // Rice Grains Pattern (White, Brown, or Sushi Rice)
                <g opacity={selectedBase.id === "brown-rice" ? "0.65" : "0.55"}>
                  {Array.from({ length: 68 }).map((_, i) => {
                    const r = 22 + ((i * 37) % 128);
                    const theta = i * 2.39996; // Golden angle distribution
                    const cx = 200 + r * Math.cos(theta);
                    const cy = 200 + r * Math.sin(theta);
                    const rot = (i * 47) % 180;
                    return (
                      <ellipse
                        key={i}
                        cx={cx}
                        cy={cy}
                        rx="6.5"
                        ry="3.2"
                        transform={`rotate(${rot} ${cx} ${cy})`}
                        fill={
                          selectedBase.id === "brown-rice"
                            ? i % 2 === 0
                              ? "#A8845E"
                              : "#DFC5A4"
                            : i % 2 === 0
                            ? "#E6E2D3"
                            : "#FFFFFF"
                        }
                      />
                    );
                  })}
                  {/* Sushi rice subtle black sesame sprinkle */}
                  {selectedBase.id === "sushi-rice" &&
                    Array.from({ length: 24 }).map((_, i) => {
                      const r = 30 + ((i * 29) % 110);
                      const theta = i * 1.9;
                      return (
                        <circle
                          key={`ses-${i}`}
                          cx={200 + r * Math.cos(theta)}
                          cy={200 + r * Math.sin(theta)}
                          r="1.7"
                          fill="#2D2D2D"
                        />
                      );
                    })}
                </g>
              )}
            </g>

            {/* 2. TOPPINGS LAYER (Arranged in vibrant poke bowl quadrants around the bowl) */}
            {/* Edamame (Top-Left Cluster) */}
            {config.toppings.includes("edamame") && (
              <g className="animate-[fadeIn_0.35s_ease-out]">
                {[
                  [118, 118, 25],
                  [138, 102, -15],
                  [102, 142, 60],
                  [132, 134, 10],
                  [152, 118, -40],
                  [114, 158, 35],
                  [146, 144, 75],
                ].map(([x, y, rot], idx) => (
                  <g
                    key={idx}
                    transform={`translate(${x},${y}) rotate(${rot})`}
                  >
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="11"
                      ry="7"
                      fill="#6AA844"
                      stroke="#4F8430"
                      strokeWidth="1.2"
                    />
                    <ellipse
                      cx="-2"
                      cy="-1.5"
                      rx="5"
                      ry="2.5"
                      fill="#A6DB7E"
                      opacity="0.8"
                    />
                  </g>
                ))}
              </g>
            )}

            {/* Cucumber Slices (Left-Bottom Cluster) */}
            {config.toppings.includes("cucumber") && (
              <g className="animate-[fadeIn_0.35s_ease-out]">
                {[
                  [96, 205],
                  [116, 228],
                  [92, 236],
                  [124, 198],
                ].map(([x, y], idx) => (
                  <g key={idx} transform={`translate(${x},${y})`}>
                    <circle cx="0" cy="0" r="21" fill="#4E943F" />
                    <circle cx="0" cy="0" r="17.5" fill="#DCF4CE" />
                    <circle cx="0" cy="0" r="9" fill="#C4E8B0" opacity="0.7" />
                    {[0, 60, 120, 180, 240, 300].map((a) => (
                      <ellipse
                        key={a}
                        cx="0"
                        cy="-6"
                        rx="1.5"
                        ry="3"
                        fill="#FFFFFF"
                        transform={`rotate(${a})`}
                      />
                    ))}
                  </g>
                ))}
              </g>
            )}

            {/* Sweet Corn (Bottom Cluster) */}
            {config.toppings.includes("sweet-corn") && (
              <g className="animate-[fadeIn_0.35s_ease-out]">
                {[
                  [152, 286, 15],
                  [168, 296, -20],
                  [184, 288, 40],
                  [162, 272, 5],
                  [178, 274, -35],
                  [195, 298, 12],
                  [144, 274, 50],
                  [192, 278, -10],
                ].map(([x, y, rot], idx) => (
                  <g
                    key={idx}
                    transform={`translate(${x},${y}) rotate(${rot})`}
                  >
                    <rect
                      x="-6"
                      y="-5"
                      width="12"
                      height="10"
                      rx="4.5"
                      fill="#F6C636"
                      stroke="#DFA81C"
                      strokeWidth="1"
                    />
                    <circle cx="-1.5" cy="-1.5" r="2" fill="#FFF099" />
                  </g>
                ))}
              </g>
            )}

            {/* Shredded Carrot Ribbons (Top-Right Cluster) */}
            {config.toppings.includes("carrot") && (
              <g className="animate-[fadeIn_0.35s_ease-out]">
                {[
                  "M230 95 Q255 110 275 98",
                  "M222 108 Q250 122 282 112",
                  "M238 118 Q265 130 288 124",
                  "M218 120 Q245 138 272 135",
                  "M245 102 Q268 116 292 106",
                  "M226 132 Q252 146 278 142",
                ].map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill="none"
                    stroke={idx % 2 === 0 ? "#F2802E" : "#FF9B4E"}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                ))}
              </g>
            )}

            {/* Wakame Seaweed Salad (Right Cluster) */}
            {config.toppings.includes("seaweed") && (
              <g className="animate-[fadeIn_0.35s_ease-out]">
                {[
                  "M276 165 C295 158, 312 175, 292 188 C275 198, 315 208, 296 222",
                  "M268 178 C288 172, 305 190, 285 202 C270 212, 304 222, 284 234",
                  "M284 156 C305 152, 318 168, 302 182",
                ].map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill="none"
                    stroke={idx % 2 === 0 ? "#2C6E3B" : "#439154"}
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                ))}
                {/* Sesame seeds on seaweed */}
                <circle cx="290" cy="176" r="1.6" fill="#F7F5EB" />
                <circle cx="298" cy="196" r="1.6" fill="#F7F5EB" />
                <circle cx="284" cy="212" r="1.6" fill="#F7F5EB" />
              </g>
            )}

            {/* Fresh Mango Cubes (Bottom-Right Cluster) */}
            {config.toppings.includes("mango") && (
              <g className="animate-[fadeIn_0.35s_ease-out]">
                {[
                  [245, 255, 14],
                  [268, 245, -12],
                  [258, 276, 28],
                  [234, 276, -8],
                  [278, 266, 18],
                ].map(([x, y, rot], idx) => (
                  <g
                    key={idx}
                    transform={`translate(${x},${y}) rotate(${rot})`}
                  >
                    <rect
                      x="-12"
                      y="-12"
                      width="24"
                      height="24"
                      rx="6"
                      fill="#FFB627"
                      stroke="#E5980B"
                      strokeWidth="1.2"
                    />
                    <rect
                      x="-8"
                      y="-8"
                      width="9"
                      height="9"
                      rx="3"
                      fill="#FFD670"
                      opacity="0.7"
                    />
                  </g>
                ))}
              </g>
            )}

            {/* Hass Avocado Fan (Top/Left Accent Fan) */}
            {(config.toppings.includes("avocado") || hasExtraAvocado) && (
              <g className="animate-[fadeIn_0.35s_ease-out]">
                {[-28, -12, 4, 20, ...(hasExtraAvocado ? [36, 50] : [])].map(
                  (angle, idx) => (
                    <g
                      key={idx}
                      transform={`translate(172, 118) rotate(${angle})`}
                    >
                      <path
                        d="M-34 0 C-22 -14, 22 -14, 34 0 C22 11, -22 11, -34 0 Z"
                        fill="#659638"
                      />
                      <path
                        d="M-30 0 C-19 -11, 19 -11, 30 0 C19 8, -19 8, -30 0 Z"
                        fill="#C6E384"
                      />
                    </g>
                  )
                )}
              </g>
            )}

            {/* 3. HERO PROTEIN LAYER (Centerpiece Cubes / Slices) */}
            {selectedProtein && (
              <g className="transition-all duration-500">
                {(hasExtraProtein
                  ? [
                      [176, 176, -10],
                      [208, 172, 14],
                      [168, 208, 22],
                      [204, 206, -16],
                      [234, 192, 8],
                      [188, 234, -6],
                      [226, 224, 18],
                    ]
                  : [
                      [178, 178, -10],
                      [212, 176, 15],
                      [174, 212, 20],
                      [210, 212, -14],
                      [194, 194, 4],
                    ]
                ).map(([x, y, rot], idx) => (
                  <g
                    key={idx}
                    transform={`translate(${x},${y}) rotate(${rot})`}
                  >
                    {selectedProtein.id === "shrimp" ? (
                      // Curled Garlic Tiger Shrimp
                      <g>
                        <path
                          d="M-14 -6 C-14 -18, 14 -18, 16 -2 C18 12, 4 18, -6 12 C-2 6, 4 4, 2 -2 C0 -7, -8 -7, -14 -6 Z"
                          fill="#F58D71"
                          stroke="#D96B4E"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M-4 -13 L-2 -6 M6 -11 L3 -4 M12 -2 L5 -1"
                          stroke="#FFF2ED"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </g>
                    ) : (
                      // Glossy Sashimi / Tofu / Herb Chicken Cubes
                      <g>
                        <rect
                          x="-17"
                          y="-17"
                          width="34"
                          height="34"
                          rx="8"
                          fill={selectedProtein.color}
                          stroke="rgba(0,0,0,0.08)"
                          strokeWidth="1.5"
                        />
                        {/* Salmon marbling lines */}
                        {selectedProtein.id === "salmon" && (
                          <path
                            d="M-12 -8 L12 -2 M-13 3 L13 9 M-10 12 L8 15"
                            stroke={selectedProtein.accent}
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            opacity="0.85"
                          />
                        )}
                        {/* Tuna glossy highlight */}
                        {selectedProtein.id === "tuna" && (
                          <rect
                            x="-11"
                            y="-11"
                            width="12"
                            height="6"
                            rx="3"
                            fill={selectedProtein.accent}
                            opacity="0.55"
                          />
                        )}
                        {/* Chicken herb flecks */}
                        {selectedProtein.id === "chicken" && (
                          <g fill="#4E7A38">
                            <circle cx="-5" cy="-4" r="2" />
                            <circle cx="6" cy="5" r="1.8" />
                            <circle cx="-2" cy="7" r="1.5" />
                          </g>
                        )}
                        {/* Tofu golden crust edge */}
                        {selectedProtein.id === "tofu" && (
                          <rect
                            x="-13"
                            y="-13"
                            width="26"
                            height="26"
                            rx="5"
                            fill="#FFF9E6"
                          />
                        )}
                      </g>
                    )}
                  </g>
                ))}
              </g>
            )}

            {/* 4. EXTRA RAMEN EGG */}
            {hasEgg && (
              <g
                transform="translate(248, 146) rotate(18)"
                className="animate-[fadeIn_0.35s_ease-out]"
              >
                <ellipse
                  cx="0"
                  cy="0"
                  rx="26"
                  ry="20"
                  fill="#FFFFFF"
                  stroke="#C99E67"
                  strokeWidth="2.5"
                />
                <circle cx="2" cy="0" r="11.5" fill="#F59B23" />
                <circle
                  cx="-1.5"
                  cy="-3"
                  r="3.5"
                  fill="#FFD17A"
                  opacity="0.8"
                />
              </g>
            )}

            {/* 5. ARTISANAL SAUCE DRIZZLE */}
            {selectedSauces.map((sauce, sIdx) => (
              <g
                key={sauce.id}
                transform={`rotate(${sIdx * 38} 200 200)`}
                className="transition-opacity duration-500"
              >
                <path
                  d="M125 175 C165 150, 235 162, 265 182 C225 195, 145 190, 128 212 C168 228, 245 215, 268 232"
                  fill="none"
                  stroke={sauce.color}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  opacity="0.88"
                />
              </g>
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
