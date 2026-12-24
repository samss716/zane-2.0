import { useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const items = [
  /*  { label: "Portfolio", target: "portfolio" },*/
    { label: "Info", route: "/about" },
   /* { label: "Contact", target: "contact" }, */
  ];

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleNavClick = async (item) => {
    if (item.route) {
      if (location.pathname !== item.route) {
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

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full h-16">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/90 via-white/60 to-transparent backdrop-blur-sm" />
      <nav className="relative mx-auto flex h-full max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        {/* Left brand */}
        <button
          type="button"
          onClick={() => handleNavClick({ target: "hero" })}
          className="cursor-pointer text-xl sm:text-2xl font-extrabold tracking-tight leading-none"
          aria-label="Go to top"
        >
          Samantha Zane
        </button>

        {/* Menu */}
        <ul className="flex items-center justify-end gap-4 sm:gap-6">
          {items.map((it) => (
            <li key={it.label}>
              <button
                type="button"
                onClick={() => handleNavClick(it)}
                className="cursor-pointer text-sm font-medium text-gray-900 transition-colors hover:text-gray-600"
              >
                {it.label}
              </button>
            </li>
          ))}
        </ul>

       
      </nav>
    </header>
  );
}
