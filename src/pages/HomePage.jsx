import { useCallback, useEffect, useRef } from "react";
import LetterAni from "../components/LetterAni.jsx";
import Marquee from "../components/Marquee.jsx";
import PortfolioPanels from "../components/PortfolioPanels.jsx";
import Contact from "../components/Contact.jsx";
import WalkingCharacter from "../components/WalkingCharacter.jsx";

function positionGradientPair(stage, angle) {
  const gradients = stage.querySelectorAll("[data-scroll-gradient]");
  const gradient = gradients[0];
  if (!gradient) return;

  const radiusX = Math.max(
    0,
    (stage.clientWidth - gradient.offsetWidth) / 2
  );
  const topReach = Math.min(110, gradient.offsetHeight * 0.35);
  const radiusY = Math.max(
    0,
    (stage.clientHeight - gradient.offsetHeight) / 2 + topReach * 0.5
  );
  const centerBiasY = -topReach * 0.5;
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
      `${centerBiasY + direction * offsetY}px`
    );
  });
}

export default function HomePage() {
  const mainRef = useRef(null);
  const orbStageRef = useRef(null);
  const targetAngle = useRef(Math.PI);
  const currentAngle = useRef(Math.PI);
  const frameId = useRef(null);

  const scheduleGradientPosition = useCallback(() => {
    if (frameId.current !== null) return;

    frameId.current = window.requestAnimationFrame(() => {
      frameId.current = null;
      const orbStage = orbStageRef.current;
      if (!orbStage) return;

      const { top, height } = orbStage.getBoundingClientRect();
      const progress = Math.min(
        Math.max((window.innerHeight - top) / (window.innerHeight + height), 0),
        1
      );
      const desiredAngle = targetAngle.current - progress * Math.PI * 0.9;
      const difference = Math.atan2(
        Math.sin(desiredAngle - currentAngle.current),
        Math.cos(desiredAngle - currentAngle.current)
      );
      currentAngle.current += difference * 0.18;
      positionGradientPair(orbStage, currentAngle.current);

      if (Math.abs(difference) > 0.001) scheduleGradientPosition();
    });
  }, []);

  const updateAngleFromPoint = (clientX, clientY) => {
    const orbStage = orbStageRef.current;
    if (!orbStage) return;

    const { left, top, width, height } = orbStage.getBoundingClientRect();
    if (!width || !height) return;

    const pointerX = (clientX - left - width / 2) / (width / 2);
    const pointerY = (clientY - top - height / 2) / (height / 2);
    if (Math.hypot(pointerX, pointerY) < 0.08) return;

    targetAngle.current = Math.atan2(pointerY, pointerX);
    scheduleGradientPosition();
  };

  const handleGradientPointer = (event) => {
    updateAngleFromPoint(event.clientX, event.clientY);
  };

  const handleGradientTouch = (event) => {
    const touch = event.touches && event.touches[0];
    if (!touch) return;
    updateAngleFromPoint(touch.clientX, touch.clientY);
  };

  useEffect(() => {
    const orbStage = orbStageRef.current;
    if (!orbStage?.querySelector("[data-scroll-gradient]")) return;

    scheduleGradientPosition();
    window.addEventListener("scroll", scheduleGradientPosition, { passive: true });
    window.addEventListener("resize", scheduleGradientPosition);

    return () => {
      window.removeEventListener("scroll", scheduleGradientPosition);
      window.removeEventListener("resize", scheduleGradientPosition);
      if (frameId.current !== null) window.cancelAnimationFrame(frameId.current);
      frameId.current = null;
      orbStage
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
    <main
      ref={mainRef}
      className="relative isolate min-h-screen overflow-x-clip pt-20"
      onPointerDown={handleGradientPointer}
      onPointerMove={handleGradientPointer}
      onTouchStart={handleGradientTouch}
      onTouchMove={handleGradientTouch}
    >
      {/* HERO */}
      <section
        id="hero"
        className="scroll-mt-20 relative z-10 flex min-h-[45vh] items-center justify-center overflow-visible"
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

      {/* Shared stage so orbs span behind Marquee, Portfolio, and into the bottom of Hero */}
      <div ref={orbStageRef} className="relative">
        {/* Coral orb */}
        <div
          className="
            scroll-gradient pointer-events-none absolute left-1/2 top-1/2 z-0
            h-[48vmin] w-[48vmin] rounded-full blur-2xl opacity-100
            bg-[radial-gradient(closest-side,rgba(255,122,122,0.5),rgba(255,122,122,0.22),transparent)]
          "
          data-scroll-gradient
          aria-hidden="true"
        />
        {/* Purple/blue orb */}
        <div
          className="
            scroll-gradient pointer-events-none absolute left-1/2 top-1/2 z-0
            h-[48vmin] w-[48vmin] rounded-full blur-2xl opacity-100
            bg-[radial-gradient(closest-side,rgba(149,117,255,0.5),rgba(117,177,255,0.22),transparent)]
          "
          data-scroll-gradient
          aria-hidden="true"
        />

        {/* Marquee / Intro */}
        <section className="relative z-10 py-5" data-scroll-reveal>
          <div className="mx-auto w-full max-w-6xl px-0 sm:px-0 lg:px-0">
            <Marquee className="py-3" />
          </div>
        </section>

        {/* Portfolio */}
        <section
          id="portfolio"
          className="relative z-10 scroll-mt-20 py-4"
          data-scroll-reveal
        >
          <PortfolioPanels />
        </section>
      </div>

      {/* Contact */}
      <div className="relative z-10" data-scroll-reveal>
        <Contact videoSrc="/media/sams.mp4" />
      </div>

    </main>
  );
}
