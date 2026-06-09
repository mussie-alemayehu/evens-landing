"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const themeOptions = ["system", "light", "dark"] as const;

export function ThemeSwitcher() {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const { setTheme, theme, resolvedTheme } = useTheme();

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-background/90 p-1 backdrop-blur-sm"
      aria-label="Theme switcher"
      role="group"
    >
      {themeOptions.map((option) => {
        const active = mounted && theme === option;

        return (
          <button
            key={option}
            type="button"
            onClick={() => setTheme(option)}
            title={option}
            className={[
              "min-h-10 rounded-full px-3 text-[0.68rem] font-semibold tracking-[0.22em] transition-colors",
              active
                ? "bg-foreground text-background"
                : "text-foreground/58 hover:text-foreground",
            ].join(" ")}
            aria-pressed={active}
          >
            {option}
          </button>
        );
      })}
      <span
        className="hidden rounded-full border border-border/80 px-2 py-2 text-[0.62rem] font-medium tracking-[0.18em] text-foreground/58 md:inline-flex"
        aria-hidden={!mounted}
      >
        {mounted ? resolvedTheme : "system"}
      </span>
    </div>
  );
}
