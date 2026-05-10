"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSyncExternalStore } from "react";

type Theme = "light" | "dark" | "system";

const THEMES: Theme[] = ["light", "dark", "system"];

const next = (t: Theme): Theme => {
  const idx = THEMES.indexOf(t);
  return THEMES[(idx + 1) % THEMES.length];
};

const labels: Record<Theme, string> = {
  light: "Light",
  dark: "Dark",
  system: "System",
};

const subscribe = (cb: () => void) => {
  const handler = (e: StorageEvent) => {
    if (e.key === "ht-theme") cb();
  };
  window.addEventListener("storage", handler);
  window.addEventListener("ht-theme-change", cb);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("ht-theme-change", cb);
  };
};

const getSnapshot = (): Theme => {
  try {
    const v = window.localStorage.getItem("ht-theme");
    return v === "light" || v === "dark" || v === "system" ? v : "system";
  } catch {
    return "system";
  }
};

const getServerSnapshot = (): Theme => "system";

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const mounted = typeof window !== "undefined";

  const cycle = () => {
    const n = next(theme);
    document.documentElement.dataset.theme = n;
    try {
      window.localStorage.setItem("ht-theme", n);
    } catch {}
    window.dispatchEvent(new Event("ht-theme-change"));
  };

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Theme: ${labels[theme]}. Click to change.`}
      title={`Theme — ${labels[theme]}`}
      className="group relative inline-flex h-8 w-8 items-center justify-center text-foreground transition-opacity hover:opacity-70"
    >
      <span aria-hidden className="sr-only">{labels[theme]}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mounted ? theme : "init"}
          aria-hidden
          initial={{ opacity: 0, rotate: -45, scale: 0.9 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 45, scale: 0.9 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Icon theme={theme} />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function Icon({ theme }: { theme: Theme }) {
  if (theme === "light") return <SunIcon />;
  if (theme === "dark") return <MoonIcon />;
  return <SystemIcon />;
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
    </svg>
  );
}

function SystemIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square">
      <rect x="3" y="4" width="18" height="13" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}
