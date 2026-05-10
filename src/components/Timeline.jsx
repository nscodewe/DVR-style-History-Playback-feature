function clamp01(n) {
  if (Number.isNaN(n)) return 0
  if (n < 0) return 0
  if (n > 1) return 1
  return n
}

function Timeline({ clips, currentIndex, onSelect, playback }) {
  const clipProgress =
    playback?.duration > 0 ? clamp01((playback?.currentTime ?? 0) / playback.duration) : 0
  const overallProgress =
    clips?.length > 0 ? clamp01((currentIndex + clipProgress) / clips.length) : 0

  return (
    <div className="rounded-3xl border border-white/6 bg-zinc-950/75 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:p-4">
      <div className="mb-3 flex items-center justify-between gap-3 text-xs text-zinc-400">
        <div>
          <div className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Timeline</div>
          <div className="mt-1 text-sm font-medium text-zinc-200 tabular-nums">
            {clips?.[currentIndex]?.start} - {clips?.[currentIndex]?.end}
          </div>
        </div>

        <div className="rounded-full border border-white/6 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-blue-200/80">
          Clip browser
        </div>
      </div>

      <div className="overflow-x-auto pb-2 -mx-2 px-2">
        <div className="min-w-max md:min-w-0">
          <div className="relative w-full py-2">
            <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-zinc-800/90 shadow-inner" />

            <div
              className="absolute top-0 bottom-0 z-20 pointer-events-none transition-[left] duration-300 ease-out"
              style={{ left: `${overallProgress * 100}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2">
                <div className="h-7 w-[2px] bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.9)]" />
                <div className="mt-1.5 h-2.5 w-2.5 -translate-x-[3px] rounded-full bg-blue-400 shadow-[0_0_18px_rgba(96,165,250,0.9)]" />
              </div>
            </div>

            <div className="relative z-10 flex gap-2.5">
              {clips.map((clip, index) => {
                const isActive = currentIndex === index
                return (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => onSelect(index)}
                    className={[
                      "group relative flex-1 min-w-[152px] overflow-hidden rounded-2xl border",
                      "h-16 transition-all duration-200 ease-out",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
                      isActive
                        ? "border-blue-400/50 bg-gradient-to-br from-blue-500/20 via-blue-500/10 to-cyan-500/10 shadow-[0_0_0_1px_rgba(96,165,250,0.15),0_0_26px_rgba(37,99,235,0.22)]"
                        : "border-zinc-800 bg-zinc-900/90 hover:-translate-y-0.5 hover:border-zinc-600 hover:bg-zinc-800/90",
                    ].join(" ")}
                    aria-current={isActive ? 'true' : 'false'}
                  >
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/5 to-transparent" />

                    <div className="relative flex h-full w-full flex-col justify-center px-3 py-2">
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className={[
                            "text-sm font-semibold tabular-nums tracking-tight",
                            isActive ? "text-blue-100" : "text-zinc-100",
                          ].join(" ")}
                        >
                          {clip.start}
                        </div>
                        <div className="text-[11px] font-medium tabular-nums text-zinc-400">
                          {clip.end}
                        </div>
                      </div>

                      <div className="mt-2 h-1.5 rounded-full bg-black/50 overflow-hidden">
                        <div
                          className={[
                            "h-full rounded-full transition-all duration-300 ease-out",
                            isActive
                              ? "bg-gradient-to-r from-blue-300 via-blue-400 to-cyan-300 shadow-[0_0_14px_rgba(96,165,250,0.85)]"
                              : "bg-zinc-700/80",
                          ].join(" ")}
                          style={{ width: `${(isActive ? clipProgress : 0) * 100}%` }}
                        />
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Timeline