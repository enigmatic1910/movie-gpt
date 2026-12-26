const token = import.meta.env.VITE_TMDB_ACCESS_TOKEN;
export const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer " + token,
  },
};

export const MOVIE_CDN_URL="https://image.tmdb.org/t/p/w780"