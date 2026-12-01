import { useCallback, useEffect, useRef, lazy, Suspense } from "react";
import LetterDrop from "../components/LetterAni.jsx";
{/*import ModelCanvas from "../components/GlbCanvas.jsx"; */}
import Marquee from "../components/Marquee.jsx";
import PortfolioPanels from "../components/PortfolioPanels.jsx";
import Contact from "../components/Contact.jsx";
import VideoLoop from "../components/VideoLoop.jsx";
import WalkingCharacter from "../components/WalkingCharacter.jsx";

const ModelCanvas = lazy(() => import("../components/GlbCanvas.jsx"));

function positionGradientPair(section, angle) {
  const gradients = section.querySelectorAll("[data-scroll-gradient]");
  const gradient = gradients[0];
  if (!gradient) return;

  const radiusX = Math.max(
    0,
    (section.clientWidth - gradient.offsetWidth) / 2
  );
  const radiusY = Math.max(
    0,
    (section.clientHeight - gradient.offsetHeight) / 2
  );
  const offsetX = Math.cos(angle) * radiusX;
  const offsetY = Math.sin(angle) * radiusY;

  gradients.forEach((glow, index) => {
    const direction = index === 0 ? 1 : -1;
    glow.style.setProperty(
      "--gradient-offset-x",
      `${direction * offsetX}px`
    );
    glow.style.setProperty(
      "--gradient-offset-y",
      `${direction * offsetY}px`
    );
  });
}

