export type IdentityStrength = "balanced" | "high" | "maximum";

type BuildAvatarPromptInput = {
  styleName: string;
  userPrompt?: string;
  hasSourceImage?: boolean;
  identityStrength?: IdentityStrength;
};

export const STYLE_PROMPTS: Record<string, string> = {
  "Anime Persona":
    "Anime-inspired, not a generic anime girl or boy. Preserve the original person's gender presentation and facial identity while making a stylized but recognizable refined character portrait with cinematic lighting and clean linework.",
  "3D Cartoon Muse":
    "High-end 3D cartoon character render with sculpted facial appeal, soft material response, collectible figure presence, studio lighting, and charming personality.",
  "Cyber Skin":
    "Futuristic cyberpunk identity with precise neon accents, sleek technical clothing, metallic details, night-city atmosphere, and controlled cinematic contrast.",
  "Eastern Fantasy":
    "Elegant Eastern fantasy persona with mythic costume design, layered textiles, ornamental accessories, ceremonial atmosphere, and moonlit dramatic lighting.",
  "Game Hero":
    "Iconic game character identity with heroic silhouette, readable armor or outfit language, poster-ready composition, and immersive world-building details.",
  "Soft Cartoon IP":
    "Warm soft cartoon identity with brandable mascot appeal, rounded forms, gentle expression, premium toy-like finish, and memorable character charm.",
};

export function buildAvatarPrompt({
  styleName,
  userPrompt,
  hasSourceImage,
  identityStrength = "high",
}: BuildAvatarPromptInput) {
  const stylePrompt = STYLE_PROMPTS[styleName];
  const cleanUserPrompt = userPrompt?.trim();
  const isShortPrompt = !cleanUserPrompt || cleanUserPrompt.length < 24;

  if (!stylePrompt) {
    throw new Error("Unknown avatar style.");
  }

  const sourceGuidedIdentityPrompt = hasSourceImage
    ? getSourceGuidedIdentityPrompt(identityStrength)
    : "";

  const sourceGuidedNegativePrompt = hasSourceImage
    ? getSourceGuidedNegativePrompt(identityStrength)
    : "";

  const shortPromptIdentityBoost =
    hasSourceImage && isShortPrompt
      ? `Create a ${cleanUserPrompt ? `${cleanUserPrompt} ` : ""}${styleName.toLowerCase()} avatar of the same person in the source photo while preserving identity, gender presentation, face shape, hairstyle impression, and personal vibe.`
      : "";

  return [
    "Create a premium fictional character avatar based on the provided user identity reference.",
    "Preserve the user's recognizable identity, facial structure, age impression, expression character, and natural personal presence while transforming them into an elevated cinematic persona.",
    "Do not make the subject look like a different person. Keep the identity consistent while changing styling, wardrobe, lighting, world, and character role.",
    `Chosen style: ${styleName}. ${stylePrompt}`,
    sourceGuidedIdentityPrompt,
    sourceGuidedNegativePrompt,
    shortPromptIdentityBoost,
    cleanUserPrompt
      ? `User creative direction: ${cleanUserPrompt}`
      : "User creative direction: keep the persona elegant, distinctive, and emotionally believable.",
    "Output should feel like premium character concept art suitable for an AI avatar product, with strong composition, tasteful detail, atmospheric lighting, and a finished studio-quality look.",
  ]
    .filter(Boolean)
    .join(" ");
}

function getSourceGuidedIdentityPrompt(identityStrength: IdentityStrength) {
  const basePrompt = [
    "Source-guided identity preservation: create a stylized avatar version of the same person in the source photo.",
    "The avatar should remain clearly recognizable as the source person.",
    "Do not feminize or masculinize the person unless the user explicitly asks.",
    "Do not change ethnicity or age.",
    "Do not turn the person into a generic anime character or unrelated attractive character.",
  ];

  if (identityStrength === "balanced") {
    return [
      ...basePrompt,
      "Identity strength: Balanced.",
      "Preserve the same person, but allow stronger style transformation.",
      "Keep gender presentation, face shape, and personal vibe stable while letting clothing, lighting, world, and art style transform more visibly.",
    ].join(" ");
  }

  if (identityStrength === "maximum") {
    return [
      ...basePrompt,
      "Identity strength: Maximum.",
      "Prioritize likeness over stylization.",
      "The output must be clearly recognizable as the same person.",
      "Preserve exact facial structure as much as possible.",
      "Keep hairstyle silhouette close to the source.",
      "Do not add facial hair if not present in the source.",
      "Do not change gender presentation.",
      "Do not change age impression.",
      "Do not reshape the jaw, eyes, nose, or mouth.",
      "Use only clothing, lighting, background, and rendering style for transformation.",
      "Avoid replacing the face with a generic character face.",
    ].join(" ");
  }

  return [
    ...basePrompt,
    "Identity strength: High.",
    "Strongly preserve facial identity.",
    "Preserve face shape, facial proportions, eyes, nose, mouth, jawline, hairstyle impression, age impression, and gender presentation.",
    "Style should adapt around the person, not replace the person.",
    "Transform clothing, lighting, world, color palette, and art style while keeping identity stable.",
  ].join(" ");
}

function getSourceGuidedNegativePrompt(identityStrength: IdentityStrength) {
  const sharedNegativeInstructions = [
    "Negative instructions:",
    "avoid changing gender;",
    "avoid changing face shape dramatically;",
    "avoid over-beautifying into a generic character;",
    "avoid replacing the person with an unrelated anime face;",
    "avoid distorted facial features.",
  ];

  if (identityStrength === "high" || identityStrength === "maximum") {
    return [
      ...sharedNegativeInstructions,
      "do not add beard, mustache, piercings, or facial hair unless present in the source photo;",
      "do not change hairstyle dramatically;",
      "do not change face width or jawline;",
      "do not make the person look like a different individual;",
      "do not over-stylize the eyes into unrelated anime eyes.",
    ].join(" ");
  }

  return sharedNegativeInstructions.join(" ");
}
