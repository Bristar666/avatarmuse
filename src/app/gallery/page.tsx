import { Footer } from "@/components/Footer";
import { GalleryCard } from "@/components/GalleryCard";
import { Navbar } from "@/components/Navbar";
import { galleryItems } from "@/lib/mock-data";

export default function GalleryPage() {
  return (
    <div className="ambient-bg min-h-screen text-zinc-100">
      <Navbar />
      <main>
        <section className="soft-noise border-b border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.028)_0%,rgba(196,181,253,0.036)_55%,rgba(0,0,0,0.14)_100%)]">
          <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
            <p className="text-sm font-medium uppercase text-amber-200/80">
              Gallery
            </p>
            <div className="mt-5 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <h1 className="text-5xl font-semibold leading-none text-white sm:text-6xl">
                A cinematic wall for future avatar collections.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-zinc-300">
                Mock gallery cards stand in for generated identities. The
                structure is ready for real image assets once the product
                pipeline exists.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <GalleryCard key={item.title} item={item} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
