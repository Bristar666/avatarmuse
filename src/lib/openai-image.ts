import type {
  AvatarGenerationResponse,
  GenerateAvatarImageInput,
} from "@/lib/ai";

const openAIImageGenerationUrl = "https://api.openai.com/v1/images/generations";
const openAIImageEditUrl = "https://api.openai.com/v1/images/edits";

export class OpenAIOrganizationVerificationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OpenAIOrganizationVerificationError";
  }
}

function isDevelopment() {
  return process.env.NODE_ENV === "development";
}

function debugLog(message: string, details?: Record<string, unknown>) {
  if (!isDevelopment()) {
    return;
  }

  if (details) {
    console.log(`[AvatarMuse OpenAI Image] ${message}`, details);
    return;
  }

  console.log(`[AvatarMuse OpenAI Image] ${message}`);
}

function dataUrlToFile(dataUrl: string) {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);

  if (!match) {
    throw new Error("Invalid source image data URL.");
  }

  const [, mimeType, base64] = match;
  const extension = mimeType.split("/")[1] || "png";

  return new File([Buffer.from(base64, "base64")], `source-image.${extension}`, {
    type: mimeType,
  });
}

function getImageUrlsFromResponse(response: unknown) {
  if (!response || typeof response !== "object") {
    return [];
  }

  const data = "data" in response ? response.data : undefined;

  if (!Array.isArray(data)) {
    return [];
  }

  return data.flatMap((item) => {
    if (!item || typeof item !== "object") {
      return [];
    }

    if ("b64_json" in item && typeof item.b64_json === "string") {
      return [`data:image/png;base64,${item.b64_json}`];
    }

    if ("url" in item && typeof item.url === "string") {
      return [item.url];
    }

    return [];
  });
}

function getImageCount(imageCount: number) {
  return Math.min(Math.max(imageCount, 1), 4);
}

function getOpenAIErrorMessage(body: unknown) {
  if (!body || typeof body !== "object") {
    return "";
  }

  const error = "error" in body ? body.error : undefined;

  if (error && typeof error === "object" && "message" in error) {
    return typeof error.message === "string" ? error.message : "";
  }

  if ("message" in body && typeof body.message === "string") {
    return body.message;
  }

  return "";
}

function isOrganizationVerificationError(status: number, body: unknown) {
  if (status !== 403) {
    return false;
  }

  const message = getOpenAIErrorMessage(body);

  return !message || /organi[sz]ation|verification|verified|verify/i.test(message);
}

function throwOpenAIRequestError(
  status: number,
  body: unknown,
  fallbackMessage: string,
) {
  if (isOrganizationVerificationError(status, body)) {
    throw new OpenAIOrganizationVerificationError(
      getOpenAIErrorMessage(body) || fallbackMessage,
    );
  }

  throw new Error(fallbackMessage);
}

async function requestOpenAIImages(
  apiKey: string,
  payload: Record<string, unknown>,
) {
  const response = await fetch(openAIImageGenerationUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const body = (await response.json().catch(() => null)) as unknown;

  if (!response.ok) {
    debugLog("OpenAI image generation failed", {
      status: response.status,
      responseBody: body,
    });
    throwOpenAIRequestError(
      response.status,
      body,
      `OpenAI image generation failed (${response.status}).`,
    );
  }

  return body;
}

async function requestOpenAIImageEdit(
  apiKey: string,
  payload: Record<string, unknown>,
  sourceImageDataUrl: string,
  identityStrength: GenerateAvatarImageInput["identityStrength"],
) {
  const formData = new FormData();

  Object.entries(payload).forEach(([key, value]) => {
    formData.append(key, String(value));
  });
  formData.append("image", dataUrlToFile(sourceImageDataUrl));
  formData.append(
    "input_fidelity",
    identityStrength === "balanced" ? "low" : "high",
  );

  const response = await fetch(openAIImageEditUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
    body: formData,
  });

  const body = (await response.json().catch(() => null)) as unknown;

  if (!response.ok) {
    debugLog("OpenAI image edit failed", {
      status: response.status,
      responseBody: body,
    });
    throwOpenAIRequestError(
      response.status,
      body,
      `OpenAI image edit failed (${response.status}).`,
    );
  }

  return body;
}

export async function generateWithOpenAIImage(
  input: GenerateAvatarImageInput,
): Promise<AvatarGenerationResponse> {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_IMAGE_MODEL || "gpt-image-2";

  debugLog("OpenAI image configuration", {
    IMAGE_PROVIDER: process.env.IMAGE_PROVIDER ?? "",
    hasOpenAIKey: Boolean(apiKey),
    OPENAI_IMAGE_MODEL: model,
    hasSourceImage: Boolean(input.sourceImageDataUrl),
    styleName: input.styleName,
    identityStrength: input.identityStrength,
  });

  if (!apiKey) {
    throw new Error("Missing OPENAI_API_KEY.");
  }

  const n = getImageCount(input.imageCount);
  const sharedRequest: Record<string, unknown> = {
    model,
    prompt: input.promptUsed,
    n,
    size: "1024x1536",
    quality: "high",
    background: "opaque",
    output_format: "png",
  };

  const response = input.sourceImageDataUrl
    ? await requestOpenAIImageEdit(
        apiKey,
        sharedRequest,
        input.sourceImageDataUrl,
        input.identityStrength,
      )
    : await requestOpenAIImages(apiKey, sharedRequest);

  const imageUrls = getImageUrlsFromResponse(response);

  debugLog("OpenAI image output status", {
    status: imageUrls.length > 0 ? "succeeded" : "failed",
    returnedDataItems:
      response && typeof response === "object" && "data" in response
        ? Array.isArray(response.data)
          ? response.data.length
          : 0
        : 0,
  });

  if (imageUrls.length === 0) {
    throw new Error("OpenAI image generation returned no image.");
  }

  return {
    provider: "openai",
    promptUsed: input.promptUsed,
    results: imageUrls.map((imageUrl, index) => ({
      id: `openai-avatar-${Date.now()}-${index + 1}`,
      title: `Identity Frame ${index + 1}`,
      styleName: input.styleName,
      description:
        "A skill-guided GPT Image 2 avatar frame created from AvatarMuse style rules.",
      imageUrl,
      promptUsed: input.promptUsed,
      provider: "openai",
      generationMode: input.sourceImageDataUrl
        ? "image-to-image"
        : "text-to-image",
      guidanceType: "Skill-guided GPT Image 2 generation",
      identityStrength: input.identityStrength,
    })),
  };
}
