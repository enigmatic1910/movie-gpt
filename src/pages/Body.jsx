import React, { useEffect } from "react";
import Header from "../components/Header";
import Login from "./Login";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./Home";

const Body = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      Component: Login,
    },
    {
      path: "/home",
      Component: Home,
    },
  ]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
};

export default Body;