export default function HomePage() {
  const mainRef = useRef(null);
  const targetAngle = useRef(Math.PI);
  const currentAngle = useRef(Math.PI);
  const frameId = useRef(null);

  const scheduleGradientPosition = useCallback(() => {
    if (frameId.current !== null) return;

    frameId.current = window.requestAnimationFrame(() => {
      frameId.current = null;
      const main = mainRef.current;
      const aboutSection = main && main.querySelector("#about");
      if (!aboutSection) return;

      const { top, height } = aboutSection.getBoundingClientRect();
      const progress = Math.min(
        Math.max((window.innerHeight - top) / (window.innerHeight + height), 0),
        1
      );
      const desiredAngle = targetAngle.current - progress * 0.2;
      const difference = Math.atan2(
        Math.sin(desiredAngle - currentAngle.current),
        Math.cos(desiredAngle - currentAngle.current)
      );
      currentAngle.current += difference * 0.18;
      positionGradientPair(aboutSection, currentAngle.current);

      if (Math.abs(difference) > 0.001) scheduleGradientPosition();
    });
  }, []);

  const handleGradientPointerMove = (event) => {
    if (event.pointerType === "touch") return;

    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();
    if (!width || !height) return;

    const pointerX = (event.clientX - left - width / 2) / (width / 2);
    const pointerY = (event.clientY - top - height / 2) / (height / 2);
    if (Math.hypot(pointerX, pointerY) < 0.08) return;

    targetAngle.current = Math.atan2(pointerY, pointerX);
    scheduleGradientPosition();
  };

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const aboutSection = main.querySelector("#about");
    if (!aboutSection?.querySelector("[data-scroll-gradient]")) return;

    scheduleGradientPosition();
    window.addEventListener("scroll", scheduleGradientPosition, { passive: true });
    window.addEventListener("resize", scheduleGradientPosition);

    return () => {
      window.removeEventListener("scroll", scheduleGradientPosition);
      window.removeEventListener("resize", scheduleGradientPosition);
      if (frameId.current !== null) window.cancelAnimationFrame(frameId.current);
      frameId.current = null;
      aboutSection
        .querySelectorAll("[data-scroll-gradient]")
        .forEach((gradient) => {
          gradient.style.removeProperty("--gradient-offset-x");
          gradient.style.removeProperty("--gradient-offset-y");
        });
    };
  }, [scheduleGradientPosition]);

  useEffect(() => {
    const main = mainRef.current;
    if (
      !main ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
    );

    main.classList.add("scroll-reveal-ready");
    main.querySelectorAll("[data-scroll-reveal]").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    // pt-20 offsets fixed Navbar
    <main ref={mainRef} className="relative min-h-screen bg-[#f5f5f5] pt-20">
      {/* HERO */}
      <section
        id="hero"
        className="scroll-mt-20 relative flex min-h-[45vh] items-center justify-center overflow-visible md:overflow-hidden"
      >
        <div className="relative z-20 mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12">
          {/*adjusting gap for better spacing between ani and txt */}
          <div className="flex flex-col items-center justify-center gap-25 md:flex-row md:items-center md:justify-between">
            {/* LEFT: 3D model */}
            <div className="relative isolate w-full px-6 py-10">
            {/* Ambient backlight */}
            <div
              className="
                pointer-events-none absolute
                inset-x-5 inset-y-5
                rounded-[28px]
                bg-black/12
                blur-2xl
                scale-105
              "
              data-scroll-reveal
            />

            {/* Demo reel */}
            <video
              src="/media/demo2.mp4"
              controls
              autoPlay
              muted
              loop
              playsInline
              className="
                relative block w-full h-auto
                rounded-xl
                border border-black/[0.05]
                shadow-[0_2px_12px_rgba(0,0,0,0.06)]
              "
            />
          </div>

            {/* RIGHT: Title */}
            <div
              className="relative isolate w-full text-center md:w-[40%] md:text-left"
              data-scroll-reveal
              style={{ "--reveal-delay": "100ms" }}
            >
              {/* gradient */}
            <div    
              className="
              pointer-events-none absolute
              -inset-5
              z-0
              rounded-full
              "
              style={{
                background: "radial-gradient(ellipse at center, rgba(255,122,122,0.5),rgba(255,122,122,0.22),rgba(255,122,122,0.22) 20%, transparent 80%)",
                filter: "blur(30px)",
              }}
              aria-hidden="true"
            />
            <div className="relative z-10">
              <WalkingCharacter />
              <h1 className="font-bricolage text-5xl leading-[0.95] text-black md:text-6xl">
                <LetterDrop text="Portfolio" delayStep={0.12} />
              </h1>

              <p className="mt-3 mb-3 text-lg text-gray-700 opacity-90">
                New Media Artist & Developer
              </p>
              </div>
            </div>
          </div>
        </div>
        {/* Mobile bottom fade */}
        <div
          className="
            pointer-events-none absolute
            inset-x-0 bottom-0
            z-10 h-64
            md:hidden
          "

          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(245,245,245,0.35) 35%, #f5f5f5 100%"
          }}
        />
      </section>

      {/* Marquee / Intro */}
      <section className="py-10" data-scroll-reveal>
        <div className="mx-auto w-full max-w-6xl px-0 sm:px-0 lg:px-0">
        <Marquee className="bg-[#f5f5f5] py-6" />
        </div>
      </section>

    {/* About */}
    <section
      id="about"
      className="relative isolate scroll-mt-20 bg-[#f5f5f5]"
      onPointerMove={handleGradientPointerMove}
    >
      {/* Background gradient */}
    <div className="
      scroll-gradient pointer-events-none absolute left-1/2 top-1/2 z-0
      h-[40vmin] w-[40vmin] rounded-full blur-2xl opacity-100
      bg-[radial-gradient(closest-side,rgba(255,122,122,0.5),rgba(255,122,122,0.22),transparent)]
    "
      data-scroll-gradient
    />
    {/* right purple/blue glow */}
    <div className="
      scroll-gradient pointer-events-none absolute left-1/2 top-1/2 z-0
      h-[40vmin] w-[40vmin] rounded-full blur-2xl opacity-100
      bg-[radial-gradient(closest-side,rgba(149,117,255,0.5),rgba(117,177,255,0.22),transparent)]
    "
      data-scroll-gradient
    />

  <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12 py-8 md:py-10">

    <div className="grid items-center gap-10 md:gap-14 lg:gap-16 md:grid-cols-[1.5fr_1fr_0.7fr]">
      {/* Left: 3D model */}
      <div className="order-1" data-scroll-reveal>
        <div className="h-[260px] md:h-[360px] overflow-hidden rounded-2xl border border-black/5 shadow-sm">

        
          <Suspense fallback={
            <div className="flex h-full w-full items-center justify-center">
              <span className="text-sm text-gray-400">Loading 3D model...</span>
            </div>
          }>
            <ModelCanvas 
              url="/lumiaabstract.glb"
              rotation={[0, 0.2, 0]}
              scale={1}
              interactive={true}
            />
          </Suspense>
        </div>
      </div>
          
    <div
      className="order-2"
      data-scroll-reveal
      style={{ "--reveal-delay": "100ms" }}
    >
      <h2 className="font-bricolage text-4xl text-center">About Me</h2>
        <p className="mt-5 text-lg text-gray-800 text-center">
          Hello! I'm Zane, a New Media Artist and Developer based in Fort Worth, TX. 
          I specialize in creating interactive digital experiences that blend art and technology.
         
          As a highly curious individual I am engrossed in furthering my artistic and computational practices. 
          I am interested in fields related to 3D/VFX, animation, Simulaton design, human computer interactions, UI/UX design, 
          and AI/machine learning. I intend to create work that explores the merging of our physical world with the digital.
        </p>
      </div>

    <aside
      className="order-3 mt-8 md:mt-0 md:sticky md:top-24"
      data-scroll-reveal
      style={{ "--reveal-delay": "180ms" }}
    >
  <div className="flex flex-col items-center text-center md:items-start md:text-left">
    <img
      src="/media/pfp.jpg"
      alt="Headshot of Zane"
      className="h-44 w-44 md:h-[11.5rem] md:w-[11.5rem] rounded-xl object-cover border shadow-sm"
      loading="lazy"
    />

    <div className="mt-3 text-md text-gray-700">
      <div className="font-medium text-gray-900">Zane</div>
      <div>web / 3D / creative tech</div>
    </div>

    {/* socials */}
    <div className="mt-4 flex items-center gap-3 justify-center md:justify-start">
      {/* site */}
      
      {/* Instagram */}
      <a href="https://www.instagram.com/samdigikive" target="_blank" rel="noopener noreferrer"
         className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white shadow-sm hover:bg-black/5"
         aria-label="Instagram"
          title="View Instagram">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      </a>
      {/* LinkedIn */}
      <a href="https://www.linkedin.com/in/samantha-sanchez-0a1637297" target="_blank" rel="noopener noreferrer"
         className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white shadow-sm hover:bg-black/5"
         aria-label="LinkedIn"
        title="View LinkedIn">

        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2Zm2-7a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"/>
        </svg>
      </a>
      {/* Github */}
      <a href="https://github.com/samss716" target="_blank" rel="noopener noreferrer"
         className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white shadow-sm hover:bg-black/5"
         aria-label="Github"
         title="View Github">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.1.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.94 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.63-5.48 5.93.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.83.57A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12Z"
          />
</svg>
      </a>
      {/* Resume */}
<a
  href="/media/sam_z_sanchez_2026.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white shadow-sm hover:bg-black/5"
  aria-label="View Resume"
  title="View Resume"
>
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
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
</a>
    </div>
  </div>
</aside>
    </div>
  </div>
</section>

      {/* Portfolio */}
    <section
      id="portfolio"
      className="scroll-mt-20 bg-[#f5f5f5] py-10"
      data-scroll-reveal
    >
      <PortfolioPanels />
    </section>

      {/* Contact */}
      <div data-scroll-reveal>
        <Contact
          videoSrc="/media/sams.mp4"
          leftQR="/media/qr/instagram.png"
          rightQR="/media/qr/instagram.png"
        />
      </div>

    </main>
  );
}
