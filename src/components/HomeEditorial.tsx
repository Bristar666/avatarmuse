import Link from "next/link";

const categories = [
  { label: "Our Faves", icon: "heart" },
  { label: "Popular", icon: "trophy" },
  { label: "Updating", icon: "bolt" },
  { label: "Your Input", icon: "spark" },
  { label: "Video", icon: "camera" },
  { label: "Audio", icon: "music" },
];

const stories = [
  {
    label: "#217",
    title: "Similes",
    date: "May 2026",
    description: "A playful museum of comparisons that spark imagination.",
    image: "/home-assets/similes-cloud.png",
    position: "center 54%",
    fallback:
      "radial-gradient(circle at 75% 31%, rgba(232,213,255,0.72), transparent 8rem), radial-gradient(circle at 58% 55%, rgba(168,85,247,0.46), transparent 13rem), linear-gradient(135deg, #090516, #20113c 48%, #07050e)",
  },
  {
    label: "#216",
    title: "A Journey Through Identity",
    date: "Mar 2026",
    description: "Stories, faces, and worlds shaped from a single portrait.",
    image: "/home-assets/identity-portal.png",
    position: "center 50%",
    fallback:
      "radial-gradient(circle at 70% 36%, rgba(255,236,179,0.68), transparent 9rem), radial-gradient(circle at 62% 62%, rgba(244,114,182,0.34), transparent 14rem), linear-gradient(135deg, #120d18, #2a1a32 52%, #07070a)",
  },
  {
    label: "#215",
    title: "Happy Map",
    date: "Feb 2026",
    description: "An atlas of moods, styles, and avatar universes.",
    image: "/home-assets/happy-map.png",
    position: "center 50%",
    fallback:
      "radial-gradient(circle at 62% 40%, rgba(45,212,191,0.48), transparent 15rem), radial-gradient(circle at 49% 64%, rgba(250,204,21,0.35), transparent 12rem), linear-gradient(135deg, #06131d, #12324c 58%, #081018)",
  },
];

const galleryPreviews = [
  {
    title: "Moonlit Operator",
    style: "Cyber Skin",
    description: "Chrome visor, midnight signature green rim light.",
    image: "/home-assets/moonlit-operator.png",
    position: "center 34%",
    fallback:
      "radial-gradient(circle at 44% 22%, rgba(103,232,249,0.32), transparent 7rem), radial-gradient(circle at 70% 44%, rgba(34,197,94,0.22), transparent 8rem), linear-gradient(160deg, #04090b, #102326 48%, #050505)",
  },
  {
    title: "Velvet Familiar",
    style: "Soft Cartoon IP",
    description: "Mascot charm, rounded silhouette, collectible studio glow.",
    image: "/home-assets/velvet-familiar.png",
    position: "center 32%",
    fallback:
      "radial-gradient(circle at 49% 30%, rgba(254,215,170,0.55), transparent 8rem), radial-gradient(circle at 62% 76%, rgba(251,207,232,0.36), transparent 9rem), linear-gradient(160deg, #28170e, #704429 52%, #130d09)",
  },
  {
    title: "Skyward Wanderer",
    style: "Eastern Fantasy",
    description: "Silk robes, celestial tones, floating islands beyond.",
    image: "/home-assets/skyward-wanderer.png",
    position: "center 31%",
    fallback:
      "radial-gradient(circle at 58% 21%, rgba(191,219,254,0.58), transparent 8rem), radial-gradient(circle at 54% 68%, rgba(251,191,36,0.28), transparent 8rem), linear-gradient(160deg, #08111d, #304760 52%, #11130d)",
  },
  {
    title: "Archblade Sentinel",
    style: "Game Hero",
    description: "Armor details, heroic stance, epic cinematic presence.",
    image: "/home-assets/archblade-sentinel.png",
    position: "center 30%",
    fallback:
      "radial-gradient(circle at 54% 33%, rgba(251,146,60,0.45), transparent 8rem), radial-gradient(circle at 40% 72%, rgba(148,163,184,0.26), transparent 9rem), linear-gradient(160deg, #0c1018, #2f3844 52%, #090907)",
  },
  {
    title: "Neon Scholar",
    style: "Anime Persona",
    description: "Streetwear vibe, neon study room, cool focus.",
    image: "/home-assets/neon-scholar.png",
    position: "center 30%",
    fallback:
      "radial-gradient(circle at 76% 28%, rgba(217,70,239,0.56), transparent 7rem), radial-gradient(circle at 35% 65%, rgba(59,130,246,0.44), transparent 9rem), linear-gradient(160deg, #0d0620, #211047 52%, #090710)",
  },
];

