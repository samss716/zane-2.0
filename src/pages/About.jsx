import { lazy, Suspense, useCallback, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import HomePage from "./HomePage.jsx";

const GlbCanvas = lazy(() => import("../components/GlbCanvas.jsx"));

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    title: "View Instagram",
    href: "https://www.instagram.com/samdigikive",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    title: "View LinkedIn",
    href: "https://www.linkedin.com/in/samantha-sanchez-0a1637297",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2Zm2-7a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    title: "View Github",
    href: "https://github.com/samss716",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.1.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.94 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.63-5.48 5.93.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.83.57A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12Z"
        />
      </svg>
    ),
  },
  {
    label: "Resume",
    title: "View Resume",
    href: "/media/sam_z_sanchez_2026.pdf",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M8 13h8" />
        <path d="M8 17h8" />
      </svg>
    ),
  },
];

export default function About() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClose = useCallback(() => {
    if (location.state?.from) {
      navigate(-1);
    } else {
      navigate("/");
    }
  }, [location.state, navigate]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleClose]);

  return (
    <>
      {/* Underlying site backdrop so the frosted glass blurs live content behind it */}
      <div aria-hidden="true" className="pointer-events-none select-none">
        <HomePage />
      </div>

      {/* Frosted full-viewport About Me view */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-heading"
        className="fixed inset-0 z-[60] overflow-y-auto bg-[#fffdf7]/72 backdrop-blur-[42px]"
      >
        <div className="mx-auto flex min-h-full w-full max-w-4xl items-center justify-center px-6 py-14 sm:px-8 lg:px-12">
          <div className="grid w-full items-center gap-10 md:grid-cols-[1fr_1.15fr] md:gap-14">
            {/* Left: Interactive 3D GLB Canvas */}
            <div>
              <div className="h-[260px] w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-white/40 shadow-[0_8px_30px_rgba(0,0,0,0.05)] backdrop-blur-md sm:h-[300px] md:h-[360px]">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="text-sm text-gray-400">
                        Loading 3D model...
                      </span>
                    </div>
                  }
                >
                  <GlbCanvas
                    url="/lumiaabstract.glb"
                    rotation={[0, 0.2, 0]}
                    scale={1}
                    cameraPosition={[0, 0, 5]}
                    interactive={true}
                  />
                </Suspense>
              </div>
              <p className="mt-2.5 text-xs text-gray-500">interactive canvas</p>
            </div>

            {/* Right: Profile, Bio, Links, Location & Close */}
            <div className="max-w-md text-left">
              <div className="flex items-center gap-3.5">
                <img
                  src="/media/pfp.jpg"
                  alt="Headshot of Zane"
                  className="h-14 w-14 rounded-xl border border-black/10 object-cover shadow-sm"
                />
                <div>
                  <h1
                    id="about-heading"
                    className="font-bricolage text-xl font-semibold leading-tight text-gray-900"
                  >
                    Zane
                  </h1>
                  <p className="text-sm text-gray-500">
                    web / 3D / creative tech
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-gray-900">
                <p>
                  Hello! I&apos;m Samantha Zane, a New Media Artist and Developer based
                  in <span className="text-gray-500">Fort Worth, TX</span>. I
                  specialize in creating interactive digital experiences that
                  blend art and technology.
                </p>
                <p>
                  As a highly curious individual I am engrossed in furthering my
                  artistic and computational practices. I am interested in
                  fields related to{" "}
                  <span className="text-gray-500">
                    3D/VFX, animation, Simulation design, human computer
                    interactions, UI/UX design, and AI/machine learning
                  </span>
                  . I intend to create work that explores the merging of our
                  physical world with the digital.
                </p>
              </div>

              <nav
                aria-label="About links"
                className="mt-6 flex flex-col items-start gap-2 text-sm"
              >
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    title={link.title}
                    className="group inline-flex items-center gap-3 text-gray-500 transition-colors hover:text-gray-900"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/80 text-gray-800 shadow-sm transition-colors group-hover:bg-black/5">
                      {link.icon}
                    </span>
                    <span>{link.label}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-6 text-sm leading-snug text-gray-900">
                <div>Fort Worth, TX</div>
                <div>©{new Date().getFullYear()}</div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="mt-6 cursor-pointer text-sm text-gray-400 transition-colors hover:text-gray-900"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
