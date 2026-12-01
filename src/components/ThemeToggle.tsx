"use client";

import { MoonIcon, SunIcon } from "./icons";

// Runs in <head> before paint so a saved light theme never flashes dark.
export const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

// Icons swap via the `light:` CSS variant, so the button needs no React state (and no hydration mismatch).
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    if (next === "light") root.dataset.theme = "light";
    else delete root.dataset.theme;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode: the switch still works for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      title="Switch between light and dark mode"
      className="grid size-9 place-items-center rounded-full border border-rule text-haze transition-colors hover:border-sodium hover:text-ink"
    >
      <SunIcon className="size-[18px] light:hidden" />
      <MoonIcon className="hidden size-[18px] light:block" />
    </button>
  );
}
