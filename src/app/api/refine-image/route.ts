import { NextResponse } from "next/server";

import { refineAvatarImage } from "@/lib/refine-image";

export const runtime = "nodejs";

type RefineImageRequestBody = {
  imageUrl?: unknown;
  styleName?: unknown;
  promptUsed?: unknown;
  refinementIntent?: unknown;
};

function isValidHttpUrl(value: string) {
  try {
    const url = new URL(value);

    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function optionalString(value: unknown, maxLength: number) {
  if (value === undefined || value === null) {
    return undefined;
  }

  if (typeof value !== "string") {
    return null;
  }

  return value.slice(0, maxLength);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RefineImageRequestBody;

    if (typeof body.imageUrl !== "string" || !body.imageUrl.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: "A valid image URL is required for enhancement.",
        },
        { status: 400 },
      );
    }

    const imageUrl = body.imageUrl.trim();

    if (!isValidHttpUrl(imageUrl)) {
      return NextResponse.json(
        {
          success: false,
          error: "Enhancement requires an http or https image URL.",
        },
        { status: 400 },
      );
    }

    const styleName = optionalString(body.styleName, 120);
    const promptUsed = optionalString(body.promptUsed, 8_000);
    const refinementIntent = optionalString(body.refinementIntent, 1_500);

    if (
      styleName === null ||
      promptUsed === null ||
      refinementIntent === null
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Enhancement fields must be text values.",
        },
        { status: 400 },
      );
    }

    const result = await refineAvatarImage({
      imageUrl,
      styleName,
      promptUsed,
      refinementIntent,
    });

    return NextResponse.json({
      success: true,
      provider: result.provider,
      status: result.status,
      refinedImageUrl: result.refinedImageUrl ?? null,
      message: result.message,
      warning: result.warning,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "AvatarMuse could not prepare image enhancement.",
      },
      { status: 500 },
    );
  }
}
