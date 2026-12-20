"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { setTheme } = useTheme();
  function toggle() {
    const dark = document.documentElement.classList.contains("dark");
    setTheme(dark ? "light" : "dark");
  }

  return (
    <Button
      variant="ghost"
      id="theme"
      aria-keyshortcuts="Shift+D"
      className="theme-switch h-11 cursor-pointer rounded-lg"
      onClick={toggle}
    >
      <span className="dark:hidden">
        <span className="sr-only">Switch to </span>Dark mode
      </span>
      <span className="hidden dark:inline">
        <span className="sr-only">Switch to </span>Light mode
      </span>
    </Button>
  );
}
