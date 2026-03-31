export function StatusCard({ title, message, tone }) {
  const toneClasses =
    tone === 'alert'
      ? 'border-red-500/40 bg-red-500/10 text-red-100'
      : tone === 'warning'
        ? 'border-amber-400/40 bg-amber-500/10 text-amber-100'
        : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-50'

  return (
    <div
      className={`rounded-2xl border bg-white/5 p-4 shadow-xl shadow-black/40 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/10 ${toneClasses}`}
    >
      <p className="text-xs uppercase tracking-[0.18em] text-white/70">
        Plant Status
      </p>
      <h2 className="mt-1 text-lg font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-white/80">{message}</p>
    </div>
  )
}

