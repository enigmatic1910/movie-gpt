import React, { useEffect } from "react";
import Header from "../components/Header";
import useNowPlayingMovies from "../../hooks/useNowPlayingMovies";
import MainContainer from "../components/MainContainer";
import SecondaryContainer from "../components/SecondaryContainer";

const Home = () => {
  useNowPlayingMovies();

  return (
    <div className="relative min-h-screen bg-black">
      <header className="absolute inset-x-0 top-4 z-40 px-5 sm:px-8 md:px-12">
        <Header />
      </header>
      <MainContainer />
      <SecondaryContainer />
    </div>
  );
};

export default Home;
