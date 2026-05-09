import type { IdentityStrength } from "@/lib/prompts";
import {
  generateWithOpenAIImage,
  OpenAIOrganizationVerificationError,
} from "@/lib/openai-image";
import { getLocalDemoResult } from "@/lib/demo-results";
import Replicate from "replicate";

export type AvatarProvider = "chatgpt-demo" | "mock" | "openai" | "replicate";
export type AvatarGenerationMode =
  | "chatgpt-demo"
  | "mock"
  | "text-to-image"
  | "image-to-image"
  | "identity-preserving";
export type ReplicateImageMode = "kontext" | "faceid" | "pulid" | "face-to-many";

export type GenerateAvatarImageInput = {
  styleName: string;
  userPrompt: string;
  imageCount: number;
  promptUsed: string;
  sourceImageDataUrl?: string;
  identityStrength: IdentityStrength;
};

export type AvatarGenerationResult = {
  id: string;
  title: string;
  styleName: string;
  description: string;
  imageUrl?: string;
  gradientClass?: string;
  promptUsed: string;
  provider: AvatarProvider;
  generationMode: AvatarGenerationMode;
  guidanceType: string;
  identityStrength: IdentityStrength;
};

export type AvatarGenerationResponse = {
  provider: AvatarProvider;
  results: AvatarGenerationResult[];
  promptUsed: string;
  warning?: string;
};

type ReplicatePrediction = {
  id?: string;
  status?: string;
  output?: unknown;
  error?: unknown;
};

type ReplicatePredictionInput = Record<string, unknown>;
type ReplicateOutputWithUrl = {
  url: () => URL | string;
};
type IdentityModelPreset = {
  imageKey: string;
  promptKey: string;
};
type IdentityPresetName =
  | "instantid"
  | "ipadapter"
  | "pulid"
  | "faceToMany"
  | "default";

const replicateBaseUrl = "https://api.replicate.com/v1";
const replicateVersionEndpoint = `${replicateBaseUrl}/predictions`;
const replicateImageInputKey = "image";
const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });
const identityNegativePrompt =
  "beard, mustache, facial hair, different person, different face, changed jawline, changed nose, changed eyes, changed gender, older, younger, generic anime face, unrelated person, distorted face, deformed facial features";

const IDENTITY_MODEL_PRESETS = {
  instantid: {
    imageKey: "face_image",
    promptKey: "prompt",
  },
  ipadapter: {
    imageKey: "image",
    promptKey: "prompt",
  },
  pulid: {
    imageKey: "main_face_image",
    promptKey: "prompt",
  },
  faceToMany: {
    imageKey: "image",
    promptKey: "prompt",
  },
  default: {
    imageKey: "image",
    promptKey: "prompt",
  },
} satisfies Record<IdentityPresetName, IdentityModelPreset>;

const mockResultBlueprints = [
  {
    title: "Identity Frame I",
    description:
      "A refined hero portrait with controlled expression and gallery-grade lighting.",
    gradientClass: "from-teal-300/35 via-slate-500/20 to-black",
  },
  {
    title: "Identity Frame II",
    description:
      "A closer character crop focused on facial mood, costume detail, and atmosphere.",
    gradientClass: "from-rose-300/35 via-fuchsia-500/20 to-zinc-950",
  },
  {
    title: "Identity Frame III",
    description:
      "A dramatic half-body concept with stronger silhouette and world-building cues.",
    gradientClass: "from-amber-300/30 via-red-500/20 to-stone-950",
  },
  {
    title: "Identity Frame IV",
    description:
      "A polished avatar variant designed for profile, game, or social identity use.",
    gradientClass: "from-cyan-300/30 via-violet-500/20 to-neutral-950",
  },
];

