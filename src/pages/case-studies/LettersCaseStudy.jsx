import CaseStudyHero from "../../components/CaseStudyHero.jsx";
import CaseStudySectionNav from "../../components/CaseStudySectionNav.jsx";

const PALETTE_GROUPS = [
  {
    name: "Background",
    swatches: [
      { hex: "#111111", label: "Stage Black" },
      { hex: "#f5efe6", label: "Parchment" },
    ],
  },
  {
    name: "Accents",
    swatches: [
      { hex: "#b5a79e", label: "Warm Taupe" },
      { hex: "#7c8b91", label: "Slate Mist" },
      { hex: "#9c8090", label: "Dusk Mauve" },
    ],
  },
  {
    name: "Additionals",
    swatches: [
      { hex: "#6e6864", label: "Charcoal Stone" },
      { hex: "#dedad3", label: "Aged Paper" },
    ],
  },
];

const RESPONSIBILITIES = [
  "Defined the application concept and feature structure",
  "Designed interface flows and page layouts",
  "Built interactive frontend animations and reusable components",
];

const IMPACT = [
  "Created a clearer case-study presentation format for portfolio work",
  "Explored full stack development by building a React frontend and Node.js backend, integrating AI tools and external APIs",
];

export default function LettersCaseStudy() {
  return (
    <main className="min-h-screen pt-20">
      <CaseStudyHero
        eyebrow="Case Study"
        title="Letters Band"
        subtitle="Web experience and Admin dashboard for Letters Band, DTX"
        video="/media/web/letters/letters-vid.mp4"
        mediaPositionClass="object-[center_10%]"
      />

      <CaseStudySectionNav
        items={[
          { label: "Overview", href: "#overview" },
          { label: "Flip-Card", href: "#flip-card" },
          { label: "Design System", href: "#design-system" },
          { label: "Assets & Palette", href: "#assets" },
          { label: "Bottle Component", href: "#bottle" },
          { label: "Tech Stack & Admin", href: "#tech-stack" },
        ]}
      />

      {/* Top Split: Homepage Screenshot + Overview / Role, then full-width Responsibilities & Impact */}
      <section
        id="overview"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12">
          <div className="overflow-hidden rounded-2xl border border-black/[0.06] shadow-sm">
            <img
              src="/media/web/letters/letters-hp.png"
              alt="Letters website homepage featuring band logo, stage photo, and upcoming shows"
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="space-y-6 sm:space-y-8">
            <div>
              <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
                Overview
              </p>
              <p className="text-base leading-8 text-gray-700">
                Letters Website is a tribute to musical originality within the
                Denton, TX music scene. Letters is a band identified as fairy
                tale emo. I created this site around a theme of letters in a
                bottle, using components such as torn letters, assets hand drawn
                by the band, fairytale-inspired imagery, and a heavy focus on
                utilizing natural stage lights. The backend development on this
                project focused on admin and editor permissions, so the site can
                be passed on and updated by the band.
              </p>
            </div>

            <div>
              <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
                Role
              </p>
              <p className="text-base leading-8 text-gray-700">
                Website Designer / UI Designer / Full Stack Developer
              </p>
            </div>

            <div className="pt-1">
              <a
                href="https://letters-band.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#4c79e6]/30 bg-white/75 px-5 py-2.5 text-sm font-medium text-[#4c79e6] shadow-sm backdrop-blur-sm transition hover:border-[#4c79e6] hover:bg-[#4c79e6] hover:text-white"
              >
                <span>Visit Published Site</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Full-width horizontal row for Responsibilities & Impact */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-black/[0.06] pt-10 md:grid-cols-2 lg:mt-12 lg:gap-12 lg:pt-12">
          <div>
            <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
              Responsibilities
            </p>
            <ul className="space-y-3 text-base leading-8 text-gray-700">
              {RESPONSIBILITIES.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-[#86acf2]/75 pl-4"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
              Impact
            </p>
            <ul className="space-y-3 text-base leading-8 text-gray-700">
              {IMPACT.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-[#86acf2]/75 pl-4"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Member Bio Flip-Card Component */}
      <section
        id="flip-card"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-12 lg:px-12"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          <div className="overflow-hidden rounded-2xl border border-black/[0.06] shadow-sm">
            <video
              src="/media/web/letters/letters-vid.mp4"
              controls
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="block h-auto w-full object-cover"
            />
          </div>

          <div className="min-h-[6rem] lg:min-h-[8rem]">
            <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
              Component
            </p>
            <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
              Member Bio Flip-Card Component
            </h2>
            {/* Add Member Bio Flip-Card Component description here */}
            <p className="mt-4 min-h-[3.5rem] text-base leading-8 text-gray-700 sm:min-h-[5rem]" />
          </div>
        </div>
      </section>

      {/* About Page Showcase + Design System Note */}
      <section
        id="design-system"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-12 lg:px-12"
      >
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.45fr_0.85fr] lg:gap-10">
          <div className="overflow-hidden rounded-2xl border border-black/[0.06] shadow-sm">
            <img
              src="/media/web/letters/letters-abt.png"
              alt="Letters website About Us page with polaroid photo, torn note, and watercolor wave footer"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.06] shadow-sm">
            <img
              src="/media/web/letters/paper-texture.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-85"
            />
            <div className="relative z-10 flex h-full flex-col justify-between bg-[#f5efe6]/45 p-6 sm:p-8">
              <div>
                <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
                  Design System
                </p>
                <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
                  Torn paper &amp; stage light palette
                </h2>
                <p className="mt-4 text-base leading-7 text-gray-800">
                  Built from weathered parchment textures, distressed dark
                  backdrops, hand-drawn orchid inkwork, and soft muted stage
                  tones to mirror the band&apos;s fairytale emo identity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Palette & Visual Assets */}
      <section
        id="assets"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12"
      >
        <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
          Palette
        </p>
        <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
          Color system &amp; visual motifs
        </h2>

        <div className="mt-8 rounded-2xl border border-black/[0.06] bg-white/60 p-6 shadow-sm backdrop-blur-sm sm:p-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[2fr_3fr_2fr] md:gap-10">
            {PALETTE_GROUPS.map((group) => (
              <div key={group.name} className="w-full">
                <h3 className="mb-4 font-bricolage text-lg font-medium text-gray-900">
                  {group.name}
                </h3>
                <div
                  className={`grid gap-3 sm:gap-4 ${
                    group.swatches.length === 3 ? "grid-cols-3" : "grid-cols-2"
                  }`}
                >
                  {group.swatches.map((swatch) => (
                    <div key={swatch.hex} className="flex flex-col items-start">
                      <div
                        className="h-14 w-full rounded-2xl border border-black/10 shadow-sm sm:h-16"
                        style={{ backgroundColor: swatch.hex }}
                        title={`${swatch.label} (${swatch.hex})`}
                      />
                      <span className="mt-1.5 text-xs text-gray-500">
                        {swatch.hex}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hand-drawn Orchids + Wave / Torn Edge Strip */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/75 p-6 shadow-sm backdrop-blur-sm">
            <img
              src="/media/web/letters/orchids_03_grp.png"
              alt="Hand-drawn orchid illustrations created by the band"
              loading="lazy"
              className="mx-auto max-h-52 w-auto rounded-2xl object-contain sm:max-h-64"
            />
          </div>

          <div className="space-y-4">
            <p className="font-bricolage text-xs font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
              wave-bg &amp; torn edge
            </p>
            <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/70 shadow-sm">
              <img
                src="/media/web/letters/waves.png"
                alt="Watercolor dithered wave border graphic"
                loading="lazy"
                decoding="async"
                className="h-20 w-full object-cover sm:h-28"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/70 shadow-sm">
              <img
                src="/media/web/letters/torn-edge.png"
                alt="Torn parchment paper divider edge"
                loading="lazy"
                className="h-16 w-full object-cover object-bottom sm:h-24"
              />
            </div>
          </div>
        </div>

        {/* Textures + Letters Logo */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div className="space-y-6">
            <div className="overflow-hidden rounded-2xl border border-black/[0.06] shadow-sm">
              <img
                src="/media/web/letters/paper-texture.jpg"
                alt="Warm aged paper surface texture"
                loading="lazy"
                className="h-36 w-full object-cover sm:h-44"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-black/[0.06] shadow-sm">
              <img
                src="/media/web/letters/distressed.jpg"
                alt="Distressed dark stage backdrop texture"
                loading="lazy"
                className="h-36 w-full object-cover sm:h-44"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/80 p-6 shadow-sm backdrop-blur-sm sm:p-8">
            <img
              src="/media/web/letters/letters-logo.png"
              alt="Letters Denton, TX Est. 2026 hand-drawn crest logo"
              loading="lazy"
              className="mx-auto max-h-[240px] w-auto rounded-2xl object-contain sm:max-h-[340px]"
            />
          </div>
        </div>
      </section>

      {/* Bottle Component */}
      <section
        id="bottle"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.95fr_1.25fr] lg:gap-12">
          <div>
            <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
              Bottle Component
            </p>
            <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
              3D loading screen &amp; wave animation
            </h2>
            <p className="mt-4 text-base leading-8 text-gray-700">
              For the loading screen, I developed a 3D modeled Letter in a
              Bottle and paired its motion with the loading screen progress.
              Modeled and animated in Blender over displaced ocean waves, then
              exported as a lightweight GLB asset for the web scene.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-black/[0.06] shadow-sm">
              <img
                src="/media/web/letters/btl-01.png"
                alt="Grayscale 3D viewport render of the glass bottle resting on ocean waves"
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-2xl border border-black/[0.06] shadow-sm">
              <img
                src="/media/web/letters/btl-03.png"
                alt="Blender scene showing shaded green glass bottle floating in blue water"
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack & Admin Dashboard */}
      <section
        id="tech-stack"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
              Tech Stack &amp; AI Integration
            </p>
            <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
              Technology Stack, Admin &amp; Band Handoff
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-gray-700">
              Built with a React frontend and Node.js backend tailored around
              role-based admin and editor permissions. The custom content
              management dashboard lets band members update upcoming shows, site
              copy, and media directly so the site stays self-sustaining after
              handoff.
            </p>
          </div>

          <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-black/[0.06] bg-white/70 shadow-sm lg:mx-0 lg:max-w-none">
            <img
              src="/media/web/letters/admin-01.png"
              alt="Letters custom content management admin dashboard"
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
