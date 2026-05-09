"use client";

import { useEffect, useRef, useState } from "react";

import { GenerationPreview } from "@/components/GenerationPreview";
import { PromptComposer } from "@/components/PromptComposer";
import { ResultGrid } from "@/components/ResultGrid";
import { StyleSelector } from "@/components/StyleSelector";
import { UploadPanel, type UploadedImage } from "@/components/UploadPanel";
import type { AvatarGenerationResult } from "@/lib/ai";
import type { IdentityStrength } from "@/lib/prompts";
import { avatarStyles } from "@/lib/mock-data";

type GenerateImageResponse =
  | {
      success: true;
      provider: "chatgpt-demo" | "mock" | "openai" | "replicate";
      results: AvatarGenerationResult[];
      promptUsed: string;
      warning?: string;
    }
  | {
      success: false;
      error: string;
    };

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
        return;
      }

      reject(new Error("Could not read source image."));
    };
    reader.onerror = () => reject(new Error("Could not read source image."));
    reader.readAsDataURL(file);
  });
}

export function CreateStudio() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [selectedStyleName, setSelectedStyleName] = useState("");
  const [prompt, setPrompt] = useState("");
  const [identityStrength, setIdentityStrength] =
    useState<IdentityStrength>("high");
  const [warning, setWarning] = useState("");
  const [resultWarning, setResultWarning] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<AvatarGenerationResult[]>([]);
  const imagesRef = useRef<UploadedImage[]>([]);
  const resultProvider = results[0]?.provider ?? "mock";
  const hasProviderImage = results.some((result) => Boolean(result.imageUrl));
  const resultStatus =
    resultProvider === "chatgpt-demo"
      ? "Skill-guided avatar frame is ready below."
      : resultProvider === "openai" && hasProviderImage
      ? "Skill-guided GPT Image 2 results are ready below. Source photo may be sent to the configured provider."
      : resultProvider === "replicate" && hasProviderImage
      ? "Provider results are ready below. Source photo may be sent to the configured provider."
      : "Preview avatar frames are ready below.";

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(() => {
    return () => {
      imagesRef.current.forEach((image) =>
        URL.revokeObjectURL(image.previewUrl),
      );
    };
  }, []);

  async function handleGenerate() {
    if (images.length === 0) {
      setWarning("Add at least one source image before generating an avatar series.");
      setResultWarning("");
      return;
    }

    if (!selectedStyleName) {
      setWarning("Choose one identity style before generating an avatar series.");
      setResultWarning("");
      return;
    }

    setWarning("");
    setResultWarning("");
    setResults([]);
    setIsGenerating(true);

    try {
      // Privacy note: this step sends only the first selected source photo to
      // the local API route. The backend decides whether a configured provider
      // receives that data URL; multi-image fusion is intentionally not enabled.
      const sourceImageDataUrl = images[0]
        ? await readFileAsDataUrl(images[0].file)
        : undefined;
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          styleName: selectedStyleName,
          userPrompt: prompt,
          imageCount: images.length,
          sourceImageDataUrl,
          identityStrength,
        }),
      });
      const payload = (await response.json()) as GenerateImageResponse;

      if (!response.ok || !payload.success) {
        setWarning(
          payload.success
            ? "AvatarMuse could not prepare the generation results. Please try again."
            : payload.error,
        );
        setResults([]);
        setResultWarning("");
        return;
      }

      setResults(payload.results);
      setResultWarning(payload.warning ?? "");
    } catch {
      setWarning(
        "The generation route did not respond. Please try again in a moment.",
      );
      setResults([]);
      setResultWarning("");
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-[90rem] px-4 pb-9 pt-4 sm:px-6 lg:px-8 lg:pb-10 lg:pt-5">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-start">
        <div className="space-y-4 lg:sticky lg:top-20">
          <UploadPanel
            images={images}
            onImagesChange={(nextImages) => {
              setImages(nextImages);
              setWarning("");
              setResultWarning("");
            }}
          />
          <PromptComposer value={prompt} onChange={setPrompt} />
        </div>

        <div className="space-y-4">
          <StyleSelector
            styles={avatarStyles}
            selectedStyleName={selectedStyleName}
            onSelectStyle={(styleName) => {
              setSelectedStyleName(styleName);
              setWarning("");
              setResultWarning("");
            }}
          />
          <GenerationPreview
            imageCount={images.length}
            selectedStyleName={selectedStyleName}
            prompt={prompt}
            isGenerating={isGenerating}
            warning={warning}
            hasResults={results.length > 0}
            resultStatus={resultStatus}
            usesSingleSourcePhoto={images.length > 0}
            identityStrength={identityStrength}
            onIdentityStrengthChange={setIdentityStrength}
            onGenerate={handleGenerate}
          />
        </div>
      </div>

      <div className="mt-4">
        <ResultGrid
          results={results}
          styleName={selectedStyleName}
          direction={prompt}
          warning={resultWarning}
        />
      </div>
    </section>
  );
}
