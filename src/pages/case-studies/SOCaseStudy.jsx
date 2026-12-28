import CaseStudyHero from "../../components/CaseStudyHero.jsx";
import CaseStudySectionNav from "../../components/CaseStudySectionNav.jsx";

/* Add additional wireframe entries here as new iterations are added */
const WIREFRAMES = [
  {
    src: "/media/web/SO/SO-low-fidelity.png",
    title: "Low-Fidelity Dashboard Concept",
    alt: "Low-fidelity wireframe of the Solution Owners Hub dashboard layout",
  },
  {
    src: "/media/web/SO/so-wireframe-1.png",
    title: "Wireframe Exploration 01 — Core Views",
    alt: "Multi-screen wireframe exploration showing dashboard overview, directory, solutions, templates, topology, and profile",
  },
];

export default function SOCaseStudy() {
  return (
    <main className="min-h-screen pt-20">
      <CaseStudyHero
        eyebrow="Case Study"
        title="Solution Owners Hub"
        subtitle="Application for Solution Owners to navigate enterprise tools, functionalities, and people"
        image="/media/web/SO/SO-low-fidelity.png"
      />

      <CaseStudySectionNav
        items={[
          { label: "Overview", href: "#overview" },
          { label: "Information Architecture", href: "#ia" },
          { label: "Metrics", href: "#metrics" },
          { label: "Wireframes", href: "#wireframes" },
          { label: "Design Tokens", href: "#design-tokens" },
          { label: "Tech Stack", href: "#tech-stack" },
        ]}
      />

      {/* Overview & Role with so-hp.png */}
      <section
        id="overview"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-12">
          <div className="space-y-6 sm:space-y-8">
            <div>
              <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
                Overview
              </p>
              <p className="text-base leading-8 text-gray-700">
                Solution Owners Hub is a centralized enterprise workspace
                designed to help solution owners map each solution&apos;s
                purpose, business processes, technical dependencies, and
                ownership responsibilities in one place. Rather than scattering
                context across disconnected internal wikis and spreadsheets, the
                interface brings people, documentation, and system relationships
                together through a clear, guided workflow.
              </p>
            </div>

            <div>
              <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
                Role
              </p>
              <p className="text-base leading-8 text-gray-700">
                Product Designer / UX Architect / Frontend Developer
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/70 shadow-sm">
            <img
              src="/media/web/SO/so-hp.png"
              alt="Solution Owners Hub homepage workspace showing navigation and profile progress"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Information Architecture */}
      <section
        id="ia"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
          Information Architecture
        </p>
        <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
          Four-pillar solution blueprint
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-gray-700">
          Structured the platform around four core pillars—Business Context,
          Business Process, Tech &amp; Data, and People &amp; Governance—to
          guide owners from an initial template to a complete solution
          blueprint.
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-black/[0.06] bg-white/80 p-3 shadow-sm backdrop-blur-sm sm:p-5">
          <img
            src="/media/web/SO/so-mermaid.png"
            alt="Information architecture diagram detailing the four pillars of a solution blueprint"
            loading="lazy"
            className="h-auto w-full rounded-xl object-contain"
          />
        </div>
      </section>

      {/* Metrics */}
      <section
        id="metrics"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div>
            <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
              Metrics
            </p>
            <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
              Research tracking &amp; prioritization
            </h2>
            <p className="mt-4 text-base leading-8 text-gray-700">
              Dashboards similar to this—filled with real confidential
              enterprise data—were used to inform the design, track stakeholder
              interviews and completion milestones, and prioritize high-impact
              usability gaps.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/80 p-3 shadow-sm backdrop-blur-sm sm:p-4">
            <img
              src="/media/web/SO/metrics.png"
              alt="Research and delivery metrics dashboard mockup illustrating milestone tracking and issue prioritization"
              loading="lazy"
              className="h-auto w-full rounded-xl object-contain"
            />
          </div>
        </div>
      </section>

      {/* Wireframes */}
      <section
        id="wireframes"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
          Wireframes
        </p>
        <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
          Low-fidelity &amp; screen explorations
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-gray-700">
          Early structural layouts and multi-screen explorations mapping key
          hub workflows, directory views, and ownership settings.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {WIREFRAMES.map((frame) => (
            <figure
              key={frame.src}
              className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/75 p-4 shadow-sm backdrop-blur-sm"
            >
              <img
                src={frame.src}
                alt={frame.alt}
                loading="lazy"
                className="h-auto w-full rounded-xl object-contain"
              />
              <figcaption className="mt-3 text-sm font-medium text-gray-600">
                {frame.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Design Tokens */}
      <section
        id="design-tokens"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div>
            <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
              Design Tokens
            </p>
            <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
              UI system, palettes &amp; variants
            </h2>
            <p className="mt-4 text-base leading-8 text-gray-700">
              Defined a Figma design token system covering primary and
              secondary color palettes, interactive button states, and modular
              card components to keep workflows consistent across the hub.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/80 p-3 shadow-sm backdrop-blur-sm sm:p-4">
            <img
              src="/media/web/SO/SO-design.png"
              alt="Figma design tokens showing color palettes, button variants, and card wireframes for Solution Owners Hub"
              loading="lazy"
              className="h-auto w-full rounded-xl object-contain"
            />
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section
        id="tech-stack"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
          Tech Stack
        </p>
        <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
          Technology Stack
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-gray-700">
          Technology stack utilized properitary development tools and frameworks. Microsoft Azure was used for cloud infrastructure and deployment and Microsoft Visual Studio Code was used for code editing and development. 
        </p>
      </section>
    </main>
  );
}
