import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { saveScrollPosition } from "../utils/scrollMemory.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const items = [
    { label: "UI/UX Research", route: "/web-design" },
    { label: "3D / Anims", route: "/portfolio/3d-models" },
    { label: "Shaders", href: "/shaders/index.html" },
    { label: "Trad", route: "/traditional/portraits" },
    { label: "Info", route: "/about" },
  ];

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleNavClick = async (item) => {
    setOpen(false);

    if (item.href) {
      saveScrollPosition(location.pathname, window.scrollY);
      window.location.href = item.href;
      return;
    }

    if (item.route) {
      if (location.pathname !== item.route) {
        if (location.pathname === "/") {
          saveScrollPosition("/", window.scrollY);
        }
        navigate(item.route, { state: { from: location.pathname } });
      }
      return;
    }

    if (location.pathname !== "/") {
      await navigate("/", { state: { scrollTo: item.target } });
      setTimeout(() => scrollToId(item.target), 50);
    } else {
      scrollToId(item.target);
    }
  };

  const isItemActive = (item) => {
    if (!item.route) return false;
    if (item.route === "/portfolio/3d-models") {
      return location.pathname.startsWith("/portfolio");
    }
    if (item.route === "/traditional/portraits") {
      return location.pathname.startsWith("/traditional");
    }
    return location.pathname === item.route;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 w-full">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/90 via-white/60 to-transparent backdrop-blur-sm" />
      <nav className="relative mx-auto flex h-full max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        {/* Left brand */}
        <button
          type="button"
          onClick={() => handleNavClick({ target: "hero" })}
          className="cursor-pointer text-xl font-extrabold leading-none tracking-tight sm:text-2xl"
          aria-label="Go to top"
        >
          Samantha Zane
        </button>

        {/* Desktop menu (≥ lg) */}
        <ul className="hidden items-center justify-end gap-2 lg:flex">
          {items.map((it) => {
            const active = isItemActive(it);
            return (
              <li key={it.label}>
                <button
                  type="button"
                  onClick={() => handleNavClick(it)}
                  className={[
                    "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition",
                    active
                      ? "border-black/10 bg-white/80 text-gray-900 shadow-sm backdrop-blur-md"
                      : "border-transparent text-gray-700 hover:border-black/10 hover:bg-white/75 hover:text-gray-900 hover:shadow-sm hover:backdrop-blur-md",
                  ].join(" ")}
                >
                  {it.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mobile toggle (< lg) — hidden on large screens */}
        <button
          type="button"
          className="cursor-pointer rounded-md px-3 py-2 transition-colors hover:bg-black/5 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span className="mb-1 block h-0.5 w-6 bg-black" />
          <span className="mb-1 block h-0.5 w-6 bg-black" />
          <span className="block h-0.5 w-6 bg-black" />
        </button>
      </nav>

      {/* Mobile drawer (< lg) */}
      {open && (
        <div id="mobile-menu" className="lg:hidden">
          <div className="relative border-t border-black/5 bg-gradient-to-b from-white/95 via-white/85 to-white/75 backdrop-blur-md">
            <ul className="mx-auto max-w-7xl space-y-1 px-6 py-3 sm:px-8">
              {items.map((it) => {
                const active = isItemActive(it);
                return (
                  <li key={it.label}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(it)}
                      className={[
                        "block w-full cursor-pointer rounded-full border px-4 py-2.5 text-left text-base font-medium transition",
                        active
                          ? "border-black/10 bg-white/85 text-gray-900 shadow-sm"
                          : "border-transparent text-gray-800 hover:border-black/10 hover:bg-white/75 hover:text-gray-900",
                      ].join(" ")}
                    >
                      {it.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
