export type AvatarStyle = {
  name: string;
  shortName: string;
  description: string;
  mood: string;
  palette: string;
  gradient: string;
};

export type GalleryItem = {
  title: string;
  style: string;
  prompt: string;
  gradient: string;
};

export const avatarStyles: AvatarStyle[] = [
  {
    name: "Anime Persona",
    shortName: "Anime",
    description:
      "Expressive portrait identities with cinematic lighting and sharp character emotion.",
    mood: "Dreamy, polished, editorial",
    palette: "Rose, ink, pearl",
    gradient: "from-rose-500/35 via-fuchsia-500/20 to-slate-950",
  },
  {
    name: "3D Cartoon Muse",
    shortName: "3D Muse",
    description:
      "Premium toy-like character renders with soft materials and sculpted personality.",
    mood: "Playful, glossy, collectible",
    palette: "Mint, porcelain, graphite",
    gradient: "from-emerald-400/30 via-cyan-400/15 to-zinc-950",
  },
  {
    name: "Cyber Skin",
    shortName: "Cyber",
    description:
      "High-contrast future skins with neon accents, chrome details, and nightlife energy.",
    mood: "Electric, sleek, nocturnal",
    palette: "Acid green, violet, black",
    gradient: "from-lime-300/30 via-violet-500/25 to-black",
  },
  {
    name: "Eastern Fantasy",
    shortName: "Fantasy",
    description:
      "Mythic personas shaped by silk textures, ornate armor, and moonlit atmosphere.",
    mood: "Mythic, elegant, ceremonial",
    palette: "Jade, gold, obsidian",
    gradient: "from-amber-300/30 via-teal-500/20 to-stone-950",
  },
  {
    name: "Game Hero",
    shortName: "Hero",
    description:
      "Character-ready hero identities with armor silhouettes and cinematic poster presence.",
    mood: "Bold, tactical, iconic",
    palette: "Steel, crimson, smoke",
    gradient: "from-red-500/30 via-sky-500/20 to-zinc-950",
  },
  {
    name: "Soft Cartoon IP",
    shortName: "Soft IP",
    description:
      "Warm mascot-style identities designed for memorable personal brands and avatars.",
    mood: "Soft, charming, brandable",
    palette: "Peach, lavender, night",
    gradient: "from-orange-300/30 via-violet-300/20 to-neutral-950",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    title: "Moonlit Operator",
    style: "Cyber Skin",
    prompt: "Chrome visor, midnight city, signature green rim light",
    gradient: "from-lime-300/35 via-cyan-500/20 to-black",
  },
  {
    title: "Velvet Familiar",
    style: "Soft Cartoon IP",
    prompt: "Mascot charm, rounded silhouette, collectible studio lighting",
    gradient: "from-rose-300/35 via-orange-300/20 to-zinc-950",
  },
  {
    title: "Temple Heir",
    style: "Eastern Fantasy",
    prompt: "Layered silk, jade ornament, moon garden atmosphere",
    gradient: "from-teal-300/30 via-amber-300/20 to-stone-950",
  },
  {
    title: "Arcade Captain",
    style: "Game Hero",
    prompt: "Stylized battle jacket, poster stance, energetic rim light",
    gradient: "from-red-400/30 via-indigo-400/20 to-slate-950",
  },
  {
    title: "Cel Frame Idol",
    style: "Anime Persona",
    prompt: "Hand-painted feel, luminous eyes, fashion editorial crop",
    gradient: "from-fuchsia-300/35 via-rose-400/20 to-neutral-950",
  },
  {
    title: "Studio Toy Self",
    style: "3D Cartoon Muse",
    prompt: "Soft vinyl finish, tiny details, museum plinth lighting",
    gradient: "from-emerald-300/30 via-sky-300/20 to-zinc-950",
  },
];
