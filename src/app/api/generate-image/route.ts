import { generateAvatarImage } from "@/lib/ai";
import { buildSkillImagePrompt } from "@/lib/avatar-skills";
import {
  buildAvatarPrompt,
  type IdentityStrength,
  STYLE_PROMPTS,
} from "@/lib/prompts";

type GenerateImageRequestBody = {
  styleName?: unknown;
  userPrompt?: unknown;
  imageCount?: unknown;
  sourceImageDataUrl?: unknown;
  identityStrength?: unknown;
};

const maxSourceImageDataUrlLength = 7_000_000;
const identityStrengthValues = ["balanced", "high", "maximum"];

function errorResponse(message: string, status = 400) {
  return Response.json({ success: false, error: message }, { status });
}

function shouldUseSkillPrompt() {
  return (process.env.IMAGE_PROVIDER || process.env.AI_PROVIDER) === "openai";
}

export async function POST(request: Request) {
  let body: GenerateImageRequestBody;

  try {
    body = await request.json();
  } catch {
    return errorResponse("Invalid request body. Please send valid JSON.");
  }

  const styleName =
    typeof body.styleName === "string" ? body.styleName.trim() : "";
  const userPrompt =
    typeof body.userPrompt === "string" ? body.userPrompt.trim() : "";
  const imageCount =
    typeof body.imageCount === "number" ? body.imageCount : Number.NaN;
  const sourceImageDataUrl =
    typeof body.sourceImageDataUrl === "string"
      ? body.sourceImageDataUrl
      : undefined;
  const identityStrength =
    typeof body.identityStrength === "string" &&
    identityStrengthValues.includes(body.identityStrength)
      ? (body.identityStrength as IdentityStrength)
      : "high";

  if (!styleName || !STYLE_PROMPTS[styleName]) {
    return errorResponse("Please choose a valid AvatarMuse style.");
  }

  if (!Number.isInteger(imageCount) || imageCount < 1 || imageCount > 5) {
    return errorResponse("Please provide between 1 and 5 source images.");
  }

  if (userPrompt.length > 1200) {
    return errorResponse("Please keep the character direction under 1200 characters.");
  }

  if (
    sourceImageDataUrl &&
    !sourceImageDataUrl.startsWith("data:image/")
  ) {
    return errorResponse("Please provide a valid source image.");
  }

  if (
    sourceImageDataUrl &&
    sourceImageDataUrl.length > maxSourceImageDataUrlLength
  ) {
    return errorResponse(
      "The selected source photo is too large for this prototype. Please try a smaller image.",
    );
  }

  try {
    const promptUsed = shouldUseSkillPrompt()
      ? buildSkillImagePrompt({
          styleName,
          userPrompt,
          hasSourceImage: Boolean(sourceImageDataUrl),
          identityStrength,
        })
      : buildAvatarPrompt({
          styleName,
          userPrompt,
          hasSourceImage: Boolean(sourceImageDataUrl),
          identityStrength,
        });
    const generation = await generateAvatarImage({
      styleName,
      userPrompt,
      imageCount,
      promptUsed,
      sourceImageDataUrl,
      identityStrength,
    });

    return Response.json({
      success: true,
      provider: generation.provider,
      results: generation.results,
      promptUsed: generation.promptUsed,
      warning: generation.warning,
    });
  } catch {
    return errorResponse(
      "AvatarMuse could not prepare this generation. Please try again.",
      500,
    );
  }
}
