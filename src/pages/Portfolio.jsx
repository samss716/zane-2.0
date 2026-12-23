import { NavLink, Outlet } from "react-router-dom";
import BackButton from "../components/BackButton.jsx";

export default function Portfolio() {
  return (
    <main className="relative min-h-screen pt-20">
      {/* Hero */}
      <section
        id="portfolio-hero"
        className="relative py-4 md:py-6"
      >
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/5">
            <video
              className="block h-[26vh] w-full object-cover sm:h-[34vh] md:h-[42vh]"
              src="/media/lumia-abstract.mp4" 
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-b from-transparent to-black/10" />
          </div>
        </div>
      </section>

      {/* Page-local nav (tabs) */}
      <div className="sticky top-16 z-40 border-y border-black/[0.06] bg-[#fffdf7]/90 shadow-sm backdrop-blur-md">
        <nav className="mx-auto flex h-12 max-w-6xl items-center gap-6 overflow-x-auto whitespace-nowrap px-6 sm:px-8 lg:px-12">
          <Tab to="/portfolio/3d-models" label="3D Models" />
          <Tab to="/portfolio/espresso-collection" label="Espresso Collection" />
        {/*  <Tab to="/portfolio/fluid-sims" label="Fluid Sims" /> */}
          <Tab to="/portfolio/simulations" label="Simulations" />
          <Tab to="/portfolio/video-works" label="Video Works" />
          <Tab to="/portfolio/archive" label="Archive" />
        </nav>
      </div>

      {/* Child content */}
      <section className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12 py-8 sm:py-10">
        <div className="mb-6">
          <BackButton to="/" label="Back to Home" />
        </div>
        <Outlet />
      </section>
    </main>
  );
}

function Tab({ to, label }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        [
          "relative text-sm font-medium transition-colors",
          isActive ? "text-gray-900" : "text-gray-500 hover:text-gray-800",
        ].join(" ")
      }
    >
      {({ isActive }) => (
        <span className="inline-flex h-full items-center">
          {label}
          {/* active underline */}
          <span
            className={[
              "absolute -bottom-[9px] left-0 h-[2px] w-full transition-opacity",
              isActive ? "bg-gray-900 opacity-100" : "opacity-0",
            ].join(" ")}
          />
        </span>
      )}
    </NavLink>
  );
}
