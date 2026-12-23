export default function CaseStudySectionNav({ items = [] }) {
  return (
    <nav className="sticky top-16 z-30 border-y border-black/[0.06] bg-[#fffdf7]/80 backdrop-blur-md">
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
  );
}