import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
    
  return (
    <div>
      <div className="relative isolate overflow-hidden bg-black mx-10 py-10">
        <h1 className="text-white text-4xl font-bold mb-10">{title}</h1>

        <div className="text-white flex gap-4 snap-x overflow-x-auto scrollbar-none">
          {movies.map((movie) => {
            return <MovieCard key={movie.id} movie={movie} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default MovieList;
