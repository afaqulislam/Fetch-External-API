import Link from "next/link";
import { AmbientBackground, Grain } from "@/components/ambient-background";

const FLOW_STEPS = [
  {
    number: "01",
    title: "Your browser",
    description: "One click opens the feed and starts the request.",
  },
  {
    number: "02",
    title: "Route handler",
    description:
      "The server fetches the posts, caches them for five minutes, and returns clean data.",
  },
  {
    number: "03",
    title: "The feed",
    description:
      "Posts land in a searchable grid with loading, error, and empty states.",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-[#050507] text-white">
      <AmbientBackground />
      <Grain />

      <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-6xl flex-col justify-center px-5 py-20 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-400/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.28em] text-purple-300">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400 shadow-[0_0_12px_2px_rgba(192,132,252,0.8)]" />
              External API · Next.js
            </span>

            <h1 className="mt-7 text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Fetch data
              <span className="block bg-gradient-to-r from-violet-300 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                that feels alive.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-purple-100/50 sm:text-lg">
              A focused demo that streams posts through a Next.js route handler
              and renders them with fluid states, instant search, and refined
              motion.
            </p>

            <Link
              href="/fetch-posts"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-purple-500 py-2 pl-6 pr-2 text-sm font-semibold text-white transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-purple-400 hover:shadow-[0_0_40px_-8px_rgba(168,85,247,0.9)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507] active:scale-[0.98]"
            >
              <span>Explore the posts</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:scale-105">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </Link>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: "160ms" }}>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-purple-400/60" />
              <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-purple-300/60">
                Request flow
              </span>
            </div>

            <ol className="relative mt-8 space-y-8 pl-8 before:absolute before:bottom-3 before:left-[5px] before:top-2 before:w-px before:bg-gradient-to-b before:from-purple-400/60 before:via-purple-400/25 before:to-transparent before:content-['']">
              {FLOW_STEPS.map((step) => (
                <li key={step.number} className="group relative">
                  <span className="absolute -left-8 top-1 h-[11px] w-[11px] rounded-full border border-purple-400/60 bg-[#050507] shadow-[0_0_14px_2px_rgba(168,85,247,0.45)] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-125" />
                  <div className="font-mono text-[10px] tracking-[0.22em] text-purple-300/40">
                    {step.number}
                  </div>
                  <h2 className="mt-1 text-base font-medium text-white/90 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:text-purple-200">
                    {step.title}
                  </h2>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-purple-100/45">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </main>
  );
}