function wait(milliseconds: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

function isDevelopment() {
  return process.env.NODE_ENV === "development";
}

function debugLog(message: string, details?: Record<string, unknown>) {
  if (!isDevelopment()) {
    return;
  }

  if (details) {
    console.log(`[AvatarMuse AI] ${message}`, details);
    return;
  }

  console.log(`[AvatarMuse AI] ${message}`);
}

function getConfiguredProvider(): AvatarProvider {
  const provider = process.env.IMAGE_PROVIDER || process.env.AI_PROVIDER;

  if (provider === "openai" || provider === "replicate") {
    return provider;
  }

  return "mock";
}

function getReplicateImageMode(): ReplicateImageMode {
  const mode = process.env.REPLICATE_IMAGE_MODE;

  if (
    mode === "faceid" ||
    mode === "pulid" ||
    mode === "face-to-many" ||
    mode === "kontext"
  ) {
    return mode;
  }

  return "kontext";
}

function getSourceLabel(imageCount: number) {
  return `${imageCount} source ${imageCount === 1 ? "image" : "images"}`;
}

function isReplicateOfficialModel(model: string) {
  return model.includes("/") && !model.includes(":");
}

function getReplicateEndpoint(model: string) {
  if (!isReplicateOfficialModel(model)) {
    return replicateVersionEndpoint;
  }

  const [owner, name] = model.split("/");

  return `${replicateBaseUrl}/models/${owner}/${name}/predictions`;
}

function buildReplicatePayload(model: string, input: ReplicatePredictionInput) {
  if (isReplicateOfficialModel(model)) {
    return { input };
  }

  return {
    version: model,
    input,
  };
}

function getIdentityPresetName(
  imageMode: ReplicateImageMode,
  model = "",
): IdentityPresetName {
  if (imageMode === "pulid") {
    return "pulid";
  }

  if (imageMode === "face-to-many") {
    return "faceToMany";
  }

  if (imageMode === "faceid") {
    return model.toLowerCase().includes("instantid")
      ? "instantid"
      : "ipadapter";
  }

  return "default";
}

function getIdentityStrengthValue(identityStrength: IdentityStrength) {
  if (identityStrength === "maximum") {
    return 1;
  }

  if (identityStrength === "balanced") {
    return 0.75;
  }

  return 0.9;
}

function buildIdentityPreservingPrompt(input: GenerateAvatarImageInput) {
  const cleanUserPrompt = input.userPrompt.trim();

  return [
    "Create a stylized avatar of the same person in the reference photo.",
    "Preserve facial identity, clean-shaven face, hairstyle silhouette, gender presentation, age impression, face shape, eyes, nose, mouth, and jawline.",
    "Change only outfit, lighting, background, and art style.",
    `Chosen style: ${input.styleName}.`,
    cleanUserPrompt ? `Creative direction: ${cleanUserPrompt}` : "",
  ]
    .filter(Boolean)
    .join(" ");
}

function extractImageUrls(output: unknown): string[] {
  if (typeof output === "string") {
    return output.startsWith("http") ? [output] : [];
  }

  if (output instanceof URL) {
    return [output.toString()];
  }

  if (Array.isArray(output)) {
    return output.flatMap((item) => extractImageUrls(item));
  }

  if (output && typeof output === "object") {
    if (hasUrlFunction(output)) {
      return extractImageUrls(output.url());
    }

    if ("output" in output) {
      return extractImageUrls(output.output);
    }

    return Object.values(output).flatMap((value) => extractImageUrls(value));
  }

  return [];
}

function hasUrlFunction(output: object): output is ReplicateOutputWithUrl {
  return "url" in output && typeof output.url === "function";
}

function getOutputShape(output: unknown) {
  if (Array.isArray(output)) {
    return {
      type: "array",
      length: output.length,
      itemTypes: output.slice(0, 4).map((item) => typeof item),
    };
  }

  if (output && typeof output === "object") {
    return {
      type: "object",
      keys: Object.keys(output).slice(0, 12),
      hasUrlFunction: hasUrlFunction(output),
      hasOutput: "output" in output,
    };
  }

  return {
    type: typeof output,
  };
}

async function createReplicatePrediction({
  model,
  input,
  mode,
}: {
  model?: string;
  input: ReplicatePredictionInput;
  mode: "text-to-image" | "image-to-image" | "identity-preserving";
}) {
  const token = process.env.REPLICATE_API_TOKEN;

  if (!token || !model) {
    debugLog("Mock fallback triggered", {
      reason: !token
        ? "Missing REPLICATE_API_TOKEN"
        : `Missing ${
            mode === "identity-preserving"
              ? "REPLICATE_IDENTITY_MODEL"
              : mode === "image-to-image"
              ? "REPLICATE_IMAGE_MODEL"
              : "REPLICATE_MODEL"
          }`,
    });
    return null;
  }

  const endpoint = getReplicateEndpoint(model);
  const payload = buildReplicatePayload(model, input);

  debugLog("Replicate configuration", {
    AI_PROVIDER: process.env.AI_PROVIDER ?? "",
    hasReplicateToken: Boolean(token),
    REPLICATE_MODEL: process.env.REPLICATE_MODEL ?? "",
    REPLICATE_IMAGE_MODEL: process.env.REPLICATE_IMAGE_MODEL ?? "",
    REPLICATE_IMAGE_MODE: process.env.REPLICATE_IMAGE_MODE ?? "",
    hasReplicateIdentityModel: Boolean(process.env.REPLICATE_IDENTITY_MODEL),
    mode,
    endpoint,
    method: "POST",
    payloadKeys: Object.keys(payload),
    inputKeys: Object.keys(input),
    imageInputKey:
      mode === "image-to-image" ? replicateImageInputKey : undefined,
  });

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Prefer: "wait",
    },
    body: JSON.stringify(payload),
  });

  const prediction = (await response.json()) as ReplicatePrediction;

  debugLog("Replicate response received", {
    status: response.status,
    ok: response.ok,
    predictionStatus: prediction.status ?? "",
    mode,
  });

  if (!response.ok) {
    debugLog("Replicate error response body", {
      body: prediction,
    });
    throw new Error("Replicate prediction request failed.");
  }

  if (prediction.error) {
    debugLog("Replicate prediction error field", {
      error: prediction.error,
    });
    throw new Error("Replicate returned an error for this prediction.");
  }

  debugLog("Replicate output shape", {
    outputShape: getOutputShape(prediction.output),
    mode,
  });

  return prediction;
}

