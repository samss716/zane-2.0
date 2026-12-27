import CaseStudyHero from "../../components/CaseStudyHero.jsx";
import CaseStudySectionNav from "../../components/CaseStudySectionNav.jsx";
import Counter from "../../components/Counter.jsx";

const RESPONSIBILITIES = [
  "Defined the application concept and feature structure",
  "Designed interface flows and page layouts",
  "Built interactive frontend animations and reusable components",
];

const IMPACT = [
  "Created a clearer case-study presentation format for portfolio work",
  "Explored full stack development by building a React frontend and Node.js backend, integrating AI tools and external APIs",
];

export default function BookClubCaseStudy() {
  return (
    <main className="min-h-screen pt-20">
      <CaseStudyHero
        eyebrow="Case Study"
        title="RoundTbl"
        subtitle="Designing a more social and intuitive reading experience created for book lovers and discussion enthusiasts."
        video="/media/web/rndtbl/book-club.mp4"
      />

      <CaseStudySectionNav
        items={[
          { label: "Overview", href: "#overview" },
          { label: "Group Circle", href: "#group-circle" },
          { label: "Context", href: "#context" },
          { label: "Research", href: "#research" },
          { label: "Design", href: "#design" },
          { label: "Prototyping", href: "#prototyping" },
          { label: "APIs", href: "#APIS" },
          { label: "Tech Stack & AI Integration", href: "#TechStack" },
        ]}
      />

      {/* Overview Split: Text Left + roundtbl.png Right, then full-width Responsibilities & Impact */}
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
                RoundTbl is a collaborative book club platform designed to
                foster open discussion and shared decision-making. Inspired by
                the symbolism of the Arthurian Round Table, the platform
                integrates AI-assisted conversation tools and API-driven book
                discovery to support equitable group engagement.
              </p>
            </div>

            <div>
              <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
                Role
              </p>
              <p className="text-base leading-8 text-gray-700">
                Product Designer / UI Designer / Application Developer
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/70 shadow-sm">
            <img
              src="/media/web/rndtbl/roundtbl.png"
              alt="RoundTbl design overview showing typography, color swatches, and screen explorations"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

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

      {/* Group Circle Component Video */}
      <section
        id="group-circle"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-12 lg:px-12"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          <div className="overflow-hidden rounded-2xl border border-black/[0.06] shadow-sm">
            <video
              src="/media/web/rndtbl/book-club.mp4"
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
              Group Circle Component
            </h2>
            <p className="mt-4 text-base leading-8 text-gray-700">
              Interactive round-table group layout where members sit equidistant
              around the shared reading selection, reinforcing equal voice and
              participatory discussion.
            </p>
          </div>
        </div>
      </section>

      {/* Context + Desktop & Mobile Group Views */}
      <section
        id="context"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
              Context
            </p>
            <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
              Project context
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-gray-700">
              Book clubs are inherently collaborative, yet many groups struggle
              to reach decisions that reflect the interests of all members.
              While groups are often organized around a shared goal, selecting
              books can become a point of friction.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-8 text-gray-700">
              This project explores how digital platforms can better support
              equitable participation in group decision-making. Inspired by the
              Arthurian Round Table—a symbol of equality and shared voice—I
              sought to create a centralized space where each member has an
              equal influence in shaping the group&apos;s reading experience. To
              support this, I introduced AI-assisted tools designed to
              facilitate balanced discussion, helping groups navigate differing
              preferences and reach more inclusive decisions.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-black/[0.06] shadow-sm">
            <img
              src="/media/web/rndtbl/rndtblsample.jpg"
              alt="RoundTbl inspiration and concept visual"
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        {/* rnd-tbl-grp alongside mobile grp view */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:mt-12 lg:grid-cols-[1.45fr_0.55fr] lg:gap-10">
          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/70 shadow-sm">
            <img
              src="/media/web/rndtbl/rnd-tbl-grp.png"
              alt="RoundTbl desktop group view showing reading progress and upcoming meeting"
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="mx-auto w-full max-w-xs overflow-hidden rounded-2xl border border-black/[0.06] bg-white/70 shadow-sm lg:max-w-none">
            <img
              src="/media/web/rndtbl/grp.png"
              alt="RoundTbl mobile group screen layout"
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section
        id="research"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
          Research
        </p>
        <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
          Research and insights
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-gray-700">
          User research, findings, and design reasoning.
        </p>

        {/* stats section */}
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <p className="text-4xl font-semibold text-gray-900">
              <Counter end={58} />
            </p>
            <p className="mt-2 text-sm text-gray-500">User Surveys</p>
          </div>

          <div>
            <p className="text-4xl font-semibold text-gray-900">
              <Counter end={10} />
            </p>
            <p className="mt-2 text-sm text-gray-500">Survey Questions</p>
          </div>

          <div>
            <p className="text-4xl font-semibold text-gray-900">
              <Counter end={80} />
            </p>
            <p className="mt-2 text-sm text-gray-500">User Engagements</p>
          </div>
        </div>

        {/* insight card */}
        <div className="mt-12 rounded-2xl border border-black/[0.06] bg-white/60 p-8 shadow-sm backdrop-blur-sm sm:p-10">
          <h3 className="text-lg font-semibold text-gray-900">Key Findings</h3>

          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Row 1 */}
            <div>
              <p className="text-2xl font-semibold text-gray-900">
                <Counter end={92} suffix="%" />
              </p>
              <p className="mt-2 text-sm text-gray-600">
                prefer structured group decision-making when choosing books
              </p>
            </div>

            <div>
              <p className="text-2xl font-semibold text-gray-900">
                <Counter end={85} suffix="%" />
              </p>
              <p className="mt-2 text-sm text-gray-600">
                feel current book selection processes are unfair or inconsistent
              </p>
            </div>

            <div>
              <p className="text-2xl font-semibold text-gray-900">
                <Counter end={78} suffix="%" />
              </p>
              <p className="mt-2 text-sm text-gray-600">
                want visibility into other members’ preferences
              </p>
            </div>

            {/* Row 2 */}
            <div>
              <p className="text-2xl font-semibold text-gray-900">
                <Counter end={81} suffix="%" />
              </p>
              <p className="mt-2 text-sm text-gray-600">
                are more engaged when voting is simple and transparent
              </p>
            </div>

            <div>
              <p className="text-2xl font-semibold text-gray-900">
                <Counter end={74} suffix="%" />
              </p>
              <p className="mt-2 text-sm text-gray-600">
                prefer digital tools over manual coordination
              </p>
            </div>

            <div>
              <p className="text-2xl font-semibold text-gray-900">
                <Counter end={69} suffix="%" />
              </p>
              <p className="mt-2 text-sm text-gray-600">
                want reminders and progress tracking for reading
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="design"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
          Design
        </p>
        <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
          Design and implementation
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-gray-700">
          Color palette, typography, and design system details.
        </p>

        <div className="mt-8 grid grid-cols-1 items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/70 p-4 shadow-sm">
            <img
              src="/media/web/rndtbl/rndtblclr.png"
              alt="RoundTbl color palette"
              loading="lazy"
              className="mx-auto h-56 w-full rounded-xl object-contain"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/70 p-4 shadow-sm">
            <img
              src="/media/web/rndtbl/rndtblcomp.png"
              alt="RoundTbl UI component system"
              loading="lazy"
              className="mx-auto h-56 w-full rounded-xl object-contain"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/70 p-4 shadow-sm sm:col-span-2 lg:col-span-1">
            <img
              src="/media/web/rndtbl/rndtbl-design.png"
              alt="RoundTbl group circle participant diagram"
              loading="lazy"
              className="mx-auto h-56 w-full rounded-xl object-contain"
            />
          </div>
        </div>
      </section>
{/*
      <section
        id="prototyping"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
          Prototyping
        </p>
        <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
          Prototyping and iteration
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-gray-700">
          Wireframes, prototypes, interaction ideas, and iteration notes to be
          documented and refined throughout the design process.
        </p>
      </section> */}

      <section
        id="APIS"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
          APIs
        </p>
        <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
          Integrating Google Books API for book search functionalities.
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white/70 shadow-sm">
            <img
              src="/media/web/rndtbl/gbapi.png"
              alt="Google Books API search integration screenshot"
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>
          {/*other api integration screenshots here*/}
        </div>
        <p className="mt-8 max-w-3xl text-base leading-8 text-gray-700">
          Integration using the Google Book Search allows users to search for
          books, supporting personalized organization.
        </p>
      </section>

      <section
        id="TechStack"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
          Tech Stack &amp; AI Integration
        </p>
        <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
          Technology Stack and AI Integration
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-gray-700">
          Technology Stack Details: React frontend, Node.js backend, AI tools
          (e.g., OpenAI API), and external book APIs (e.g., Google Books API).
          Discussion of how these technologies were integrated to support the
          platform&apos;s features and enhance the user experience.
        </p>
      </section>
    </main>
  );
}
