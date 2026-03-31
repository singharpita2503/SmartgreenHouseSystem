export function HealthScore({ score }) {
  const normalized = Math.min(100, Math.max(0, score))

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-white/5 p-4 shadow-xl shadow-black/40 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-emerald-400/70 hover:bg-white/10">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-emerald-300/80">
            Health Score
          </p>
          <p className="mt-1 text-3xl font-semibold text-emerald-100">
            {normalized.toFixed(0)}
            <span className="ml-1 text-sm text-emerald-300/80">/ 100</span>
          </p>
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10 text-xl font-semibold text-emerald-200">
          {normalized.toFixed(0)}%
        </div>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-900/60">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-emerald-300 to-emerald-500 shadow-[0_0_18px_rgba(16,185,129,0.7)] transition-all duration-500"
          style={{ width: `${normalized}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-emerald-200/80">
        Live composite score calculated from temperature, humidity, and soil
        moisture.
      </p>
    </div>
  )
}

