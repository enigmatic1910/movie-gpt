import React from 'react'

const VideoTitle = ({title, overview}) => {
  return (
    <div className="relative z-10 w-full max-w-2xl space-y-4 px-5 text-white sm:px-8 md:space-y-5">
      <h1 className="text-4xl font-extrabold leading-tight tracking-tight drop-shadow-lg sm:text-5xl md:text-6xl">
        {title}
      </h1>
      <p className="max-w-xl text-sm leading-relaxed text-white/85 drop-shadow sm:text-base md:text-lg">
        {overview}
      </p>
      <div className="flex flex-wrap gap-3 pt-1">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-md bg-gray-500 px-5 py-3 text-sm font-bold text-black shadow-lg transition hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6 sm:text-base"
        >
          <span aria-hidden="true">▶</span>
          Play
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-md bg-gray-500 px-5 py-3 text-sm font-bold text-white shadow-lg backdrop-blur-sm transition hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6 sm:text-base"
        >
          <span
            aria-hidden="true"
            className="flex size-5 items-center justify-center rounded-full border border-white text-xs"
          >
            i
          </span>
          More Info
        </button>
      </div>
    </div>
  )
}

export default VideoTitle