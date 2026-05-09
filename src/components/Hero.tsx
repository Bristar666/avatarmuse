import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(255,255,255,0.035),transparent_38%,rgba(45,212,191,0.045)_70%,transparent)]" />
      <div className="absolute left-1/2 top-20 -z-10 h-60 w-[40rem] -translate-x-1/2 bg-[radial-gradient(ellipse,rgba(224,242,254,0.09),rgba(45,212,191,0.035)_48%,transparent_72%)] blur-3xl" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-background to-transparent" />
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase text-teal-200/80">
            AI character identity studio
          </p>
          <h1 className="mt-6 text-5xl font-semibold leading-[0.95] text-white sm:text-7xl lg:text-8xl">
            Design the avatar that feels mythic before it feels digital.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
            AvatarMuse will turn personal photos into cinematic anime personas,
            3D cartoon muses, cyber skins, fantasy identities, game heroes, and
            animated virtual selves.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/create"
              className="glass-key inline-flex h-12 items-center justify-center bg-[linear-gradient(135deg,#ffffff_0%,#d9fbf4_52%,#b7f7ff_100%)] px-6 text-sm font-semibold text-black"
            >
              Start Creating
            </Link>
            <Link
              href="/gallery"
              className="glass-button inline-flex h-12 items-center justify-center bg-white/[0.075] px-6 text-sm font-semibold text-white"
            >
              View Gallery
            </Link>
          </div>
        </div>
        <div className="relative min-h-[460px] [perspective:1100px]">
          <div className="absolute inset-8 bg-[radial-gradient(ellipse,rgba(125,211,252,0.14),rgba(196,181,253,0.06)_42%,transparent_72%)] blur-3xl" />
          <div className="glass-card absolute left-0 top-6 h-72 w-56 rotate-[-5deg] bg-gradient-to-br from-rose-200/18 via-fuchsia-300/10 to-white/5 p-3 sm:h-80 sm:w-64 [transform:rotateY(10deg)_rotateZ(-5deg)]">
            <div className="avatar-poster poster-glass h-full bg-white/[0.025]">
              <div className="absolute inset-x-6 top-7 h-px bg-white/24" />
              <div className="absolute left-1/2 top-16 h-24 w-20 -translate-x-1/2 rounded-full border border-white/16 bg-white/8" />
              <div className="absolute bottom-16 left-1/2 h-36 w-28 -translate-x-1/2 rounded-t-full border border-white/12 bg-white/[0.04]" />
              <div className="absolute inset-y-10 left-8 w-px bg-white/10" />
              <p className="absolute bottom-5 left-5 text-xs uppercase tracking-[0.14em] text-white/62">
                Anime Persona
              </p>
            </div>
          </div>
          <div className="glass-card absolute right-2 top-0 h-80 w-60 bg-gradient-to-br from-teal-200/18 via-sky-300/10 to-white/5 p-3 sm:w-72 [transform:rotateY(-10deg)_rotateZ(4deg)]">
            <div className="avatar-poster poster-glass h-full bg-white/[0.025]">
              <div className="absolute inset-x-5 top-6 h-px bg-cyan-50/28" />
              <div className="absolute left-1/2 top-16 h-24 w-20 -translate-x-1/2 rounded-full border border-cyan-50/16 bg-cyan-50/8" />
              <div className="absolute bottom-12 left-1/2 h-40 w-32 -translate-x-1/2 rounded-t-full border border-white/12 bg-white/[0.035]" />
              <div className="absolute inset-x-10 top-1/2 h-px bg-cyan-50/18" />
              <p className="absolute bottom-5 left-5 text-xs uppercase tracking-[0.14em] text-white/62">
                Cyber Skin
              </p>
            </div>
          </div>
          <div className="glass-card absolute bottom-8 left-1/2 h-72 w-64 -translate-x-1/2 bg-gradient-to-br from-amber-200/18 via-rose-300/10 to-white/5 p-3 sm:h-80 sm:w-80 [transform:translateX(-50%)_rotateX(2deg)]">
            <div className="avatar-poster poster-glass flex h-full items-end bg-white/[0.025] p-5">
              <div className="absolute inset-x-6 top-6 h-px bg-white/24" />
              <div className="absolute inset-y-10 right-8 w-px bg-white/8" />
              <div className="absolute left-1/2 top-16 h-28 w-24 -translate-x-1/2 rounded-full border border-amber-50/16 bg-amber-50/8" />
              <div className="absolute bottom-16 left-1/2 h-32 w-32 -translate-x-1/2 rounded-t-full border border-white/12 bg-white/[0.035]" />
              <p className="max-w-44 text-sm leading-6 text-zinc-200">
                Future upload and generation flow will live behind this studio
                experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
