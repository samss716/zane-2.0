import { useNavigate } from "react-router-dom";
import { saveScrollPosition } from "../utils/scrollMemory.js";

export default function PortfolioPanels() {
  const navigate = useNavigate();

  const openRoute = (path) => {
    saveScrollPosition("/", window.scrollY);
    navigate(path);
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12 py-8 md:py-10">
      
      {/* Heading */}
      <div className="mb-7">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Portfolio Works
        </h2>
        <p className="mt-2 text-gray-600">Explore my projects!</p>
      </div>

      {/* Grid */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-2">
        <Card
          imageSrc="/media/espresso/Trial4.png"
          title="3D Works & Animations"
          imageScaleClass="scale-[1.3]"
          imageAspectClass="aspect-[945/1021] h-full mx-auto"
          imageMaskStyle={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
          }}
          cardBackdropStyle={{
            background: [
              "linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 45%, rgba(0,0,0,0.025) 100%)",
              "linear-gradient(180deg, #d7d9db 0%, #dddfe1 38%, #e2e3e5 56%, #eaeaea 69%, #e6e6e6 100%)",
            ].join(", "),
          }}
          onClick={() => openRoute("/portfolio/3d-models")}
        /> 
         <Card
          imageSrc="/media/web/letters/letters-cover.png"
          title="Web Designs & Case Studies"
          onClick={() => openRoute("/web-design")}
        />
        <Card
          imageSrc="/shaders/normal.jpeg"
          title="Shaders"
          onClick={() => {
            saveScrollPosition("/", window.scrollY);
            window.location.href = "/shaders/index.html";
          }}
        />
        <Card
          imageSrc="/media/traditional/bird.jpeg"
          title="Traditional Works"
          imagePositionClass="object-[center_8%]"
          onClick={() => openRoute("/traditional/portraits")}
        />
      </div>
    </section>
  );
}

function Card({
  title,
  imageSrc,
  onClick,
  imageAspectClass = "inset-0 w-full h-full",
  imagePositionClass = "object-center",
  imageScaleClass = "",
  imageMaskStyle,
  cardBackdropStyle,
}) {
  return (
    <button
      onClick={onClick}
      className="port-card group relative w-full h-64 rounded-2xl overflow-hidden"
    >
      <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
        {cardBackdropStyle && (
          <div className="absolute inset-0" style={cardBackdropStyle} aria-hidden="true" />
        )}
        <div
          className={`relative overflow-hidden ${imageAspectClass} ${imageScaleClass}`}
          style={imageMaskStyle}
        >
          <img
            src={imageSrc}
            alt={title}
            className={`h-full w-full object-cover ${imagePositionClass}`}
          />
        </div>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex items-end justify-center text-center p-6">
        <div>
          <h3 className="text-white text-xl md:text-2xl font-semibold tracking-tight">
            {title}
          </h3>
          <p className="mt-1 text-sm text-white/80">
            View Projects →
          </p>
        </div>
      </div>
    </button>
  );
}