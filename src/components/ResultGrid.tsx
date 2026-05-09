"use client";

import { useState } from "react";

import type { AvatarGenerationResult } from "@/lib/ai";

type VideoGenerationResponse =
  | {
      success: true;
      provider: "mock" | "replicate" | "runway";
      videoUrl: string | null;
      status: "mock" | "processing" | "succeeded" | "failed";
      message?: string;
      warning?: string;
    }
  | {
      success: false;
      error: string;
    };

type ImageRefinementResponse =
  | {
      success: true;
      provider: "mock" | "openai";
      status: "mock" | "succeeded" | "failed";
      refinedImageUrl: string | null;
      message?: string;
      warning?: string;
    }
  | {
      success: false;
      error: string;
    };

type AnimationState = {
  isAnimating: boolean;
  message: string;
  videoUrl?: string | null;
  status?: "mock" | "processing" | "succeeded" | "failed";
};

type RefinementState = {
  isEnhancing: boolean;
  message: string;
  refinedImageUrl?: string | null;
  provider?: "mock" | "openai";
  status?: "mock" | "succeeded" | "failed";
};

const identityStrengthLabels = {
  balanced: "Balanced",
  high: "High",
  maximum: "Maximum",
};

type ResultGridProps = {
  results: AvatarGenerationResult[];
  styleName: string;
  direction: string;
  warning?: string;
};

function getAnimationMessage(
  isOkResponse: boolean,
  payload: VideoGenerationResponse,
) {
  if (!isOkResponse || !payload.success) {
    return payload.success
      ? "Animation could not be prepared. Please try again."
      : payload.error;
  }

  if (payload.videoUrl) {
    return payload.message || "Video animation generated.";
  }

  if (payload.status === "processing") {
    return "Video generation started. This provider may need polling.";
  }

  return payload.videoUrl ? payload.message || "Video animation generated." : "Animation preview is ready.";
}

function getRefinementMessage(
  isOkResponse: boolean,
  payload: ImageRefinementResponse,
) {
  if (!isOkResponse || !payload.success) {
    return payload.success
      ? "Enhancement could not be prepared. Please try again."
      : payload.error;
  }

  if (payload.refinedImageUrl) {
    return payload.message || "Refined version is ready.";
  }

  return "Refinement preview is ready.";
}

