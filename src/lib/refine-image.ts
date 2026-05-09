export type ImageRefinementProvider = "mock" | "openai";
export type ImageRefinementStatus = "mock" | "succeeded" | "failed";

export type RefineAvatarImageInput = {
  imageUrl: string;
  styleName?: string;
  promptUsed?: string;
  refinementIntent?: string;
};

export type RefineAvatarImageOutput = {
  provider: ImageRefinementProvider;
  status: ImageRefinementStatus;
  refinedImageUrl?: string | null;
  message?: string;
  warning?: string;
};

const defaultRefinementIntent =
  "Refine this avatar image into a polished final character artwork. Preserve the same person's facial identity, gender presentation, hairstyle silhouette, face shape, eyes, nose, mouth, jawline, age impression, and clean-shaven state. Improve body proportions, posture, composition, lighting, background depth, outfit detail, and cinematic polish. Add a rich environment/background that matches the selected style. Do not change the person into someone else. Do not add beard, mustache, piercings, extra accessories, or distorted facial features unless already present. Keep the image premium, coherent, and demo-ready.";
const openAIImageEditUrl = "https://api.openai.com/v1/images/edits";

const styleRefinementAdditions: Record<string, string> = {
  "Anime Persona":
    "Anime Persona: refined anime character illustration, cinematic neon studio or city background.",
  "3D Cartoon Muse":
    "3D Cartoon Muse: polished 3D collectible character render, warm studio background, correct toy-like proportions.",
  "Cyber Skin":
    "Cyber Skin: futuristic neon city background, cinematic rain, high-tech outfit, no facial distortion.",
  "Eastern Fantasy":
    "Eastern Fantasy: floating mountains, silk textures, moonlit clouds, elegant fantasy background.",
  "Game Hero":
    "Game Hero: armor detail, cinematic battlefield glow, heroic poster composition.",
  "Soft Cartoon IP":
    "Soft Cartoon IP: warm mascot/IP character design, clean rounded proportions, friendly studio background.",
};

function isDevelopment() {
  return process.env.NODE_ENV === "development";
}

function debugLog(message: string, details?: Record<string, unknown>) {
  if (!isDevelopment()) {
    return;
  }

  if (details) {
    console.log(`[AvatarMuse Refine] ${message}`, details);
    return;
  }

  console.log(`[AvatarMuse Refine] ${message}`);
}

function getConfiguredProvider(): ImageRefinementProvider {
  return process.env.IMAGE_REFINEMENT_PROVIDER === "openai"
    ? "openai"
    : "mock";
}

function getImageUrlHost(imageUrl: string) {
  try {
    return new URL(imageUrl).host;
  } catch {
    return "invalid-url";
  }
}

