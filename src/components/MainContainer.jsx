import React from "react";
import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";
import VideoBg from "./VideoBg";

const MainContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);
  if (!movies?.length) return null;

  const mainMovie = movies[0];
  const { original_title, overview } = mainMovie;

  return (
    <section className="relative isolate min-h-[100dvh] overflow-hidden bg-black">
      <div className="absolute inset-0 z-0 [&>div]:h-full [&_iframe]:absolute [&_iframe]:left-1/2 [&_iframe]:top-1/2 [&_iframe]:h-[max(100dvh,56.25vw)] [&_iframe]:w-[max(100vw,177.78dvh)] [&_iframe]:-translate-x-1/2 [&_iframe]:-translate-y-1/2 [&_iframe]:border-0">
        <VideoBg movieId={mainMovie.id} />
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-black/80 via-black/35 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-56 bg-gradient-to-t from-black via-black/50 to-transparent"
        aria-hidden="true"
      />
      <div className="relative z-10 flex min-h-[100dvh] items-end pb-16 pt-24 md:pb-28">
        <VideoTitle title={original_title} overview={overview} />
      </div>
    </section>
  );
};

export default MainContainer;