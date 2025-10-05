import { Component, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./copoments/root/Root";
import Home from "./copoments/home/Home";
import Blog from "./copoments/blog/Blog";
import Projects from "./copoments/projects/Projects";
import Users from "./copoments/users/Users";
import UserDetails from "./copoments/users/UserDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "blog", element: <Blog /> },
      { path: "projects", element: <Projects /> },
      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        element: <Users />,
      },
      {
        path: "users/:userId",
        loader: async ({ params }) => {
          const res = await fetch("/users.json");
          const users = await res.json();
          const user = users.find((u) => u.id == params.userId);
          return user;
        },
        element: <UserDetails></UserDetails>,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
