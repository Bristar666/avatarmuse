"use client";

import type { AvatarStyle } from "@/lib/mock-data";

type StyleSelectorProps = {
  styles: AvatarStyle[];
  selectedStyleName: string;
  onSelectStyle: (styleName: string) => void;
};

const styleLabels: Record<string, string> = {
  "Anime Persona": "Cinematic",
  "3D Cartoon Muse": "Collectible",
  "Cyber Skin": "Nocturnal",
  "Eastern Fantasy": "Mythic",
  "Game Hero": "Heroic",
  "Soft Cartoon IP": "Soft IP",
};

const styleImages: Record<string, string> = {
  "Anime Persona": "/create-assets/style-anime-persona.png",
  "3D Cartoon Muse": "/create-assets/style-3d-cartoon-muse.png",
  "Cyber Skin": "/create-assets/style-cyber-skin.png",
  "Eastern Fantasy": "/create-assets/style-eastern-fantasy.png",
  "Game Hero": "/create-assets/style-game-hero.png",
  "Soft Cartoon IP": "/create-assets/style-soft-cartoon-ip.png",
};

const styleImagePositions: Record<string, string> = {
  "Anime Persona": "center 30%",
  "3D Cartoon Muse": "center 32%",
  "Cyber Skin": "center 34%",
  "Eastern Fantasy": "center 31%",
  "Game Hero": "center 30%",
  "Soft Cartoon IP": "center 32%",
};

export function StyleSelector({
  styles,
  selectedStyleName,
  onSelectStyle,
}: StyleSelectorProps) {
  return (
    <section className="glass-panel p-3.5 sm:p-4">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-violet-100/70">
          Visual universe
        </p>
        <h2 className="mt-2 text-xl font-semibold leading-tight text-white">
          Choose one identity style
        </h2>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {styles.map((style) => {
          const isSelected = selectedStyleName === style.name;

          return (
            <button
              key={style.name}
              type="button"
              onClick={() => onSelectStyle(style.name)}
              aria-pressed={isSelected}
              className={`glass-card group relative min-h-44 overflow-hidden p-1.5 text-left ${
                isSelected
                  ? "border-teal-100/55 bg-teal-100/[0.075] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-12px_24px_rgba(45,212,191,0.045),0_18px_48px_rgba(0,0,0,0.32),0_0_30px_rgba(45,212,191,0.14),0_0_0_1px_rgba(196,181,253,0.14)]"
                  : "bg-white/[0.045]"
              }`}
            >
              <div className="relative flex h-full min-h-40 flex-col justify-between overflow-hidden rounded-md bg-black">
                <img
                  src={styleImages[style.name]}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]"
                  style={{ objectPosition: styleImagePositions[style.name] }}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,0.08)_42%,rgba(0,0,0,0.86))]" />
                <div className="relative z-10 flex items-start justify-between gap-3 p-3">
                  <p className="glass-key bg-black/25 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.04em] text-zinc-100">
                    {styleLabels[style.name] ?? style.shortName}
                  </p>
                  <span
                    className={`glass-key shrink-0 px-2 py-1 text-xs ${
                      isSelected
                        ? "bg-teal-50/16 text-teal-50"
                        : "bg-black/25 text-zinc-200"
                    }`}
                  >
                    {isSelected ? "Selected" : "Choose"}
                  </span>
                </div>
                <div className="relative z-10 p-3.5">
                  <h3 className="font-serif text-xl font-semibold leading-tight text-white">
                    {style.name}
                  </h3>
                  <p className="mt-2 line-clamp-1 text-xs leading-5 text-zinc-200">
                    {style.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