const features = [
  {
    title: "Identity Preserving",
    text: "Advanced face understanding keeps you recognizable.",
    mark: "ID",
  },
  {
    title: "Multi-Style Generation",
    text: "From cyberpunk to fantasy, one click away.",
    mark: "MS",
  },
  {
    title: "Cinematic Quality",
    text: "Studio-grade lighting, depth, and detail.",
    mark: "CQ",
  },
  {
    title: "Fast & Simple",
    text: "Optimized pipeline for faster creations.",
    mark: "FS",
  },
  {
    title: "Your Universe",
    text: "Infinite stories. Always yours.",
    mark: "YU",
  },
];

export function HomeEditorial() {
  return (
    <main className="mx-auto w-full max-w-[90rem] px-4 pb-9 pt-7 sm:px-6 lg:px-8 lg:pt-8">
      <section className="grid gap-5 lg:grid-cols-[28rem_minmax(0,1fr)] xl:grid-cols-[29rem_minmax(0,1fr)]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-violet-100/70">
            Premium AI avatar gallery
          </p>
          <h1 className="mt-4 max-w-md text-4xl font-semibold leading-[1.03] text-white sm:text-5xl xl:text-[3.45rem]">
            A digital art studio that brings you{" "}
            <span className="text-violet-300">to life.</span>
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-300 sm:text-base sm:leading-7">
            Create stunning avatar series with AI. Your face. Infinite
            universes.
          </p>

          <label className="glass-input mt-5 flex h-12 max-w-md items-center gap-3 px-4 text-sm text-zinc-400">
            <span className="relative size-4 rounded-full border border-zinc-300/80 after:absolute after:-bottom-1 after:-right-1 after:h-2 after:w-px after:rotate-[-45deg] after:bg-zinc-300/80" />
            <input
              type="search"
              placeholder="Find a style, theme or story..."
              className="w-full bg-transparent text-zinc-200 outline-none placeholder:text-zinc-500"
              aria-label="Find a style, theme or story"
            />
          </label>

          <div className="mt-5">
            <StoryCard story={stories[0]} size="large" />
          </div>
        </div>

        <div className="space-y-4 lg:pt-9 xl:pt-10">
          <nav
            className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-lg border border-white/[0.045] bg-white/[0.018] px-2 py-2.5 sm:grid-cols-3 xl:grid-cols-6"
            aria-label="Featured categories"
          >
            {categories.map((category) => (
              <button
                key={category.label}
                type="button"
                className="group flex items-center gap-2.5 rounded-lg px-1 py-1.5 text-left"
              >
                <span className="glass-key flex size-10 shrink-0 items-center justify-center bg-white/[0.055] text-white shadow-[0_0_22px_rgba(196,181,253,0.15)]">
                  <CategoryIcon icon={category.icon} />
                </span>
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.04em] text-zinc-100 transition group-hover:text-violet-100">
                  {category.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="grid gap-4 lg:grid-cols-2">
            <StoryCard story={stories[1]} size="wide" />
            <StoryCard story={stories[2]} size="wide" />
          </div>
        </div>
      </section>

      <section className="mt-4 grid gap-5 lg:grid-cols-[20rem_minmax(0,1fr)] xl:grid-cols-[21rem_minmax(0,1fr)] lg:items-end">
        <div className="pb-1">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-zinc-400">
            Museum Preview
          </p>
          <h2 className="mt-3 max-w-md text-3xl font-semibold leading-tight text-white">
            A gallery wall before the real images arrive.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-300">
            AI-crafted previews set the mood. Your real avatar series will
            shine here soon.
          </p>
          <Link
            href="/gallery"
            className="glass-button mt-7 inline-flex px-4 py-2.5 text-sm font-semibold text-violet-100"
          >
            Explore Gallery
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:-mt-44 lg:grid-cols-5 xl:-mt-48 2xl:-mt-52">
          {galleryPreviews.map((item) => (
            <AvatarPreviewCard key={item.title} item={item} />
          ))}
        </div>
      </section>

      <section className="glass-shell mt-6 grid gap-0 p-2 sm:grid-cols-2 lg:grid-cols-5">
        {features.map((feature, index) => (
          <div
            key={feature.title}
            className={`flex gap-3 p-3.5 ${
              index > 0 ? "lg:border-l lg:border-white/10" : ""
            }`}
          >
            <span className="glass-key flex size-9 shrink-0 items-center justify-center bg-violet-200/10 text-[0.62rem] font-semibold text-violet-100">
              {feature.mark}
            </span>
            <div>
              <h3 className="text-sm font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-zinc-400">
                {feature.text}
              </p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}

type Story = (typeof stories)[number];

function CategoryIcon({ icon }: { icon: string }) {
  if (icon === "heart") {
    return (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path
          d="M12 20s-7-4.3-8.7-9.1C2.1 7.5 4.1 4.8 7.1 4.8c1.7 0 3.1.9 3.9 2.2.8-1.3 2.2-2.2 3.9-2.2 3 0 5 2.7 3.8 6.1C19 15.7 12 20 12 20Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
        <path
          d="M8.2 3.2c1.1.1 2 .6 2.8 1.4"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.4"
          opacity="0.75"
        />
      </svg>
    );
  }

  if (icon === "trophy") {
    return (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path
          d="M8 4h8v4.5a4 4 0 0 1-8 0V4Z"
          fill="none"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
        <path
          d="M8 6H4.7c0 3.2 1.4 5 4 5.4M16 6h3.3c0 3.2-1.4 5-4 5.4M12 13v3.5M8.8 20h6.4M10 16.5h4"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      </svg>
    );
  }

  if (icon === "bolt") {
    return (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path
          d="m13 2-7 11h5l-1 9 8-13h-5l0-7Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (icon === "spark") {
    return (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path
          d="M12 3v5M12 16v5M3 12h5M16 12h5M6.6 6.6l2.6 2.6M14.8 14.8l2.6 2.6M17.4 6.6l-2.6 2.6M9.2 14.8l-2.6 2.6"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </svg>
    );
  }

  if (icon === "camera") {
    return (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <rect
          x="4"
          y="7"
          width="16"
          height="11"
          rx="3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="m9 7 1.4-2h3.2L15 7M9 12.5l3 2 3-2v3l-3-2-3 2v-3Z"
          fill="none"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <path
        d="M9 18V6l9-2v11"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.9"
      />
      <circle cx="7" cy="18" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16" cy="15" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function StoryCard({
  story,
  size,
}: {
  story: Story;
  size: "large" | "wide";
}) {
  return (
    <article
      className={`glass-card group overflow-hidden p-1.5 ${
        size === "large"
          ? "min-h-[17.5rem] sm:min-h-[18.5rem]"
          : "min-h-[18.5rem] lg:min-h-[19.5rem]"
      }`}
    >
      <div
        className="relative flex h-full min-h-[inherit] flex-col justify-between overflow-hidden rounded-md bg-cover bg-center"
        style={{
          backgroundImage: `url(${story.image}), ${story.fallback}`,
          backgroundPosition: story.position,
        }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82),rgba(0,0,0,0.35)_34%,rgba(0,0,0,0.08)_70%),linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.16)_50%,rgba(0,0,0,0.7))]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.74))]" />
        <div className="relative z-10 flex items-start justify-between p-4 sm:p-5">
          <span className="glass-key bg-black/20 px-3 py-1 text-sm text-violet-100">
            {story.label}
          </span>
          <span className="text-xs uppercase tracking-[0.08em] text-zinc-200">
            {story.date}
          </span>
        </div>
        <div className="relative z-10 max-w-[17rem] p-4 pt-0 sm:p-5 sm:pt-0">
          <h2 className="font-serif text-3xl font-semibold leading-[1.02] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]">
            {story.title}
          </h2>
          <p className="mt-4 text-sm leading-6 text-zinc-200">
            {story.description}
          </p>
          <button
            type="button"
            className="glass-button mt-4 px-4 py-2.5 text-sm text-white"
          >
            Read now
          </button>
        </div>
      </div>
    </article>
  );
}

type AvatarPreview = (typeof galleryPreviews)[number];

function AvatarPreviewCard({ item }: { item: AvatarPreview }) {
  return (
    <article className="glass-card group min-h-[18rem] overflow-hidden p-1.5 lg:min-h-[17.25rem] xl:min-h-[18rem]">
      <div
        className="relative flex h-full min-h-[17rem] flex-col justify-between overflow-hidden rounded-md bg-cover"
        style={{
          backgroundImage: `url(${item.image}), ${item.fallback}`,
          backgroundPosition: item.position,
        }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.08)_40%,rgba(0,0,0,0.86)),linear-gradient(90deg,rgba(0,0,0,0.18),transparent_46%,rgba(0,0,0,0.14))]" />
        <div className="relative z-10 p-3">
          <span className="glass-key bg-black/22 px-2.5 py-1 text-[0.65rem] uppercase text-white/85">
            {item.style}
          </span>
        </div>
        <div className="relative z-10 p-3.5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h3 className="font-serif text-lg font-semibold leading-tight text-white xl:text-xl">
                {item.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-xs leading-5 text-zinc-200">
                {item.description}
              </p>
            </div>
            <button
              type="button"
              className="glass-key flex size-9 shrink-0 items-center justify-center bg-black/20 text-sm text-white"
              aria-label={`Save ${item.title}`}
            >
              <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
                <path
                  d="M12 20s-7-4.3-8.7-9.1C2.1 7.5 4.1 4.8 7.1 4.8c1.7 0 3.1.9 3.9 2.2.8-1.3 2.2-2.2 3.9-2.2 3 0 5 2.7 3.8 6.1C19 15.7 12 20 12 20Z"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
