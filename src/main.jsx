import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import HomePage from "./pages/HomePage.jsx";
import About from "./pages/About.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import TradLayout from "./components/TradLayout.jsx";
import TradStrip from "./components/TradStrip.jsx";
import WebDesigns from "./pages/WebDesigns.jsx";
import BookClubCaseStudy from "./pages/case-studies/BookClubCaseStudy.jsx";
import SOCaseStudy from "./pages/case-studies/SOCaseStudy.jsx";
import InteriorDesignCaseStudy from "./pages/case-studies/InteriorDesignCaseStudy.jsx";
import ThePressCaseStudy from "./pages/case-studies/ThePressCaseStudy.jsx";
import NewMediaCaseStudy from "./pages/case-studies/NewMediaCaseStudy.jsx";
import LettersCaseStudy from "./pages/case-studies/LettersCaseStudy.jsx";

const ThreeDModels = lazy(() => import("./pages/ThreeDModels.jsx"));
const Simulations = lazy(() => import("./pages/Simulations.jsx"));
const VideoWorks = lazy(() => import("./pages/VideoWorks.jsx"));
const Espresso = lazy(() => import("./pages/Espresso.jsx"));
const Fluid = lazy(() => import("./pages/Fluid.jsx"));
const Archive = lazy(() => import("./pages/Archive.jsx"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },

      {
        path: "/about",
        element: <About />,
      },

      {
        path: "/portfolio",
        element: <Portfolio />,
        children:[
          { index: true,element: <ThreeDModels /> }, //default tab
          { path: "3d-models", element: <ThreeDModels /> },
          { path: "simulations", element: <Simulations /> },
          { path: "video-works", element: <VideoWorks /> },
          { path: "espresso-collection", element: <Espresso /> },
          { path: "fluid-sims", element: <Fluid /> },
          { path: "archive", element: <Archive /> },
        ]
      },

      {
        path: "/traditional",
        element: <TradLayout />,
        children: [
          { index: true, element: <Navigate to ="portraits" replace /> },
          { path: ":collection", element: <TradStrip /> },
        ],
      },

      { path: "/web-design", element: <WebDesigns /> },
      { path: "/letters-band-case-study", element: <LettersCaseStudy /> },
      { path: "/book-club-case-study", element: <BookClubCaseStudy /> },
      { path: "/so-case-study", element: <SOCaseStudy /> },
      { path: "/interior-design-case-study", element: <InteriorDesignCaseStudy /> },
      { path: "/the-press-case-study", element: <ThePressCaseStudy /> },
      { path: "/new-media-case-study", element: <NewMediaCaseStudy /> }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
     <Suspense fallback={<div className="p-6">Loading…</div>}>
      <RouterProvider router={router} />
    </Suspense>
  </StrictMode> //stric mode create dbl pg views in dev; normal in prod
);
