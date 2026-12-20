"use client";
import { useEffect } from "react";

const shortcuts = [
  { key: "D", label: "Theme", id: "theme" },
  { key: "R", label: "Replay", id: "replay" },
  { key: "F", label: "Focus FPS", id: "fps" },
  { key: "S", label: "Skills", id: "skills" },
];

export function Shortcuts() {
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.repeat ||
        !event.shiftKey ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      )
        return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest(
            'textarea,select,input:not([type="range"]),[role="textbox"]',
          ))
      )
        return;
      const action = shortcuts.find(
        (item) => item.key === event.key.toUpperCase(),
      );
      if (!action) return;
      const control = document.getElementById(action.id);
      if (!control) return;
      event.preventDefault();
      if (action.id !== "fps") control.click();
      if (action.id !== "theme") control.focus();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);
  return (
    <aside
      aria-label="Keyboard shortcuts"
      className="col-span-full flex flex-wrap justify-center gap-x-5 gap-y-2 border-t border-[var(--divider)] px-4 py-4 text-xs text-[var(--secondary-ink)]"
    >
      {shortcuts.map(({ key, label }) => (
        <span key={key}>
          <kbd className="mr-1 rounded border border-[var(--divider)] bg-[var(--canvas)] px-1.5 py-0.5 font-mono">
            Shift + {key}
          </kbd>{" "}
          {label}
        </span>
      ))}
    </aside>
  );
}
