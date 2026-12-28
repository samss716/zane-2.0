import { useRef, useState } from "react";
import CaseStudyHero from "../../components/CaseStudyHero.jsx";
import CaseStudySectionNav from "../../components/CaseStudySectionNav.jsx";
import CaseStudyOverview from "../../components/CaseStudyOverview.jsx";

function DraggableDocCard({ stageRef }) {
  const cardRef = useRef(null);
  const dragRef = useRef(null);
  const [open, setOpen] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerDown = (event) => {
    if (event.target.closest("button")) return;
    const card = cardRef.current;
    const stage = stageRef.current;
    if (!card || !stage) return;

    const stageRect = stage.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const pad = 8;
    const baseLeft = cardRect.left - offset.x;
    const baseTop = cardRect.top - offset.y;

    const minX = stageRect.left + pad - baseLeft;
    const maxX = Math.max(minX, stageRect.right - pad - cardRect.width - baseLeft);
    const minY = stageRect.top + pad - baseTop;
    const maxY = Math.max(minY, stageRect.bottom - pad - cardRect.height - baseTop);

    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      originX: offset.x,
      originY: offset.y,
      minX,
      maxX,
      minY,
      maxY,
    };
    setDragging(true);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag) return;

    const nextX = Math.min(
      Math.max(drag.originX + (event.clientX - drag.startX), drag.minX),
      drag.maxX
    );
    const nextY = Math.min(
      Math.max(drag.originY + (event.clientY - drag.startY), drag.minY),
      drag.maxY
    );
    setOffset({ x: nextX, y: nextY });
  };

  const handlePointerEnd = () => {
    dragRef.current = null;
    setDragging(false);
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => {
          setOffset({ x: 0, y: 0 });
          setOpen(true);
        }}
        className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/10 bg-white/90 px-4 py-1.5 text-xs font-medium text-gray-800 shadow-sm backdrop-blur-md transition hover:bg-white sm:absolute sm:right-5 sm:top-5 sm:mt-0"
      >
        <span>Component documentation</span>
      </button>
    );
  }

  return (
    <div
      ref={cardRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      className={[
        "mt-4 w-full touch-none select-none rounded-2xl border border-black/10 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.12)] sm:absolute sm:right-5 sm:top-5 sm:mt-0 sm:w-80",
        dragging ? "cursor-grabbing" : "cursor-grab",
      ].join(" ")}
    >
      <div className="flex items-center justify-between border-b border-black/[0.08] px-4 py-3">
        <span className="text-sm font-semibold text-gray-900">
          Component documentation
        </span>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close component documentation"
          className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-gray-500 transition hover:bg-black/5 hover:text-gray-900"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="px-4 py-3.5 text-left">
        <p className="mb-1.5 text-xs font-medium text-gray-400">Description</p>
        <p className="text-sm leading-6 text-gray-800">
          Cart row established as a reusable component. This component allows editing of the name,
          prices, quantity, and optional 'add-ons' in the instance properties.
          Replace the Product photo image fill for another item. Prices and
          quantity are display values.
        </p>
      </div>
    </div>
  );
}

export default function ThePressCaseStudy() {
  const compStageRef = useRef(null);

  return (
    <main className="min-h-screen pt-20">
      <CaseStudyHero
        eyebrow="Case Study"
        title="The Press"
        subtitle="A mock ecommerce website for a panini deli & coffee roaster, designed to showcase their brand identity and product offerings through a intuitive and modern interface."
        video="/media/web/press/press.mp4"
      />

      <CaseStudySectionNav
        items={[
          { label: "Context", href: "#context" },
          { label: "Research", href: "#research" },
          { label: "Components", href: "#components" },
          { label: "Wireframes", href: "#wireframes" },
          { label: "Prototyping", href: "#prototyping" },
        ]}
      />

      <CaseStudyOverview
        overview="This project explores the design of a ecommerce website for a panini deli & coffee roaster, focused on documenting the problem space, design goals, research insights, and the evolution of branding."
        role="Product Designer / UI Designer / Frontend Developer"
        responsibilities={[
          "Defined the product direction and feature structure",
          "Designed interface flows and page layouts",
          "Built interactive frontend screens and reusable components",
        ]}
        impact={[
          "Created a clearer case-study presentation format for checkout flows and ecommerce UI",
          "Established a reusable layout system for future project pages",
        ]}
      />

      <section
        id="context"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
          Context
        </p>
        <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
          Project context
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-gray-700">
          This project began as an exploration of playful brand identity translated into a cohesive digital shopping experience. Inspired by the concepts of a traditional printing press, vintage newspapers, and the familiarity of a neighborhood deli, the concept plays on the double meaning of “press” as both the panini press and the printed page.
         

The visual direction draws from old newsstands and newspaper culture, incorporating a newsboy-inspired aesthetic that carries through the brand's typography, layouts, and packaging concept. Paninis are envisioned as being wrapped in newspaper-style paper, extending the identity beyond the digital storefront and creating a recognizable experience from purchase to delivery.
       
       The current website serves as an initial proof of concept, with its e-commerce experience focused primarily on the coffee-roasting side of the business. While the broader vision is a combined panini deli and coffee roaster, the existing interface establishes the foundation for that experience. Future development will expand the storefront to incorporate the deli menu, panini offerings, and newspaper-inspired packaging, bringing the full concept of The Press Deli to life.
        </p>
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
           The project involved a comprehensive exploration of the brand's visual identity, user needs, and market trends to inform the design decisions and create a cohesive digital experience. I conducted competitve analysis 
          across various competitors to identify best practices and opportunities for differentiation.
        </p>
      </section>

      {/* Components + Draggable Figma Documentation Card */}
      <section
        id="components"
        className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 font-bricolage text-sm font-semibold uppercase tracking-[0.14em] text-[#4c79e6]">
              Components
            </p>
            <h2 className="font-bricolage text-2xl tracking-tight text-gray-900 sm:text-3xl">
              Typography, tokens &amp; reusable cart row
            </h2>
          </div>
          <p className="text-xs font-medium text-gray-500">
            Drag the Figma component card to inspect the board
          </p>
        </div>

        <div
          ref={compStageRef}
          className="relative mt-8 overflow-hidden rounded-2xl border border-black/[0.06] bg-white/75 p-3 shadow-sm backdrop-blur-sm sm:p-4"
        >
          <img
            src="/media/web/press/press-comp.png"
            alt="The Press typography specimens, color palette, quantity button variants, and reusable cart row component"
            loading="lazy"
            draggable={false}
            className="h-auto w-full rounded-xl object-contain"
          />

          <DraggableDocCard stageRef={compStageRef} />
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
          Desktop &amp; mobile layout structure
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-gray-700">
          Responsive homepage, menu, and multi-step cart checkout wireframes
          mapping editorial imagery and ordering flows across desktop and
          mobile.
        </p>

        <figure className="mt-8 overflow-hidden rounded-2xl border border-black/[0.06] bg-white/75 p-3 shadow-sm backdrop-blur-sm sm:p-4">
          <img
            src="/media/web/press/press-wireframe.png"
            alt="The Press desktop and iPhone 16 wireframes covering home, menu, and cart checkout flows"
            loading="lazy"
            className="h-auto w-full rounded-xl object-contain"
          />
        </figure>
      </section>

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
          Wireframes, prototypes, interaction ideas, and iteration notes to be documented and refined throughout the design process.
        </p>
      </section>
    </main>
  );
}
