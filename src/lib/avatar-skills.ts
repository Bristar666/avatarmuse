import type { IdentityStrength } from "@/lib/prompts";

export type AvatarStyleSkill = {
  id: string;
  styleName: string;
  shortLabel: string;
  visualGoal: string;
  identityRules: string[];
  compositionRules: string[];
  backgroundRules: string[];
  proportionRules: string[];
  qualityRules: string[];
  negativeRules: string[];
  promptTemplate: string;
};

export type BuildSkillImagePromptInput = {
  styleName: string;
  userPrompt?: string;
  identityStrength: IdentityStrength;
  hasSourceImage: boolean;
};

const universalIdentityRules = [
  "Preserve the same person from the uploaded source photo.",
  "Preserve gender presentation from the source photo.",
  "Preserve face shape, facial proportions, eyes, nose, mouth, jawline, hairstyle silhouette, age impression, and personal vibe.",
  "Do not change ethnicity, age, or gender presentation.",
  "Do not add beard, mustache, facial hair, earrings, piercings, or unrelated accessories unless clearly present in the source photo or explicitly requested.",
  "Do not turn the person into a generic character.",
  "The final avatar must still be recognizable as the uploaded person.",
];

const universalProportionRules = [
  "Natural head-to-body ratio.",
  "No oversized head unless the selected style explicitly requires it.",
  "No distorted arms, hands, shoulders, neck, or torso.",
  "Keep anatomy coherent.",
  "Make the portrait/body framing polished and intentional.",
  "If full body is uncertain, use a half-body or bust portrait composition to preserve quality.",
];

const universalBackgroundRules = [
  "Always include a rich, style-matching background.",
  "Do not leave the background blank.",
  "Background should support the chosen style and not distract from the person.",
];

const universalQualityRules = [
  "Premium character artwork.",
  "Strong cinematic lighting.",
  "Cohesive color palette.",
  "Clean composition.",
  "High-end demo-ready output.",
  "No watermark, no text, no logo.",
];

export const AVATAR_STYLE_SKILLS: Record<string, AvatarStyleSkill> = {
  "Anime Persona": {
    id: "anime-persona",
    styleName: "Anime Persona",
    shortLabel: "Anime",
    visualGoal:
      "Create a refined anime-inspired avatar of the same person.",
    identityRules: universalIdentityRules,
    compositionRules: [
      "Bust or half-body portrait.",
      "Clean linework.",
      "Expressive but identity-preserving eyes.",
      "Fashionable character styling without redesigning the face.",
    ],
    backgroundRules: [
      ...universalBackgroundRules,
      "Use a cinematic neon studio, futuristic study room, soft purple/blue lighting, and subtle depth.",
    ],
    proportionRules: universalProportionRules,
    qualityRules: universalQualityRules,
    negativeRules: [
      "Avoid generic anime face.",
      "Avoid feminizing or masculinizing changes.",
      "Avoid over-large eyes that erase identity.",
    ],
    promptTemplate:
      "Use the Anime Persona skill to create a cinematic anime-inspired character portrait while preserving source identity.",
  },
  "3D Cartoon Muse": {
    id: "3d-cartoon-muse",
    styleName: "3D Cartoon Muse",
    shortLabel: "3D Muse",
    visualGoal:
      "Create a premium 3D cartoon avatar of the same person.",
    identityRules: universalIdentityRules,
    compositionRules: [
      "Rounded but not distorted.",
      "Charming expression.",
      "Correct toy-like proportions.",
      "Premium collectible character pose.",
    ],
    backgroundRules: [
      ...universalBackgroundRules,
      "Use a warm collectible studio, soft toy-like product lighting, subtle shelves, or a mascot world.",
    ],
    proportionRules: universalProportionRules,
    qualityRules: universalQualityRules,
    negativeRules: [
      "Avoid huge head.",
      "Avoid baby face unless requested.",
      "Avoid plastic-looking cheap render.",
    ],
    promptTemplate:
      "Use the 3D Cartoon Muse skill to create a polished collectible 3D avatar while preserving source identity.",
  },
  "Cyber Skin": {
    id: "cyber-skin",
    styleName: "Cyber Skin",
    shortLabel: "Cyber",
    visualGoal:
      "Create a futuristic cyberpunk avatar of the same person.",
    identityRules: universalIdentityRules,
    compositionRules: [
      "Sleek techwear.",
      "Optional visor or glasses only if they do not hide identity too much.",
      "Confident cinematic posture.",
      "Bust or half-body composition with clear facial readability.",
    ],
    backgroundRules: [
      ...universalBackgroundRules,
      "Use a teal/violet neon city, rain glow, high-tech studio, and cinematic depth.",
    ],
    proportionRules: universalProportionRules,
    qualityRules: universalQualityRules,
    negativeRules: [
      "Avoid adding beard.",
      "Avoid changing face shape.",
      "Avoid covering the face fully.",
      "Avoid unrelated sci-fi helmet.",
    ],
    promptTemplate:
      "Use the Cyber Skin skill to create a high-end cyberpunk avatar while preserving source identity.",
  },
  "Eastern Fantasy": {
    id: "eastern-fantasy",
    styleName: "Eastern Fantasy",
    shortLabel: "Fantasy",
    visualGoal:
      "Create an elegant eastern fantasy avatar of the same person.",
    identityRules: universalIdentityRules,
    compositionRules: [
      "Graceful robe design.",
      "Half-body portrait.",
      "Refined heroic pose.",
      "Elegant costume details that do not hide the face.",
    ],
    backgroundRules: [
      ...universalBackgroundRules,
      "Use moonlit clouds, floating mountains, silk textures, jade light, and cinematic fantasy atmosphere.",
    ],
    proportionRules: universalProportionRules,
    qualityRules: universalQualityRules,
    negativeRules: [
      "Avoid overdecorating the face.",
      "Avoid changing hairstyle too much.",
      "Avoid making the person unrecognizable.",
    ],
    promptTemplate:
      "Use the Eastern Fantasy skill to create an elegant mythic avatar while preserving source identity.",
  },
  "Game Hero": {
    id: "game-hero",
    styleName: "Game Hero",
    shortLabel: "Hero",
    visualGoal:
      "Create a premium game hero avatar of the same person.",
    identityRules: universalIdentityRules,
    compositionRules: [
      "Detailed armor or hero outfit.",
      "Bust or half-body composition.",
      "Strong silhouette.",
      "Heroic poster framing with readable face.",
    ],
    backgroundRules: [
      ...universalBackgroundRules,
      "Use cinematic battlefield glow, fantasy arena, and heroic atmosphere.",
    ],
    proportionRules: universalProportionRules,
    qualityRules: universalQualityRules,
    negativeRules: [
      "Avoid oversized armor hiding identity.",
      "Avoid aggressive monster face.",
      "Avoid distorted anatomy.",
    ],
    promptTemplate:
      "Use the Game Hero skill to create a premium game-character avatar while preserving source identity.",
  },
  "Soft Cartoon IP": {
    id: "soft-cartoon-ip",
    styleName: "Soft Cartoon IP",
    shortLabel: "Soft IP",
    visualGoal:
      "Create a friendly soft cartoon IP avatar of the same person.",
    identityRules: universalIdentityRules,
    compositionRules: [
      "Cute but identity-preserving character.",
      "Rounded features.",
      "Clean friendly expression.",
      "Brand mascot composition with readable likeness.",
    ],
    backgroundRules: [
      ...universalBackgroundRules,
      "Use a warm brand mascot studio, soft shapes, and gentle color gradients.",
    ],
    proportionRules: universalProportionRules,
    qualityRules: universalQualityRules,
    negativeRules: [
      "Avoid turning into a child.",
      "Avoid overly simplified face.",
      "Avoid generic mascot unrelated to source.",
    ],
    promptTemplate:
      "Use the Soft Cartoon IP skill to create a warm brandable cartoon avatar while preserving source identity.",
  },
};

