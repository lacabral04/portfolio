import { useEffect, useState } from "react";
import { Moon, Sun } from "./Icons";

const STORAGE_KEY = "theme";
const THEME_COLORS = { light: "#FBF6EC", dark: "#14213A" };

function readStored() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function apply(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
}

/**
 * Sun/moon sticker that switches between light paper and the dark "night desk".
 * First visit follows the device setting; after a click, the choice is remembered.
 * (index.html applies the saved theme before the page draws, so there's no flash.)
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");

  useEffect(() => apply(theme), [theme]);

  // Follow the device setting live, until the visitor picks one themselves.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => {
      if (!readStored()) setTheme(e.matches ? "dark" : "light");
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const dark = theme === "dark";

  function toggle() {
    const next = dark ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode: the switch still works for this visit */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className="stk inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-sticker-paper text-on-sticker transition-transform duration-200 hover:-rotate-12 hover:scale-105"
    >
      {dark ? <Sun width="26" height="26" /> : <Moon />}
    </button>
  );
}
