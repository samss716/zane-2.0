import { useEffect, useRef } from "react";
import LetterAni from "../components/LetterAni.jsx";
import Marquee from "../components/Marquee.jsx";
import PortfolioPanels from "../components/PortfolioPanels.jsx";
import Contact from "../components/Contact.jsx";
import WalkingCharacter from "../components/WalkingCharacter.jsx";

export default function HomePage() {
  const mainRef = useRef(null);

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
    <main ref={mainRef} className="relative min-h-screen pt-20">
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
                <LetterAni text="Portfolio" delayStep={0.12} />
              </h1>

              <p className="mt-3 mb-3 text-lg text-gray-700 opacity-90">
                New Media Artist & Developer
              </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee / Intro */}
      <section className="py-10" data-scroll-reveal>
        <div className="mx-auto w-full max-w-6xl px-0 sm:px-0 lg:px-0">
        <Marquee className="py-6" />
        </div>
      </section>

    

      {/* Portfolio */}
    <section
      id="portfolio"
      className="scroll-mt-20 py-10"
      data-scroll-reveal
    >
      <PortfolioPanels />
    </section>

      {/* Contact */}
      <div data-scroll-reveal>
        <Contact videoSrc="/media/sams.mp4" />
      </div>

    </main>
  );
}
