import { CreateStudio } from "@/components/CreateStudio";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const workflowBadges = [
  {
    label: "Upload",
    text: "Source portrait",
    icon: "upload",
  },
  {
    label: "Style",
    text: "Choose a universe",
    icon: "spark",
  },
  {
    label: "Identity",
    text: "Preserve likeness",
    icon: "scan",
  },
  {
    label: "Generate",
    text: "Create frames",
    icon: "wand",
  },
  {
    label: "Animate",
    text: "Bring it to life",
    icon: "play",
  },
];

export default function CreatePage() {
  return (
    <div className="ambient-bg min-h-screen text-zinc-100">
      <Navbar />
      <main>
        <section className="soft-noise relative overflow-hidden bg-[linear-gradient(135deg,rgba(255,255,255,0.018)_0%,rgba(20,184,166,0.026)_46%,rgba(196,181,253,0.028)_100%)]">
          <div className="mx-auto grid w-full max-w-[90rem] gap-6 px-4 pb-3 pt-7 sm:px-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(34rem,1fr)] lg:items-end lg:px-8 lg:pb-4 lg:pt-8">
            <div className="max-w-3xl">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-violet-100/70">
                AvatarMuse creation studio
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.03] text-white sm:text-5xl lg:text-[3.45rem]">
                Create your avatar universe.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-300 sm:text-base sm:leading-7">
                Upload a source portrait, choose a visual direction, and
                generate identity-preserving avatar frames.
              </p>
            </div>

            <aside
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:items-end"
              aria-label="Creation workflow"
            >
              {workflowBadges.map((badge, index) => (
                <div
                  key={badge.label}
                  className={`glass-card group min-h-28 overflow-hidden p-3 ${
                    index % 2 === 1 ? "lg:-translate-y-3" : ""
                  }`}
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_15%,rgba(196,181,253,0.16),transparent_5rem),radial-gradient(circle_at_85%_90%,rgba(45,212,191,0.12),transparent_5rem)] opacity-80 transition group-hover:opacity-100" />
                  <div className="relative z-10 flex h-full flex-col justify-between gap-5">
                    <span className="glass-key flex size-10 items-center justify-center bg-white/[0.065] text-violet-50 shadow-[0_0_24px_rgba(196,181,253,0.13)] transition group-hover:text-cyan-50">
                      <WorkflowIcon icon={badge.icon} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {badge.label}
                      </p>
                      <p className="mt-1 text-xs leading-4 text-zinc-400">
                        {badge.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </aside>
          </div>
        </section>

        <CreateStudio />
      </main>
      <Footer />
    </div>
  );
}

function WorkflowIcon({ icon }: { icon: string }) {
  if (icon === "upload") {
    return (
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
        <path
          d="M12 16V5M7.5 9.5 12 5l4.5 4.5M5 18.5h14"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.9"
        />
      </svg>
    );
  }

  if (icon === "spark") {
    return (
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
        <path
          d="M12 3v5M12 16v5M3 12h5M16 12h5M6.8 6.8l2.2 2.2M15 15l2.2 2.2M17.2 6.8 15 9M9 15l-2.2 2.2"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
      </svg>
    );
  }

  if (icon === "scan") {
    return (
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
        <path
          d="M7 4H5.5A1.5 1.5 0 0 0 4 5.5V7M17 4h1.5A1.5 1.5 0 0 1 20 5.5V7M7 20H5.5A1.5 1.5 0 0 1 4 18.5V17M17 20h1.5a1.5 1.5 0 0 0 1.5-1.5V17M8.5 15.5c.9-1.2 2-1.8 3.5-1.8s2.6.6 3.5 1.8M9.5 10a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.7"
        />
      </svg>
    );
  }

  if (icon === "wand") {
    return (
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
        <path
          d="m5 19 9.5-9.5M13 4l.6 1.8L15.5 6l-1.9.2L13 8l-.6-1.8L10.5 6l1.9-.2L13 4ZM18 12l.5 1.4 1.5.6-1.5.6L18 16l-.5-1.4-1.5-.6 1.5-.6L18 12ZM7 5l.4 1.2 1.1.3-1.1.5L7 8l-.4-1-1.1-.5 1.1-.3L7 5Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        d="M9 7.5v9l7-4.5-7-4.5Z"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.9"
      />
      <path
        d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}