export async function generateWithMock(
  input: GenerateAvatarImageInput,
): Promise<AvatarGenerationResponse> {
  const sourceLabel = getSourceLabel(input.imageCount);

  await wait(1000);

  return {
    provider: "mock",
    promptUsed: input.promptUsed,
    results: mockResultBlueprints.map((result, index) => ({
      id: `mock-avatar-${index + 1}`,
      title: result.title,
      styleName: input.styleName,
      description: `${result.description} Mocked from ${sourceLabel}.`,
      gradientClass: result.gradientClass,
      promptUsed: input.promptUsed,
      provider: "mock",
      generationMode: "mock",
      guidanceType: "Mock generation",
      identityStrength: input.identityStrength,
    })),
  };
}

export async function generateWithLocalDemoResult(
  input: GenerateAvatarImageInput,
): Promise<AvatarGenerationResponse | null> {
  const imageUrl = getLocalDemoResult(input.styleName);

  if (!imageUrl) {
    debugLog("Local ChatGPT demo result unavailable", {
      reason: "Demo image file is missing",
      styleName: input.styleName,
    });
    return null;
  }

  return {
    provider: "chatgpt-demo",
    promptUsed: input.promptUsed,
    results: [
      {
        id: `chatgpt-demo-${input.styleName.toLowerCase().replace(/\s+/g, "-")}`,
        title: "Identity Frame 1",
        styleName: input.styleName,
        description:
          "An identity-preserving avatar frame created with the selected visual universe.",
        imageUrl,
        promptUsed: input.promptUsed,
        provider: "chatgpt-demo",
        generationMode: "chatgpt-demo",
        guidanceType: "Skill-guided generation",
        identityStrength: input.identityStrength,
      },
    ],
  };
}

export async function generateWithReplicate(
  input: GenerateAvatarImageInput,
): Promise<AvatarGenerationResponse> {
  const prediction = await createReplicatePrediction({
    model: process.env.REPLICATE_MODEL,
    mode: "text-to-image",
    input: {
      prompt: input.promptUsed,
      num_outputs: input.imageCount,
    },
  });

  if (!prediction) {
    debugLog("Mock fallback triggered", {
      reason: "Replicate text-to-image is not fully configured",
    });
    return generateWithMock(input);
  }

  const imageUrls = extractImageUrls(prediction.output).slice(0, 4);

  if (imageUrls.length === 0) {
    debugLog("Mock fallback triggered", {
      reason: "Replicate output contained no image URLs",
      outputShape: getOutputShape(prediction.output),
    });
    throw new Error("Replicate did not return image URLs.");
  }

  return {
    provider: "replicate",
    promptUsed: input.promptUsed,
    results: imageUrls.map((imageUrl, index) => ({
      id: prediction.id
        ? `replicate-${prediction.id}-${index + 1}`
        : `replicate-avatar-${index + 1}`,
      title: `Identity Frame ${index + 1}`,
      styleName: input.styleName,
      description:
        "A text-guided provider avatar frame created from the AvatarMuse prompt.",
      imageUrl,
      promptUsed: input.promptUsed,
      provider: "replicate",
      generationMode: "text-to-image",
      guidanceType: "Text-guided provider generation",
      identityStrength: input.identityStrength,
    })),
  };
}

