import { useState } from 'react'
import { clips } from './data/clips'
import VideoPlayer from './components/VideoPlayer'
import Timeline from './components/Timeline'

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [playback, setPlayback] = useState({ currentTime: 0, duration: 0 })

  const nextClip = () => {
    if (currentIndex < clips.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const prevClip = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(30,64,175,0.18),_transparent_38%),linear-gradient(180deg,_#050816_0%,_#02040a_100%)] text-white">
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8 space-y-6 sm:space-y-7">
        <header className="rounded-3xl border border-white/6 bg-zinc-950/80 px-4 py-4 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur sm:px-5 sm:py-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-blue-200/80">
              <span className="rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1">
                CAMERA 01
              </span>
              <span className="flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-red-200">
                <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_14px_rgba(239,68,68,0.9)]" />
                REC
              </span>
            </div>

            <div className="text-right text-xs text-zinc-400">
              Smart dashcam history playback
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.34em] text-zinc-500">History Playback</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                DVR History Playback
              </h1>
            </div>

            <div className="rounded-2xl border border-white/5 bg-black/30 px-4 py-3 text-sm text-zinc-300">
              Currently Playing:
              <span className="ml-2 font-medium text-blue-300 tabular-nums">
                {clips[currentIndex].start}
                {' '}-
                {' '}
                {clips[currentIndex].end}
              </span>
            </div>
          </div>
        </header>

        <section className="rounded-3xl border border-white/6 bg-zinc-950/70 p-3 shadow-[0_24px_70px_rgba(0,0,0,0.42)] sm:p-4">
          <VideoPlayer
            currentClip={clips[currentIndex]}
            onEnded={nextClip}
            onProgress={setPlayback}
          />
        </section>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3 items-center">
            <button
              onClick={prevClip}
              disabled={currentIndex === 0}
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white disabled:cursor-not-allowed disabled:border-white/5 disabled:bg-white/5 disabled:text-zinc-500 disabled:hover:translate-y-0"
            >
              Previous
            </button>

            <button
              onClick={nextClip}
              disabled={currentIndex === clips.length - 1}
              className="inline-flex items-center justify-center rounded-xl border border-blue-400/30 bg-gradient-to-b from-blue-500/90 to-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-[0_12px_28px_rgba(37,99,235,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-400 hover:to-blue-500 disabled:cursor-not-allowed disabled:border-white/5 disabled:bg-white/5 disabled:bg-none disabled:text-zinc-500 disabled:shadow-none disabled:hover:translate-y-0"
            >
              Next
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-full bg-white/3 px-3 py-1 text-xs text-zinc-200/90">
              <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.18)]" aria-hidden="true" />
              <span className="font-medium">Continuous DVR Playback</span>
            </div>

            <div className="hidden sm:block text-xs text-zinc-400 opacity-80">
              Auto-sync enabled
            </div>
          </div>
        </div>

        <Timeline
          clips={clips}
          currentIndex={currentIndex}
          onSelect={setCurrentIndex}
          playback={playback}
        />
      </div>
    </div>
  )
}

export default App