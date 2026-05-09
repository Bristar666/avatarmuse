"use client";

import { useState } from "react";

import { buildSkillImagePrompt } from "@/lib/avatar-skills";
import type { IdentityStrength } from "@/lib/prompts";

const identityStrengthOptions: Array<{
  value: IdentityStrength;
  label: string;
  description: string;
}> = [
  {
    value: "balanced",
    label: "Balanced",
    description: "More stylized, still guided by your photo.",
  },
  {
    value: "high",
    label: "High",
    description: "Preserve face structure and personal features.",
  },
  {
    value: "maximum",
    label: "Maximum",
    description: "Prioritize likeness over style changes.",
  },
];

type GenerationPreviewProps = {
  imageCount: number;
  selectedStyleName: string;
  prompt: string;
  isGenerating: boolean;
  warning: string;
  hasResults: boolean;
  resultStatus: string;
  usesSingleSourcePhoto: boolean;
  identityStrength: IdentityStrength;
  onIdentityStrengthChange: (identityStrength: IdentityStrength) => void;
  onGenerate: () => void;
};

export function GenerationPreview({
  imageCount,
  selectedStyleName,
  prompt,
  isGenerating,
  warning,
  hasResults,
  resultStatus,
  usesSingleSourcePhoto,
  identityStrength,
  onIdentityStrengthChange,
  onGenerate,
}: GenerationPreviewProps) {
  const trimmedPrompt = prompt.trim();
  const [copyStatus, setCopyStatus] = useState("");
  const canCopySkillPrompt = Boolean(selectedStyleName);

  async function handleCopySkillPrompt() {
    if (!selectedStyleName) {
      return;
    }

    const skillPrompt = buildSkillImagePrompt({
      styleName: selectedStyleName,
      userPrompt: prompt,
      identityStrength,
      hasSourceImage: usesSingleSourcePhoto,
    });

    try {
      await navigator.clipboard.writeText(skillPrompt);
      setCopyStatus("Prompt copied");
    } catch {
      setCopyStatus("Copy failed");
    }

    window.setTimeout(() => {
      setCopyStatus("");
    }, 2200);
  }

  return (
    <section className="glass-panel bg-white/[0.025] p-3.5 sm:p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-teal-100/80">
            Production brief
          </p>
          <h2 className="mt-2 text-xl font-semibold leading-tight text-white">
            Generate identity frames
          </h2>
        </div>
        <span className="glass-key shrink-0 bg-cyan-100/10 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.04em] text-cyan-50">
          Studio ready
        </span>
      </div>

      <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
        <div className="rounded-md border border-white/10 bg-black/18 p-3">
          <dt className="text-zinc-400">Source photos</dt>
          <dd className="mt-1.5 text-base font-semibold text-zinc-100">
            {imageCount} selected
          </dd>
        </div>
        <div className="rounded-md border border-white/10 bg-black/18 p-3">
          <dt className="text-zinc-400">Style</dt>
          <dd className="mt-1.5 line-clamp-1 text-base font-semibold text-zinc-100">
            {selectedStyleName || "Not selected"}
          </dd>
        </div>
        <div className="rounded-md border border-white/10 bg-black/18 p-3">
          <dt className="text-zinc-400">Direction</dt>
          <dd className="mt-1.5 line-clamp-2 text-zinc-300">
            {trimmedPrompt || "No custom direction yet"}
          </dd>
        </div>
        <div className="rounded-md border border-white/10 bg-black/18 p-3">
          <dt className="text-zinc-400">Provider note</dt>
          <dd className="mt-1.5 line-clamp-2 text-zinc-300">
            First source photo may be sent to the configured provider.
          </dd>
        </div>
      </dl>

      <div className="mt-3 rounded-md border border-white/10 bg-black/18 p-3">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-zinc-400">
              Identity strength
            </p>
            <p className="mt-1 text-sm text-zinc-300">
              {
                identityStrengthOptions.find(
                  (option) => option.value === identityStrength,
                )?.description
              }
            </p>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {identityStrengthOptions.map((option) => {
            const isSelected = identityStrength === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onIdentityStrengthChange(option.value)}
                className={`glass-key px-2 py-2 text-xs font-semibold transition ${
                  isSelected
                    ? "bg-cyan-50/20 text-white shadow-[0_0_22px_rgba(45,212,191,0.12)]"
                    : "bg-white/[0.045] text-zinc-300"
                }`}
                aria-pressed={isSelected}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {warning ? (
        <p className="glass-card mt-4 px-3.5 py-3 text-sm text-rose-100">
          {warning}
        </p>
      ) : null}

      <button
        type="button"
        onClick={onGenerate}
        disabled={isGenerating}
        className="glass-key edge-glow mt-4 flex h-12 w-full items-center justify-center gap-2 bg-[linear-gradient(135deg,#ffffff_0%,#ecfff9_34%,#9df7e8_66%,#72e7ff_100%)] px-5 text-sm font-semibold text-black focus:outline-none focus:ring-2 focus:ring-teal-200/40 disabled:cursor-not-allowed disabled:border-white/10 disabled:bg-none disabled:bg-zinc-500/70 disabled:text-zinc-950"
      >
        <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
          <path
            d="M12 3v5M12 16v5M3 12h5M16 12h5M6.8 6.8l2.2 2.2M15 15l2.2 2.2M17.2 6.8 15 9M9 15l-2.2 2.2"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </svg>
        {isGenerating ? "Composing identity frames..." : "Generate Avatar Series"}
      </button>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={handleCopySkillPrompt}
          disabled={!canCopySkillPrompt}
          className="glass-button flex min-h-10 flex-1 items-center justify-center bg-white/[0.055] px-4 py-2.5 text-sm font-semibold text-zinc-100 focus:outline-none focus:ring-2 focus:ring-teal-200/30 disabled:cursor-not-allowed disabled:text-zinc-500"
        >
          {canCopySkillPrompt ? "Copy Skill Prompt" : "Choose a style first"}
        </button>
        {copyStatus ? (
          <span className="text-center text-xs font-medium text-teal-100 sm:w-28 sm:text-left">
            {copyStatus}
          </span>
        ) : null}
      </div>

      <p className="mt-4 text-sm leading-6 text-zinc-400">
        {hasResults
          ? resultStatus
          : "Choose a style, add direction, and generate your first identity frame."}
      </p>
      <div className="mt-3 space-y-2 text-xs leading-5 text-zinc-400">
        <p>
          Each visual universe uses its own generation skill for identity,
          background, proportion, and style control.
        </p>
        <p>
          This prototype uses only the first source photo for provider
          generation.
        </p>
        {usesSingleSourcePhoto ? (
          <p>
            Provider generation may send the selected source photo to the
            configured AI provider. Use only photos you have permission to
            process.
          </p>
        ) : null}
      </div>
    </section>
  );
}
