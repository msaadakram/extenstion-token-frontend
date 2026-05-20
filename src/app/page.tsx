export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <main className="flex flex-col items-center text-center max-w-lg">
        {/* Logo / Brand */}
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="h-10 w-10 text-white"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>

        <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Earn Credits for{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            UCP Live Grade
          </span>
        </h1>

        <p className="mb-8 text-lg leading-relaxed text-slate-300">
          Support the extension and earn free credits to unlock premium features.
          Share your unique link with friends — when they visit, you both earn!
        </p>

        {/* How It Works */}
        <div className="mb-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-700/50 bg-slate-800/40 p-5 backdrop-blur">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400">
              1
            </div>
            <h3 className="mb-2 font-semibold">Generate Link</h3>
            <p className="text-sm text-slate-400">
              Click &quot;Earn Credits&quot; in the extension popup
            </p>
          </div>

          <div className="rounded-xl border border-slate-700/50 bg-slate-800/40 p-5 backdrop-blur">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400">
              2
            </div>
            <h3 className="mb-2 font-semibold">Share</h3>
            <p className="text-sm text-slate-400">
              Send your unique link to classmates
            </p>
          </div>

          <div className="rounded-xl border border-slate-700/50 bg-slate-800/40 p-5 backdrop-blur">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400">
              3
            </div>
            <h3 className="mb-2 font-semibold">Earn</h3>
            <p className="text-sm text-slate-400">
              Get 5 free credits when they visit
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-sm text-slate-500">
            Have a link? Visit it to claim your credits.
          </p>
        </div>
      </main>

      <footer className="mt-16 pb-8 text-center text-xs text-slate-600">
        UCP Live Grade Extension &middot; Built with Next.js
      </footer>
    </div>
  );
}
