import { generateAvatarVideo } from "@/lib/video";

type GenerateVideoRequestBody = {
  imageUrl?: unknown;
  styleName?: unknown;
  prompt?: unknown;
};

function errorResponse(message: string, status = 400) {
  return Response.json({ success: false, error: message }, { status });
}

function isHttpUrl(value: string) {
  try {
    const url = new URL(value);

    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  let body: GenerateVideoRequestBody;

  try {
    body = await request.json();
  } catch {
    return errorResponse("Invalid request body. Please send valid JSON.");
  }

  const imageUrl =
    typeof body.imageUrl === "string" ? body.imageUrl.trim() : "";
  const styleName =
    typeof body.styleName === "string" ? body.styleName.trim() : undefined;
  const prompt =
    typeof body.prompt === "string" ? body.prompt.trim() : undefined;

  if (!imageUrl) {
    return errorResponse("Please provide an avatar image to animate.");
  }

  if (!isHttpUrl(imageUrl)) {
    return errorResponse("Please provide a valid http or https image URL.");
  }

  try {
    const video = await generateAvatarVideo({
      imageUrl,
      styleName,
      prompt,
    });

    return Response.json({
      success: true,
      provider: video.provider,
      videoUrl: video.videoUrl ?? null,
      status: video.status,
      message: video.message,
      warning: video.warning,
    });
  } catch {
    return Response.json({
      success: true,
      provider: "mock",
      videoUrl: null,
      status: "mock",
      message:
        "Mock animation generated. Real video provider will be connected later.",
      warning:
        "Video generation was unavailable, so AvatarMuse returned mock animation fallback.",
    });
  }
}
