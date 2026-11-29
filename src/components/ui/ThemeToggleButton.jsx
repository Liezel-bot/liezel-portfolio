import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const STORAGE_KEY = "theme";

const readSaved = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; 
  }
};

const save = (dark) => {
  try {
    localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light");
  } catch {

  }
};

export default function ThemeToggleButton({ className = "" }) {
  const [isDark, setIsDark] = useState(() => {
    const saved = readSaved();
    if (saved) return saved === "dark";
    return !document.body.classList.contains("light");
  });

  useEffect(() => {
    document.body.classList.toggle("light", !isDark);
  }, [isDark]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        setIsDark(e.newValue === "dark");
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    save(next);
  };

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`}
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        fill="currentColor"
        strokeLinecap="round"
        viewBox="0 0 32 32"
      >
        <clipPath id="skiper-btn-2">
          <motion.path
            initial={false}
            animate={{
              y: isDark ? 10 : 0,
              x: isDark ? -12 : 0,
            }}
            transition={{
              ease: "easeInOut",
              duration: 0.35,
            }}
            d="M0-5h30a1 1 0 0 0 9 13v24H0Z"
          />
        </clipPath>

        <g clipPath="url(#skiper-btn-2)">
          <motion.circle
            initial={false}
            animate={{
              r: isDark ? 10 : 8,
            }}
            transition={{
              ease: "easeInOut",
              duration: 0.35,
            }}
            cx="16"
            cy="16"
          />

          <motion.g
            initial={false}
            animate={{
              rotate: isDark ? -100 : 0,
              scale: isDark ? 0.5 : 1,
              opacity: isDark ? 0 : 1,
            }}
            transition={{
              ease: "easeInOut",
              duration: 0.35,
            }}
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M16 5.5v-4" />
            <path d="M16 30.5v-4" />
            <path d="M1.5 16h4" />
            <path d="M26.5 16h4" />
            <path d="m23.4 8.6 2.8-2.8" />
            <path d="m5.7 26.3 2.9-2.9" />
            <path d="m5.8 5.8 2.8 2.8" />
            <path d="m23.4 23.4 2.9 2.9" />
          </motion.g>
        </g>
      </svg>
    </button>
  );
}