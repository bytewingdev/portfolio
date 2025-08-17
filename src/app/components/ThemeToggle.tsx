"use client";

export default function ThemeToggle() {
  return (
    <button
      onClick={() => document.documentElement.classList.toggle("dark")}
      className="
        fixed bottom-6 right-6 z-[9999]
        px-4 py-2 rounded-xl
        border-4 border-red-500
        bg-yellow-300 text-black
        shadow-[0_0_0_6px_rgba(0,0,0,0.3)]
        font-bold
      "
      style={{ pointerEvents: "auto" }}
      aria-label="Toggle Theme"
    >
      TOGGLE
    </button>
  );
}
