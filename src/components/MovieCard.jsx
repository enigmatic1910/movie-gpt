import React from "react";
import { MOVIE_CDN_URL } from "../utils/constants";

const MovieCard = ({ movie }) => {
  return (
    <article className="group relative w-36 flex-shrink-0 snap-start overflow-hidden rounded-lg bg-neutral-900 shadow-lg ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:w-44">
      <img
        src={MOVIE_CDN_URL + movie.poster_path}
        alt={movie.title || "Movie poster"}
        loading="lazy"
        className="aspect-[2/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent px-3 pb-3 pt-12">
        <h3 className="line-clamp-2 text-sm font-semibold leading-tight text-white">
          {movie.title}
        </h3>
        {movie.release_date && (
          <p className="mt-1 text-xs text-neutral-300">
            {movie.release_date.slice(0, 4)}
          </p>
        )}
      </div>
    </article>
  );
};

export default MovieCard;
