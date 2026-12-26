const token = import.meta.env.VITE_API_KEY;
export const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer " + token,
  },
};

export const MOVIE_CDN_URL="https://image.tmdb.org/t/p/w780"