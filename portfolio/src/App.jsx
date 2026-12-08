import { createBrowserRouter, Navigate } from "react-router";
import { RouterProvider } from "react-router/dom";
import SpinnerFullPage from "./component/SpinnerFullPage";

const page = (load) => async () => ({ Component: (await load()).default });

const router = createBrowserRouter([
  {
    path: "/",
    lazy: page(() => import("./pages/AppLayout")),
    HydrateFallback: SpinnerFullPage,
    children: [
      { index: true, lazy: page(() => import("./pages/Home")) },
      { path: "about", lazy: page(() => import("./pages/About")) },
      { path: "lists-skills", lazy: page(() => import("./pages/WhatIdo")) },
      { path: "resume", lazy: page(() => import("./pages/Resume")) },
      { path: "portfolio", lazy: page(() => import("./pages/Portfolio")) },
      { path: "testimonial", element: <Navigate to="/portfolio" replace /> },
      { path: "contact", lazy: page(() => import("./pages/Contact")) },
      { path: "*", lazy: page(() => import("./pages/PageNotFound")) },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