function buildRefinementPrompt(input: RefineAvatarImageInput) {
  return [
    input.refinementIntent?.trim() || defaultRefinementIntent,
    input.styleName ? styleRefinementAdditions[input.styleName] : "",
    input.promptUsed?.trim()
      ? `Original generation prompt context: ${input.promptUsed.trim()}`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

function extractOpenAIImageUrl(response: unknown): string | null {
  if (!response || typeof response !== "object") {
    return null;
  }

  const data = "data" in response ? response.data : undefined;

  if (!Array.isArray(data)) {
    return null;
  }

  const first = data[0];

  if (!first || typeof first !== "object") {
    return null;
  }

  if ("url" in first && typeof first.url === "string") {
    return first.url;
  }

  if ("b64_json" in first && typeof first.b64_json === "string") {
    return `data:image/png;base64,${first.b64_json}`;
  }

  return null;
}

async function fetchImageFile(imageUrl: string) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);

  try {
    const response = await fetch(imageUrl, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Could not fetch source image (${response.status}).`);
    }

    const contentType = response.headers.get("content-type") || "image/png";

    if (!contentType.startsWith("image/")) {
      throw new Error("The refinement source URL did not return an image.");
    }

    const contentLength = Number(response.headers.get("content-length") ?? 0);

    if (contentLength > 20 * 1024 * 1024) {
      throw new Error("The refinement source image is too large.");
    }

    const bytes = Buffer.from(await response.arrayBuffer());

    if (bytes.byteLength > 20 * 1024 * 1024) {
      throw new Error("The refinement source image is too large.");
    }

    return new File([bytes], "avatarmuse-source.png", {
      type: contentType,
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function requestOpenAIImageRefinement(
  apiKey: string,
  model: string,
  imageFile: File,
  prompt: string,
) {
  const formData = new FormData();
  formData.append("model", model);
  formData.append("image", imageFile);
  formData.append("prompt", prompt);
  formData.append("size", "1024x1536");

  const response = await fetch(openAIImageEditUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
    body: formData,
  });

  const body = (await response.json().catch(() => null)) as unknown;

  if (!response.ok) {
    debugLog("OpenAI refinement request failed", {
      status: response.status,
      responseBody: body,
    });
    throw new Error(`OpenAI refinement failed (${response.status}).`);
  }

  return body;
}

export async function refineWithMockImage(
  input: RefineAvatarImageInput,
): Promise<RefineAvatarImageOutput> {
  debugLog("Mock refinement fallback", {
    imageUrlHost: getImageUrlHost(input.imageUrl),
  });

  return {
    provider: "mock",
    status: "mock",
    refinedImageUrl: null,
    message: "Mock enhancement ready. OpenAI refinement can be enabled later.",
  };
}

export async function refineWithOpenAIImage(
  input: RefineAvatarImageInput,
): Promise<RefineAvatarImageOutput> {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_IMAGE_MODEL || "gpt-image-2";

  debugLog("OpenAI refinement configuration", {
    IMAGE_REFINEMENT_PROVIDER: process.env.IMAGE_REFINEMENT_PROVIDER ?? "",
    hasOpenAIKey: Boolean(apiKey),
    OPENAI_IMAGE_MODEL: model,
    imageUrlHost: getImageUrlHost(input.imageUrl),
  });

  if (!apiKey) {
    const fallback = await refineWithMockImage(input);

    return {
      ...fallback,
      warning:
        "Missing OPENAI_API_KEY, so AvatarMuse returned mock enhancement fallback.",
    };
  }

  const imageFile = await fetchImageFile(input.imageUrl);
  const prompt = buildRefinementPrompt(input);
  const response = await requestOpenAIImageRefinement(
    apiKey,
    model,
    imageFile,
    prompt,
  );

  const refinedImageUrl = extractOpenAIImageUrl(response);

  debugLog("OpenAI refinement status", {
    providerStatus: refinedImageUrl ? "succeeded" : "failed",
  });

  if (!refinedImageUrl) {
    throw new Error("OpenAI returned no refined image.");
  }

  return {
    provider: "openai",
    status: "succeeded",
    refinedImageUrl,
    message: "Enhanced with GPT Image 2.",
  };
}

export async function refineAvatarImage(
  input: RefineAvatarImageInput,
): Promise<RefineAvatarImageOutput> {
  const provider = getConfiguredProvider();

  if (provider !== "openai") {
    const fallback = await refineWithMockImage(input);

    return {
      ...fallback,
      warning:
        "IMAGE_REFINEMENT_PROVIDER is not openai, so AvatarMuse returned mock enhancement fallback.",
    };
  }

  try {
    return await refineWithOpenAIImage(input);
  } catch (error) {
    debugLog("OpenAI refinement failed", {
      message: error instanceof Error ? error.message : "Unknown error",
      imageUrlHost: getImageUrlHost(input.imageUrl),
    });

    const fallback = await refineWithMockImage(input);

    return {
      ...fallback,
      warning:
        "OpenAI refinement was unavailable, so AvatarMuse returned mock enhancement fallback.",
    };
  }
}