function isHttpImageUrl(imageUrl?: string | null) {
  return Boolean(
    imageUrl &&
      (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")),
  );
}

function getApiImageUrl(imageUrl?: string | null) {
  if (!imageUrl) {
    return "";
  }

  if (isHttpImageUrl(imageUrl)) {
    return imageUrl;
  }

  return new URL(imageUrl, window.location.origin).toString();
}

function getResultSectionLabel(provider: AvatarGenerationResult["provider"]) {
  if (provider === "chatgpt-demo") {
    return "Curated avatar result";
  }

  if (provider === "openai") {
    return "Curated GPT Image results";
  }

  if (provider === "replicate") {
    return "Curated provider results";
  }

  return "Curated avatar previews";
}

function getResultSectionDescription(
  provider: AvatarGenerationResult["provider"],
) {
  if (provider === "chatgpt-demo") {
    return "Skill-guided avatar generation is ready below.";
  }

  if (provider === "openai") {
    return "Skill-guided GPT Image 2 results are ready below. Source photos remain local unless a configured provider receives the selected source photo.";
  }

  if (provider === "replicate") {
    return "Provider results are ready below. Source photos remain local unless a configured provider receives the selected source photo.";
  }

  return "Skill-guided preview frames are ready below.";
}

function getProviderLabel(result: AvatarGenerationResult) {
  if (result.provider === "chatgpt-demo") {
    return "Skill-guided generation";
  }

  if (result.provider === "mock") {
    return "Skill-guided preview";
  }

  if (result.guidanceType) {
    return result.guidanceType;
  }

  if (result.generationMode === "image-to-image") {
    return "Source-guided provider generation";
  }

  if (result.generationMode === "text-to-image") {
    return "Text-guided provider generation";
  }

  return "Skill-guided preview";
}

export function ResultGrid({
  results,
  styleName,
  direction,
  warning,
}: ResultGridProps) {
  const [animationStates, setAnimationStates] = useState<
    Record<string, AnimationState>
  >({});
  const [refinementStates, setRefinementStates] = useState<
    Record<string, RefinementState>
  >({});
  const trimmedDirection = direction.trim();
  const directionLabel = trimmedDirection || "Studio default direction";
  const activeProvider = results[0]?.provider ?? "mock";
  const isInternalWarning =
    activeProvider === "chatgpt-demo" ||
    /manual|local demo|fallback|mock|verification|organization verification|copied prompt|api unavailable/i.test(
      warning ?? "",
    );
  const displayWarning = isInternalWarning ? "" : warning;
  const gridClass =
    results.length === 1
      ? "mt-5 grid gap-4 sm:grid-cols-1 lg:max-w-[34rem]"
      : "mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4";

  async function handleAnimate(result: AvatarGenerationResult) {
    if (!result.imageUrl) {
      return;
    }

    const refinedImageUrl = refinementStates[result.id]?.refinedImageUrl;
    const animationImageUrl = isHttpImageUrl(refinedImageUrl)
      ? refinedImageUrl
      : getApiImageUrl(result.imageUrl);

    setAnimationStates((current) => ({
      ...current,
      [result.id]: {
        isAnimating: true,
        message: "",
      },
    }));

    try {
      const response = await fetch("/api/generate-video", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageUrl: animationImageUrl,
          styleName: result.styleName || styleName,
          prompt: result.promptUsed,
        }),
      });
      const payload = (await response.json()) as VideoGenerationResponse;

      setAnimationStates((current) => ({
        ...current,
        [result.id]: {
          isAnimating: false,
          message: getAnimationMessage(response.ok, payload),
          videoUrl: payload.success ? payload.videoUrl : null,
          status: payload.success ? payload.status : "failed",
        },
      }));
    } catch {
      setAnimationStates((current) => ({
        ...current,
        [result.id]: {
          isAnimating: false,
          message: "Animation could not be prepared. Please try again.",
        },
      }));
    }
  }

  async function handleEnhance(result: AvatarGenerationResult) {
    if (!result.imageUrl) {
      return;
    }

    setRefinementStates((current) => ({
      ...current,
      [result.id]: {
        ...current[result.id],
        isEnhancing: true,
        message: "",
      },
    }));

    try {
      const imageUrl = getApiImageUrl(result.imageUrl);
      const response = await fetch("/api/refine-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          imageUrl,
          styleName: result.styleName || styleName,
          promptUsed: result.promptUsed,
        }),
      });
      const payload = (await response.json()) as ImageRefinementResponse;

      setRefinementStates((current) => ({
        ...current,
        [result.id]: {
          isEnhancing: false,
          message: getRefinementMessage(response.ok, payload),
          refinedImageUrl: payload.success ? payload.refinedImageUrl : null,
          provider: payload.success ? payload.provider : "mock",
          status: payload.success ? payload.status : "failed",
        },
      }));
    } catch {
      setRefinementStates((current) => ({
        ...current,
        [result.id]: {
          isEnhancing: false,
          message: "Enhancement could not be prepared. Please try again.",
          status: "failed",
        },
      }));
    }
  }

  if (results.length === 0) {
    return (
      <section className="glass-panel border-dashed p-5 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-zinc-400">
          Curated result wall
        </p>
        <h2 className="mt-2 text-xl font-semibold text-white">
          Identity frames will appear here.
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-400">
          Add source portraits, choose a style, and generate your first avatar
          gallery.
        </p>
      </section>
    );
  }

  return (
    <section className="glass-panel p-3.5 sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-zinc-400">
            {getResultSectionLabel(activeProvider)}
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            Generated identity frames
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-zinc-400">
          {getResultSectionDescription(activeProvider)}
        </p>
      </div>

      {displayWarning ? (
        <p className="glass-card mt-4 px-3.5 py-3 text-sm leading-6 text-amber-100">
          {displayWarning}
        </p>
      ) : null}

      <div className={gridClass}>
        {results.map((result, index) => {
          const hasProviderImage = Boolean(result.imageUrl);
          const providerLabel = getProviderLabel(result);
          const resultDescription =
            result.provider === "chatgpt-demo" || result.provider === "mock"
              ? "An identity-preserving avatar frame created with the selected visual universe."
              : result.description;
          const gradientClass =
            result.gradientClass ?? "from-zinc-700/40 via-slate-500/20 to-black";
          const identityStrengthLabel =
            identityStrengthLabels[result.identityStrength];
          const animationState = animationStates[result.id];
          const refinementState = refinementStates[result.id];
          const visibleImageUrl =
            refinementState?.refinedImageUrl || result.imageUrl;
          const isEnhanced =
            Boolean(refinementState?.refinedImageUrl) &&
            refinementState?.provider === "openai";
          const refineLabel = result.provider === "openai" ? "Refine" : "Enhance";

          return (
            <article
              key={result.id}
              className="glass-card overflow-hidden"
            >
              {hasProviderImage ? (
                <div className="poster-glass relative aspect-[4/5] bg-black/30 p-2">
                  <img
                    src={visibleImageUrl}
                    alt={
                      isEnhanced
                        ? `${result.title} enhanced avatar frame`
                        : `${result.title} generated avatar frame`
                    }
                    className="h-full w-full rounded-md border border-white/10 object-cover shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  />
                  <div className="pointer-events-none absolute inset-2 rounded-md border border-cyan-100/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]" />
                  <p className="glass-key absolute left-5 top-5 w-fit bg-black/30 px-3 py-1 text-xs uppercase text-white/85 backdrop-blur-md">
                    Frame {String(index + 1).padStart(2, "0")}
                  </p>
                  {isEnhanced ? (
                    <p className="glass-key absolute bottom-5 left-5 w-fit bg-cyan-100/15 px-3 py-1 text-xs text-cyan-50 backdrop-blur-md">
                      Enhanced with GPT Image 2
                    </p>
                  ) : null}
                </div>
              ) : (
                <div
                  className={`avatar-poster poster-glass relative aspect-[4/5] bg-gradient-to-br ${gradientClass} bg-cover bg-center p-3`}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(150deg,rgba(255,255,255,0.12)_0%,transparent_30%,rgba(0,0,0,0.1)_100%)]" />
                  <div className="absolute left-1/2 top-12 h-24 w-20 -translate-x-1/2 rounded-full border border-white/16 bg-white/10 blur-[0.5px] backdrop-blur-sm" />
                  <div className="absolute bottom-12 left-1/2 h-36 w-32 -translate-x-1/2 rounded-t-full border border-white/12 bg-white/[0.05] backdrop-blur-sm" />
                  <div className="absolute inset-x-7 top-1/2 h-px bg-white/18" />
                  <div className="absolute inset-y-7 left-1/2 w-px bg-white/10" />
                  <div className="absolute bottom-8 right-8 h-16 w-10 border-r border-t border-cyan-100/20" />
                  <div className="absolute left-8 top-8 h-14 w-9 border-b border-l border-amber-100/20" />
                  <div className="relative flex h-full flex-col justify-between rounded-md border border-white/10 bg-white/[0.018] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-sm">
                    <p className="glass-key w-fit bg-white/[0.055] px-3 py-1 text-xs uppercase text-white/75">
                      Frame {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="text-sm font-medium uppercase text-white/70">
                      Abstract avatar poster
                    </p>
                  </div>
                </div>
              )}
              <div className="p-3.5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {result.title}
                    </h3>
                    <p className="mt-1 text-sm text-teal-100/80">
                      {result.styleName || styleName}
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-end gap-2">
                    {hasProviderImage ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleEnhance(result)}
                          disabled={refinementState?.isEnhancing}
                          className="glass-button bg-violet-100/10 px-3 py-2 text-sm text-violet-50 focus:outline-none focus:ring-2 focus:ring-violet-200/30 disabled:cursor-not-allowed disabled:text-zinc-400"
                        >
                          {refinementState?.isEnhancing
                            ? `${refineLabel}...`
                            : refineLabel}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAnimate(result)}
                          disabled={animationState?.isAnimating}
                          className="glass-button bg-cyan-100/10 px-3 py-2 text-sm text-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-200/30 disabled:cursor-not-allowed disabled:text-zinc-400"
                        >
                          {animationState?.isAnimating
                            ? "Animating..."
                            : "Animate"}
                        </button>
                      </>
                    ) : null}
                    <button
                      type="button"
                      className="glass-button bg-white/[0.065] px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-teal-200/30"
                    >
                      Download
                    </button>
                  </div>
                </div>
                {refinementState?.message ? (
                  <p className="glass-card mt-3 px-3 py-2 text-xs leading-5 text-violet-100">
                    {refinementState.message}
                  </p>
                ) : null}
                {animationState?.message ? (
                  <p className="glass-card mt-3 px-3 py-2 text-xs leading-5 text-teal-100">
                    {animationState.message}
                  </p>
                ) : null}
                {animationState?.videoUrl ? (
                  <video
                    className="mt-3 aspect-video w-full rounded-md border border-white/10 bg-black/40 object-cover"
                    src={animationState.videoUrl}
                    controls
                    muted
                    loop
                    playsInline
                  />
                ) : null}
                <dl className="mt-4 grid gap-2 border-y border-white/10 py-3 text-xs text-zinc-400">
                  <div className="flex justify-between gap-3">
                    <dt>Style</dt>
                    <dd className="text-right text-zinc-300">
                      {result.styleName || styleName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Direction</dt>
                    <dd className="line-clamp-1 max-w-40 text-right text-zinc-300">
                      {directionLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Source</dt>
                    <dd className="text-right text-zinc-300">
                      {providerLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Method</dt>
                    <dd className="text-right text-zinc-300">
                      AvatarMuse style skill
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Identity strength</dt>
                    <dd className="text-right text-zinc-300">
                      {identityStrengthLabel}
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 text-sm leading-6 text-zinc-300">
                  {resultDescription}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
