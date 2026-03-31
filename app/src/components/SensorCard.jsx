export function SensorCard({ label, unit, value, icon, status }) {
  return (
    <div className="group rounded-2xl border border-emerald-500/20 bg-white/5 bg-gradient-to-br from-emerald-500/10 via-slate-900/40 to-slate-950/80 p-4 shadow-xl shadow-black/40 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-emerald-400/60 hover:bg-white/10">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
            {icon}
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-emerald-300/80">
              {label}
            </p>
            <p className="text-2xl font-semibold text-emerald-100">
              {value}
              <span className="ml-1 text-xs font-medium text-emerald-300/80">
                {unit}
              </span>
            </p>
          </div>
        </div>
        {status && (
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-200">
            {status}
          </span>
        )}
      </div>
    </div>
  )
}

