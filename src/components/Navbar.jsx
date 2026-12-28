import { useLocation, useNavigate } from "react-router-dom";
import { saveScrollPosition } from "../utils/scrollMemory.js";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const items = [
    { label: "UI/UX Research", route: "/web-design" },
    { label: "3D/Anims", route: "/portfolio/3d-models" },
    { label: "Shaders", href: "/shaders/index.html" },
    { label: "Trad", route: "/traditional/portraits" },
    { label: "Info", route: "/about" },
  ];

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleNavClick = async (item) => {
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
      <nav className="relative mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        {/* Left brand */}
        <button
          type="button"
          onClick={() => handleNavClick({ target: "hero" })}
          className="shrink-0 cursor-pointer text-lg font-extrabold leading-none tracking-tight sm:text-2xl"
          aria-label="Go to top"
        >
          Samantha Zane
        </button>

        {/* Menu */}
        <ul className="flex min-w-0 items-center justify-end gap-1 overflow-x-auto whitespace-nowrap sm:gap-2">
          {items.map((it) => {
            const active = isItemActive(it);
            return (
              <li key={it.label}>
                <button
                  type="button"
                  onClick={() => handleNavClick(it)}
                  className={[
                    "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition sm:px-3.5 sm:text-sm",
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
      </nav>
    </header>
  );
}
