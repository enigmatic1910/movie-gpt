
import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
  
  const movies = useSelector((state) => state.movies);

  return (
    <>   
    <MovieList title={"Popular Movies"} movies={movies.popularMovies} />
    <MovieList title={"Top Rated Movies"} movies={movies.topRatedMovies} />
    </>
  );
};

export default SecondaryContainer;
