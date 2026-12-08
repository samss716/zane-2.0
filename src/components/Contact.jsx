// src/components/Contact.jsx
import Marquee from "./Marquee.jsx";

export default function Contact({ videoSrc = "/media/sams.mp4" }) {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden py-16 lg:py-20"
    >
      {/* BG: marquee sits underneath via -z-10, masked at center to reveal site background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          maskImage:
            "radial-gradient(circle at center, transparent 0%, transparent 42%, black 65%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, transparent 0%, transparent 42%, black 65%)",
        }}
      >
        <Marquee
          text="connect with me"
          className="h-full w-full opacity-20 tracking-[.2em]"
          aria-hidden
        />
      </div>

      {/* FOREGROUND */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12">
        <h2 className="mb-8 text-center font-bricolage text-3xl md:text-4xl tracking-tight">
          
        </h2>

        {/* Centered video */}
        <div className="mx-auto w-full max-w-2xl">
          <div className="relative z-10 overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/5">
            <video
              className="h-[240px] w-full object-cover md:h-[360px]"
              src={videoSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
