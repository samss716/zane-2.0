// src/App.jsx
import { Outlet } from "react-router-dom";
import RouteTracker from "./components/RouteTracker.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import SiteBackground from "./components/SiteBackground.jsx";

export default function App() {
  return (
    <>
      <RouteTracker />
      <div className="relative isolate flex min-h-screen flex-col">
        <SiteBackground />
        <Navbar />
        <div className="flex-1">
          <Outlet />
        </div>
        <Footer />
      </div>
    </>
  );
}