export async function generateWithReplicateImage(
  input: GenerateAvatarImageInput,
): Promise<AvatarGenerationResponse> {
  if (!input.sourceImageDataUrl) {
    return generateWithReplicate(input);
  }

  // Different image-capable Replicate models may call this field "image",
  // "input_image", or "image_url". Adjust replicateImageInputKey above when
  // switching models.
  const predictionInput: ReplicatePredictionInput = {
    prompt: input.promptUsed,
    [replicateImageInputKey]: input.sourceImageDataUrl,
    aspect_ratio: "1:1",
    output_format: "jpg",
    output_quality: 90,
  };

  const prediction = await createReplicatePrediction({
    model: process.env.REPLICATE_IMAGE_MODEL,
    mode: "image-to-image",
    input: predictionInput,
  });

  if (!prediction) {
    debugLog("Replicate image model unavailable; trying text-to-image", {
      reason: "REPLICATE_IMAGE_MODEL is not configured",
    });
    return generateWithReplicate(input);
  }

  const imageUrls = extractImageUrls(prediction.output).slice(0, 4);

  if (imageUrls.length === 0) {
    debugLog("Mock fallback triggered", {
      reason: "Replicate image output contained no image URLs",
      outputShape: getOutputShape(prediction.output),
    });
    throw new Error("Replicate image prediction did not return image URLs.");
  }

  return {
    provider: "replicate",
    promptUsed: input.promptUsed,
    results: imageUrls.map((imageUrl, index) => ({
      id: prediction.id
        ? `replicate-image-${prediction.id}-${index + 1}`
        : `replicate-image-avatar-${index + 1}`,
      title: `Identity Frame ${index + 1}`,
      styleName: input.styleName,
      description:
        "A source-guided provider avatar frame created from the selected source photo and AvatarMuse prompt.",
      imageUrl,
      promptUsed: input.promptUsed,
      provider: "replicate",
      generationMode: "image-to-image",
      guidanceType: "Source-guided provider generation",
      identityStrength: input.identityStrength,
    })),
  };
}

export async function generateWithReplicateIdentityModel(
  input: GenerateAvatarImageInput,
): Promise<AvatarGenerationResponse> {
  if (!input.sourceImageDataUrl) {
    return generateWithReplicate(input);
  }

  const imageMode = getReplicateImageMode();
  const identityModel = process.env.REPLICATE_IDENTITY_MODEL;
  const presetName = getIdentityPresetName(imageMode, identityModel);
  const preset = IDENTITY_MODEL_PRESETS[presetName];
  const identityPrompt = buildIdentityPreservingPrompt(input);
  const isGrandlineInstantId = identityModel === "grandlineai/instant-id-artistic";

  // Identity-preserving Replicate models are not schema-uniform. These common
  // keys are intentionally conservative for grandlineai/instant-id-artistic.
  // Other InstantID, IP-Adapter FaceID, PuLID, and face-to-many models may
  // require the preset map above after checking the model page.
  const predictionInput: ReplicatePredictionInput = isGrandlineInstantId
    ? {
        prompt: identityPrompt,
        negative_prompt: identityNegativePrompt,
        image: input.sourceImageDataUrl,
        width: 1024,
        height: 1024,
        num_outputs: 1,
      }
    : {
        [preset.promptKey]: identityPrompt,
        [preset.imageKey]: input.sourceImageDataUrl,
        negative_prompt: identityNegativePrompt,
        identity_strength: getIdentityStrengthValue(input.identityStrength),
        guidance_scale: 7.5,
        num_outputs: 1,
        output_format: "jpg",
      };

  debugLog("Replicate identity model configuration", {
    REPLICATE_IMAGE_MODE: imageMode,
    REPLICATE_IDENTITY_MODEL: identityModel ?? "",
    hasReplicateIdentityModel: Boolean(identityModel),
    selectedIdentityPreset: presetName,
    payloadKeys: Object.keys(predictionInput),
  });

  if (!process.env.REPLICATE_API_TOKEN || !identityModel) {
    debugLog("Replicate identity model unavailable; trying generic image model", {
      reason: !process.env.REPLICATE_API_TOKEN
        ? "Missing REPLICATE_API_TOKEN"
        : "REPLICATE_IDENTITY_MODEL is not configured",
      REPLICATE_IMAGE_MODE: imageMode,
      selectedIdentityPreset: presetName,
    });
    return generateWithReplicateImage(input);
  }

  let output: unknown;

  try {
    output = await replicate.run(identityModel as `${string}/${string}`, {
      input: predictionInput,
    });
  } catch (error) {
    debugLog("Replicate identity model run failed", {
      REPLICATE_IMAGE_MODE: imageMode,
      REPLICATE_IDENTITY_MODEL: identityModel,
      selectedIdentityPreset: presetName,
      errorMessage:
        error instanceof Error ? error.message : "Unknown replicate.run error",
    });
    throw error;
  }

  debugLog("Replicate identity model output shape", {
    REPLICATE_IMAGE_MODE: imageMode,
    REPLICATE_IDENTITY_MODEL: identityModel,
    selectedIdentityPreset: presetName,
    outputShape: getOutputShape(output),
  });

  const imageUrls = extractImageUrls(output).slice(0, 4);

  if (imageUrls.length === 0) {
    debugLog("Mock fallback triggered", {
      reason: "Replicate identity output contained no image URLs",
      outputShape: getOutputShape(output),
    });
    throw new Error("Replicate identity prediction did not return image URLs.");
  }

  return {
    provider: "replicate",
    promptUsed: identityPrompt,
    results: imageUrls.map((imageUrl, index) => ({
      id: `replicate-identity-avatar-${index + 1}`,
      title: `Identity Frame ${index + 1}`,
      styleName: input.styleName,
      description:
        "An identity-preserving provider avatar frame created from the selected source photo and AvatarMuse prompt.",
      imageUrl,
      promptUsed: identityPrompt,
      provider: "replicate",
      generationMode: "identity-preserving",
      guidanceType: "Identity-preserving provider generation",
      identityStrength: input.identityStrength,
    })),
  };
}

