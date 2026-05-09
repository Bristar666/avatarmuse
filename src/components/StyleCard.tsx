import type { AvatarStyle } from "@/lib/mock-data";

type StyleCardProps = {
  style: AvatarStyle;
};

export function StyleCard({ style }: StyleCardProps) {
  return (
    <article className="glass-card group p-3.5">
      <div className={`avatar-poster poster-glass h-44 bg-gradient-to-br ${style.gradient} p-3`}>
        <div className="flex h-full items-end rounded-md border border-white/10 bg-white/[0.025] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-sm">
          <p className="text-xs font-medium uppercase text-white/70">
            {style.shortName}
          </p>
        </div>
      </div>
      <div className="pt-4">
        <h3 className="text-xl font-semibold text-white">{style.name}</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-300">
          {style.description}
        </p>
        <dl className="mt-4 grid gap-2.5 text-sm">
          <div className="flex justify-between gap-4 border-t border-white/10 pt-2.5">
            <dt className="text-zinc-400">Mood</dt>
            <dd className="text-right text-zinc-300">{style.mood}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-white/10 pt-2.5">
            <dt className="text-zinc-400">Palette</dt>
            <dd className="text-right text-zinc-300">{style.palette}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
