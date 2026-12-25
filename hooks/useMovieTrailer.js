import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addTrailerVideo } from "../src/utils/moviesSlice";
import { API_OPTIONS } from "../src/utils/constants";

const useMovieTrailer = (movieId) => {
    const dispatch = useDispatch()

  useEffect(() => {
    getMovieVideos();
  }, []);
  const getMovieVideos = async () => {
    const videos = await fetch(
      "https://api.themoviedb.org/3/movie/" +
        movieId +
        "/videos?language=en-US",
      API_OPTIONS,
    );
    const json = await videos.json();
    const filterData = json.results.filter((video) => video.type === "Trailer");
    const trailer = filterData.length ? filterData[0] : json.result[0];
    dispatch(addTrailerVideo(trailer));
  };
}

export default useMovieTrailer;