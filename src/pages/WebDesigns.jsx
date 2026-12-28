import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BackButton from "../components/BackButton.jsx";
import { saveScrollPosition } from "../utils/scrollMemory.js";

export default function WebDesigns() {
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => { 
    fetch("/data/web-projects.json")
      .then((r) => {
        if (!r.ok) throw new Error(`Fetch ${r.status}`);
        return r.json();
    })
      .then(setItems)
      .catch((e) => {
        console.error(e);
        setErr("Could not load web-projects.json");
        setItems([]);
    });
  }, []);

  return (
    <main className="relative min-h-screen pt-20">
      {/* Hero */}
<section className="relative isolate flex h-[30vh] items-center justify-center overflow-hidden bg-[#f5f5f5]">
  {/* Background image (on top of the bg color, behind text) */}
  <img
    src="/media/web/cafe.jpg"      
    alt=""
    aria-hidden="true"
    className="absolute inset-0 z-0 h-full w-full object-cover"
  />

  {/* overlay for readability */}
  <div className="absolute inset-0 z-[1] bg-black/10" />

  {/* Text */}
  <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-12 text-center text-white">
    <h1 className="font-bricolage text-4xl md:text-5xl tracking-tight">Web Design</h1>
    <p className="mt-3 text-gray-50 drop-shadow">case studies & interactive prototypes</p>
  </div>
</section>


      {/* Grid */}
      <section className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12 py-10">
        <div className="mb-6">
          <BackButton to="/" label="Back to Home" />
        </div>

        {err && <p className="mb-4 text-sm text-red-600">{err}</p>}

        <div className="grid gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(it => (
            <Card key={it.id} item={it} />
          ))}
        </div>
      </section>
    </main>
  );
}

function Card({ item }) {
  const fitClass =
    item.objectFit === "contain" ? "object-contain" : "object-cover";

  const mediaStyle = {
    ...(item.objectPosition ? { objectPosition: item.objectPosition } : {}),
    ...(item.scale || item.transformOrigin
      ? {
          transform: item.scale ? `scale(${item.scale})` : undefined,
          transformOrigin: item.transformOrigin || "center center",
        }
      : {}),
  };

  const inner = item.type === "video" ? (
    <video
      className={`w-full h-full ${fitClass}`}
      style={mediaStyle}
      src={item.thumb}
      muted
      loop
      playsInline
    />
  ) : (
    <img
      className={`w-full h-full ${fitClass}`}
      style={mediaStyle}
      src={item.thumb}
      alt={item.title}
    />
  );

  const content = (
    <div
      className="rounded-2xl overflow-hidden border border-black/5 shadow-sm aspect-[16/10]"
      style={item.bgColor ? { backgroundColor: item.bgColor } : undefined}
    >
      {inner}
    </div>
  );

  return item.href ? (
  <Link
    to={item.href}
    onClick={() => saveScrollPosition("/web-design", window.scrollY)}
    className="block group"
  >
    {content}
    <div className="mt-2 text-sm text-gray-700 group-hover:text-gray-900">
      {item.title}
    </div>
  </Link>
) : (
  <div>
    {content}
    <div className="mt-2 text-sm text-gray-700">{item.title}</div>
  </div>
);
}
