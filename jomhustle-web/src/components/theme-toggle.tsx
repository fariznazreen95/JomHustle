"use client";

import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  // treat anything that's not "dark" as light
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="h-8 w-8 rounded-full border border-white/20 bg-white/5
                 flex items-center justify-center text-xs
                 text-white hover:border-[#22D3EE] hover:text-[#22D3EE]
                 transition"
      aria-label="Toggle theme"
    >
      {isDark ? "☀" : "🌙"}
    </button>
  );
}
