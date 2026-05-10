import { useEffect, useState } from "react"

function VideoPlayer({ currentClip, onEnded, onProgress }) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Ensure we show the overlay immediately on clip switch.
    setLoading(true)
  }, [currentClip?.url])

  return (
    <div className="w-full">
      <div className="w-full overflow-hidden rounded-[1.4rem] border border-white/6 bg-black shadow-[0_18px_50px_rgba(0,0,0,0.48)]">
        <div className="relative w-full h-[380px] sm:h-[400px] lg:h-[420px] bg-black">
          <div
            className={[
              "absolute inset-0 z-10 flex items-center justify-center",
              "bg-black/70 backdrop-blur-sm",
              "transition-opacity duration-300 ease-in-out",
              loading ? "opacity-100" : "opacity-0 pointer-events-none",
            ].join(" ")}
            aria-hidden={!loading}
          >
            <div
              className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-600 border-t-white"
              role="status"
              aria-label="Loading video"
            />
          </div>

            <video
              key={currentClip.url}
              src={currentClip.url}
              controls
              autoPlay
              onEnded={onEnded}
              onLoadStart={() => setLoading(true)}
              onLoadedData={() => setLoading(false)}
              onTimeUpdate={(e) => {
                if (!onProgress) return
                const el = e.currentTarget
                onProgress({
                  currentTime: el.currentTime ?? 0,
                  duration: el.duration ?? 0,
                })
              }}
              onLoadedMetadata={(e) => {
                if (!onProgress) return
                const el = e.currentTarget
                onProgress({
                  currentTime: el.currentTime ?? 0,
                  duration: el.duration ?? 0,
                })
              }}
              className={[
                "w-full h-full bg-black object-cover",
                "transition-opacity duration-300 ease-in-out",
                loading ? "opacity-0" : "opacity-100",
              ].join(" ")}
            />
        </div>
      </div>
    </div>
  )
}

export default VideoPlayer