export async function generateAvatarImage(
  input: GenerateAvatarImageInput,
): Promise<AvatarGenerationResponse> {
  const provider = getConfiguredProvider();

  if (provider === "openai") {
    try {
      return await generateWithOpenAIImage(input);
    } catch (error) {
      debugLog("Mock fallback triggered", {
        reason:
          error instanceof Error
            ? error.message
            : "Unknown OpenAI image generation error",
        IMAGE_PROVIDER: process.env.IMAGE_PROVIDER ?? "",
      });

      if (
        error instanceof OpenAIOrganizationVerificationError &&
        process.env.DEMO_RESULT_MODE === "local"
      ) {
        const demoResult = await generateWithLocalDemoResult(input);

        if (demoResult) {
          return {
            ...demoResult,
            warning:
              "GPT Image 2 API requires organization verification. Showing a manually generated ChatGPT Images demo result.",
          };
        }
      }

      const fallback = await generateWithMock(input);

      return {
        ...fallback,
        warning:
          error instanceof OpenAIOrganizationVerificationError
            ? "GPT Image 2 API requires organization verification. Copy the skill prompt below and test it manually in ChatGPT Images."
            : "OpenAI image generation was unavailable, so AvatarMuse returned safe mock results instead.",
      };
    }
  }

  if (provider !== "replicate") {
    debugLog("Mock fallback triggered", {
      reason: "IMAGE_PROVIDER is mock or not configured",
      IMAGE_PROVIDER: process.env.IMAGE_PROVIDER ?? "",
      AI_PROVIDER: process.env.AI_PROVIDER ?? "",
    });
    return generateWithMock(input);
  }

  try {
    if (input.sourceImageDataUrl) {
      const imageMode = getReplicateImageMode();
      const shouldUseIdentityModel =
        (imageMode === "faceid" ||
          imageMode === "pulid" ||
          imageMode === "face-to-many") &&
        Boolean(process.env.REPLICATE_IDENTITY_MODEL);

      debugLog("Replicate source image routing", {
        REPLICATE_IMAGE_MODE: imageMode,
        hasReplicateIdentityModel: Boolean(process.env.REPLICATE_IDENTITY_MODEL),
        hasReplicateImageModel: Boolean(process.env.REPLICATE_IMAGE_MODEL),
        route: shouldUseIdentityModel
          ? "identity-preserving"
          : process.env.REPLICATE_IMAGE_MODEL
            ? "image-to-image"
            : "text-to-image",
      });

      if (shouldUseIdentityModel) {
        return await generateWithReplicateIdentityModel(input);
      }

      return await generateWithReplicateImage(input);
    }

    return await generateWithReplicate(input);
  } catch (error) {
    debugLog("Mock fallback triggered", {
      reason:
        error instanceof Error
          ? error.message
          : "Unknown Replicate generation error",
    });
    const fallback = await generateWithMock(input);

    return {
      ...fallback,
      warning:
        "Replicate generation was unavailable, so AvatarMuse returned safe mock results instead.",
    };
  }
}
