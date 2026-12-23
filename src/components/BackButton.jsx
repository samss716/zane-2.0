import { useNavigate } from "react-router-dom";

export default function BackButton({
  to = "/",
  label = "Back to Home",
  variant = "light",
  className = "",
}) {
  const navigate = useNavigate();

  const styles =
    variant === "dark"
      ? "border-white/25 bg-black/35 text-white/95 hover:bg-black/55"
      : "border-black/10 bg-white/75 text-gray-700 hover:bg-white hover:text-gray-900";

  return (
    <button
      type="button"
      onClick={() => navigate(to, { state: { restoreScroll: true } })}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium shadow-sm backdrop-blur-md transition sm:text-sm ${styles} ${className}`}
    >
      <span aria-hidden="true">←</span>
      <span>{label}</span>
    </button>
  );
}
