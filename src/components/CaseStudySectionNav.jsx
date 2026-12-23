import BackButton from "./BackButton.jsx";

export default function CaseStudySectionNav({
  items = [],
  backTo = "/web-design",
  backLabel = "Back to Web Design",
}) {
  return (
    <>
      <nav className="sticky top-16 z-30 border-y border-black/[0.06] bg-[#fffdf7]/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl gap-6 overflow-x-auto px-6 sm:px-8 lg:px-12">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap py-4 text-sm font-medium text-gray-500 transition-colors hover:text-[#4c79e6]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto w-full max-w-7xl px-6 pt-8 sm:px-8 lg:px-12">
        <BackButton to={backTo} label={backLabel} />
      </div>
    </>
  );
}