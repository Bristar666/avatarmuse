"use client";

type PromptComposerProps = {
  value: string;
  onChange: (value: string) => void;
};

export function PromptComposer({ value, onChange }: PromptComposerProps) {
  const maxLength = 1200;

  return (
    <section className="glass-panel bg-white/[0.025] p-3.5 sm:p-4">
      <label htmlFor="character-direction">
        <span className="text-xs font-medium uppercase tracking-[0.12em] text-amber-100/80">
          Creative direction
        </span>
        <span className="mt-2 block text-xl font-semibold leading-tight text-white">
          Art director note
        </span>
      </label>
      <textarea
        id="character-direction"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        maxLength={maxLength}
        rows={5}
        placeholder="Make me look like a quiet cyberpunk strategist with elegant silver details and cinematic lighting."
        className="glass-input mt-4 min-h-32 w-full resize-y bg-black/18 p-3.5 text-base leading-7 text-zinc-100 outline-none placeholder:text-zinc-400/80 focus:border-cyan-100/60"
      />
      <div className="mt-3 flex flex-col gap-2 text-sm leading-6 text-zinc-400 sm:flex-row sm:items-start sm:justify-between">
        <p className="max-w-xl">
          Describe mood, outfit, world, personality, lighting, or any details
          you want the avatar to carry.
        </p>
        <p className="shrink-0 text-zinc-500">
          {value.length}/{maxLength}
        </p>
      </div>
    </section>
  );
}
