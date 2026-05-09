import Replicate from "replicate";

export type AvatarVideoProvider = "mock" | "replicate" | "runway";
export type AvatarVideoStatus = "mock" | "processing" | "succeeded" | "failed";
export type ReplicateVideoMode =
  | "generic"
  | "kling"
  | "luma"
  | "minimax"
  | "default";

export type GenerateAvatarVideoInput = {
  imageUrl: string;
  styleName?: string;
  prompt?: string;
};

export type GenerateAvatarVideoOutput = {
  provider: AvatarVideoProvider;
  status: AvatarVideoStatus;
  videoUrl?: string | null;
  message?: string;
  warning?: string;
};

type ReplicateOutputWithUrl = {
  url: () => URL | string;
};

type VideoModelPreset = {
  imageKey: string;
};

const defaultVideoPrompt =
  "Subtle cinematic avatar animation, gentle camera movement, blinking eyes, soft moving light, high quality.";
const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });

const VIDEO_MODEL_PRESETS = {
  generic: {
    imageKey: "image",
  },
  kling: {
    imageKey: "start_image",
  },
  luma: {
    imageKey: "image",
  },
  minimax: {
    imageKey: "first_frame_image",
  },
  default: {
    imageKey: "image",
  },
} satisfies Record<ReplicateVideoMode, VideoModelPreset>;

function isDevelopment() {
  return process.env.NODE_ENV === "development";
}

function debugLog(message: string, details?: Record<string, unknown>) {
  if (!isDevelopment()) {
    return;
  }

  if (details) {
    console.log(`[AvatarMuse Video] ${message}`, details);
    return;
  }

  console.log(`[AvatarMuse Video] ${message}`);
}

function getReplicateVideoMode(): ReplicateVideoMode {
  const mode = process.env.REPLICATE_VIDEO_MODE;

  if (
    mode === "generic" ||
    mode === "kling" ||
    mode === "luma" ||
    mode === "minimax" ||
    mode === "default"
  ) {
    return mode;
  }

  return "generic";
}

function hasUrlFunction(output: object): output is ReplicateOutputWithUrl {
  return "url" in output && typeof output.url === "function";
}

function extractVideoUrls(output: unknown): string[] {
  if (typeof output === "string") {
    return output.startsWith("http") ? [output] : [];
  }

  if (output instanceof URL) {
    return [output.toString()];
  }

  if (Array.isArray(output)) {
    return output.flatMap((item) => extractVideoUrls(item));
  }

  if (output && typeof output === "object") {
    if (hasUrlFunction(output)) {
      return extractVideoUrls(output.url());
    }

    if ("output" in output) {
      return extractVideoUrls(output.output);
    }

    return Object.values(output).flatMap((value) => extractVideoUrls(value));
  }

  return [];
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

export async function generateWithMockVideo(
  _input: GenerateAvatarVideoInput,
): Promise<GenerateAvatarVideoOutput> {
  return {
    provider: "mock",
    status: "mock",
    videoUrl: null,
    message:
      "Mock animation generated. Real video provider will be connected later.",
  };
}

export async function generateWithReplicateVideo(
  input: GenerateAvatarVideoInput,
): Promise<GenerateAvatarVideoOutput> {
  const token = process.env.REPLICATE_API_TOKEN;
  const model = process.env.REPLICATE_VIDEO_MODEL;
  const videoMode = getReplicateVideoMode();
  const preset = VIDEO_MODEL_PRESETS[videoMode];

  if (!token || !model) {
    const fallback = await generateWithMockVideo(input);

    return {
      ...fallback,
      warning: !token
        ? "Missing REPLICATE_API_TOKEN, so AvatarMuse returned mock animation fallback."
        : "Missing REPLICATE_VIDEO_MODEL, so AvatarMuse returned mock animation fallback.",
    };
  }

  // Different Replicate video models may expect "image", "input_image",
  // "image_url", "start_image", or "first_frame_image". Adjust the preset map
  // after checking the selected model page.
  const replicateInput = {
    [preset.imageKey]: input.imageUrl,
    prompt: input.prompt?.trim() || defaultVideoPrompt,
    duration: 5,
  };

  debugLog("Replicate video configuration", {
    VIDEO_PROVIDER: process.env.VIDEO_PROVIDER ?? "",
    hasReplicateToken: Boolean(token),
    REPLICATE_VIDEO_MODEL: model,
    REPLICATE_VIDEO_MODE: videoMode,
    inputKeys: Object.keys(replicateInput),
  });

  const output = await replicate.run(model as `${string}/${string}`, {
    input: replicateInput,
  });

  debugLog("Replicate video output shape", {
    outputShape: getOutputShape(output),
  });

  const videoUrls = extractVideoUrls(output);

  if (videoUrls[0]) {
    return {
      provider: "replicate",
      status: "succeeded",
      videoUrl: videoUrls[0],
      message: "Video animation generated.",
    };
  }

  return {
    provider: "replicate",
    status: "processing",
    videoUrl: null,
    message: "Video generation started. This provider may need polling.",
  };
}

export async function generateAvatarVideo(
  input: GenerateAvatarVideoInput,
): Promise<GenerateAvatarVideoOutput> {
  if (process.env.VIDEO_PROVIDER === "replicate") {
    try {
      return await generateWithReplicateVideo(input);
    } catch (error) {
      debugLog("Replicate video generation failed", {
        VIDEO_PROVIDER: process.env.VIDEO_PROVIDER ?? "",
        REPLICATE_VIDEO_MODEL: process.env.REPLICATE_VIDEO_MODEL ?? "",
        REPLICATE_VIDEO_MODE: process.env.REPLICATE_VIDEO_MODE ?? "",
        errorMessage:
          error instanceof Error
            ? error.message
            : "Unknown Replicate video error",
      });

      const fallback = await generateWithMockVideo(input);

      return {
        ...fallback,
        warning:
          "Replicate video generation was unavailable, so AvatarMuse returned mock animation fallback.",
      };
    }
  }

  if (process.env.VIDEO_PROVIDER === "runway") {
    return {
      ...(await generateWithMockVideo(input)),
      warning:
        "Runway video generation is not connected yet, so AvatarMuse returned mock animation fallback.",
    };
  }

  return generateWithMockVideo(input);
}
