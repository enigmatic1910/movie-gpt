import React, { useRef, useState } from "react";
import Header from "../components/Header.jsx";
import { validateData } from "../utils/validate.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase.js";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice.js";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };
  const email = useRef(null);
  const password = useRef(null);
  const username = useRef(null);
  const handleButtonClick = (e) => {
    e.preventDefault();
    const error = validateData(email.current.value, password.current.value);
    setErrorMsg(error);

    if (error) return;

    if (!isSignInForm) {
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          const user = userCredential.user;
          return updateProfile(user, {
            displayName: username.current.value,
            photoURL: "https://example.com/jane-q-user/profile.jpg",
          }).then(() => {
            dispatch(
              addUser({
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
              }),
            );
            navigate("/home");
          });
        })
        .catch((error) => {
          setErrorMsg(error.message);
        });
    } else {
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          navigate("/home");
          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
        });
    }
  };
  return (
    <main className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden px-4 py-20 sm:px-6 md:py-24">
      <header className="absolute inset-x-0 top-0 z-20 px-5 pt-4 pb-5 sm:px-8 md:px-12 md:pb-8">
        <Header />
      </header>
      <img
        src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        alt=""
        className="fixed inset-0 h-[100dvh] w-screen object-cover"
      />
      <div
        className="fixed inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,.72)_0%,rgba(0,0,0,.18)_35%,rgba(0,0,0,.75)_100%)]"
        aria-hidden="true"
      />
      <div
        className="fixed -inset-20 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,.5)_100%)]"
        aria-hidden="true"
      />
      <form
        action=""
        className="relative z-10 flex w-full max-w-[420px] flex-col rounded-2xl border border-white/10 bg-zinc-950/75 px-5 py-8 text-white shadow-[0_24px_80px_rgba(0,0,0,.55)] backdrop-blur-xl sm:px-8 sm:py-10"
      >
        <div className="mb-7">
          <p className="mb-2 text-sm font-medium text-red-400">WELCOME !!</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {isSignInForm ? "Sign In" : "Create Account"}
          </h1>
        </div>

        {!isSignInForm && (
          <>
            <label
              className="mb-2 text-sm font-medium text-white/80"
              htmlFor="username"
            >
              Username
            </label>
            <input
              ref={username}
              id="username"
              type="text"
              placeholder="yourUsername"
              className="h-12 rounded-xl border border-white/10 bg-white/8 px-4 text-white outline-none transition placeholder:text-white/40 focus:border-red-400/70 focus:bg-white/10 focus:ring-4 focus:ring-red-500/10"
            />
          </>
        )}

        <label className="mb-2 text-sm font-medium text-white/80">
          Email address
        </label>
        <input
          ref={email}
          id="email"
          type="email"
          placeholder="you@example.com"
          className="h-12 rounded-xl border border-white/10 bg-white/8 px-4 text-white outline-none transition placeholder:text-white/40 focus:border-red-400/70 focus:bg-white/10 focus:ring-4 focus:ring-red-500/10"
        />

        <label className="mb-2 mt-5 text-sm font-medium text-white/80">
          Password
        </label>
        <input
          ref={password}
          id="password"
          type="password"
          placeholder="Enter your password"
          className="h-12 rounded-xl border border-white/10 bg-white/8 px-4 text-white outline-none transition placeholder:text-white/40 focus:border-red-400/70 focus:bg-white/10 focus:ring-4 focus:ring-red-500/10"
        />

        <p className="text-red-600">{errorMsg}</p>

        <div className="mt-4 flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-white/70">
            <input type="checkbox" className="size-4 accent-red-500" />
            Remember me
          </label>
          <a
            href="#"
            className="font-medium text-white/80 transition hover:text-white"
          >
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          className="mt-7 h-12 rounded-xl bg-gradient-to-r from-red-600 to-red-500 font-semibold text-white shadow-lg shadow-red-950/30 transition duration-200 hover:-translate-y-0.5 hover:from-red-500 hover:to-orange-500 active:translate-y-0"
          onClick={handleButtonClick}
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>

        <p className="mt-6 text-center text-sm text-white/60">
          {isSignInForm ? "New to Movie GPT? " : "Already a registered user? "}
          <a
            href="#"
            className="font-semibold text-white transition hover:text-red-400"
            onClick={toggleSignInForm}
          >
            {isSignInForm ? "Sign Up" : "Sign In"}
          </a>
        </p>
      </form>
    </main>
  );
};

export default Login;