export function getAvatarStyleSkill(styleName: string) {
  const skill = AVATAR_STYLE_SKILLS[styleName];

  if (!skill) {
    throw new Error("Unknown AvatarMuse style skill.");
  }

  return skill;
}

function getIdentityStrengthRules(identityStrength: IdentityStrength) {
  if (identityStrength === "balanced") {
    return [
      "Identity strength: Balanced.",
      "Allow more visible style transformation while keeping the person recognizable.",
      "Keep gender presentation, face shape, and personal vibe stable.",
    ];
  }

  if (identityStrength === "maximum") {
    return [
      "Identity strength: Maximum.",
      "Prioritize likeness over style.",
      "Use outfit, lighting, background, and rendering style for transformation.",
      "Do not redesign the face.",
      "Keep hairstyle silhouette close to the source.",
      "Do not reshape the jaw, eyes, nose, or mouth.",
    ];
  }

  return [
    "Identity strength: High.",
    "Strongly preserve facial identity and personal features.",
    "Style should adapt around the person rather than replacing the person.",
  ];
}

function formatRuleSection(title: string, rules: string[]) {
  return `${title}\n${rules.map((rule) => `- ${rule}`).join("\n")}`;
}

export function buildSkillImagePrompt({
  styleName,
  userPrompt,
  identityStrength,
  hasSourceImage,
}: BuildSkillImagePromptInput) {
  const skill = getAvatarStyleSkill(styleName);
  const cleanUserPrompt = userPrompt?.trim();

  return [
    "AvatarMuse skill-guided generation prompt.",
    skill.promptTemplate,
    `Selected style: ${skill.styleName} (${skill.shortLabel}).`,
    `Visual goal: ${skill.visualGoal}`,
    hasSourceImage
      ? "Use the uploaded source image as the identity reference."
      : "No source image is available; create a polished fictional avatar that follows the style skill.",
    formatRuleSection("Identity rules:", [
      ...skill.identityRules,
      ...getIdentityStrengthRules(identityStrength),
    ]),
    formatRuleSection("Composition rules:", skill.compositionRules),
    formatRuleSection("Background rules:", skill.backgroundRules),
    formatRuleSection("Proportion rules:", skill.proportionRules),
    formatRuleSection("Quality rules:", skill.qualityRules),
    cleanUserPrompt
      ? `User creative direction:\n${cleanUserPrompt}`
      : "User creative direction:\nKeep the avatar elegant, distinctive, emotionally believable, and premium.",
    formatRuleSection("Negative rules:", skill.negativeRules),
  ].join("\n\n");
}
