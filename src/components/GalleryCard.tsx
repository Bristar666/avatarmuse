import type { GalleryItem } from "@/lib/mock-data";

type GalleryCardProps = {
  item: GalleryItem;
};

export function GalleryCard({ item }: GalleryCardProps) {
  return (
    <article className="glass-card overflow-hidden">
      <div className={`avatar-poster poster-glass aspect-[4/5] bg-gradient-to-br ${item.gradient} p-3`}>
        <div className="flex h-full flex-col justify-between rounded-md border border-white/10 bg-white/[0.025] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-sm">
          <span className="glass-key w-fit bg-white/[0.06] px-3 py-1 text-xs uppercase text-white/70">
            {item.style}
          </span>
          <div>
            <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-200">
              {item.prompt}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
