import { signOut } from "firebase/auth";
import React from "react";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";

const Header = () => {
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        // Sign-out successful
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="flex w-full items-center justify-between gap-4 px-2 sm:px-4">
      <div
        className="bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-2xl font-black tracking-[0.08em] text-transparent drop-shadow-lg sm:text-3xl"
        aria-label="Movie GPT"
      >
        MOVIE GPT
      </div>
      {user && (
        <div className="flex items-center gap-3">
          <img
            src="https://www.svgrepo.com/show/532363/user.svg"
            alt=""
            aria-hidden="true"
            className="size-9 rounded-full border border-white/20 bg-white/10 p-1.5"
          />
          <button
            type="button"
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-red-950/30 transition hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 active:scale-95 sm:px-5"
            onClick={handleSignOut}
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
