import { useEffect, useLayoutEffect, useState } from "react";
import "../styles/loader.css";

const LOGO = ["L", "A", "."]; 
const MIN_MS = 1500; 
const MAX_MS = 4000; 

const reduceMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Loader() {
  const [phase, setPhase] = useState(reduceMotion ? "done" : "show");

  useLayoutEffect(() => {
    if (reduceMotion) return;
    document.documentElement.classList.add("is-loading");
    return () => document.documentElement.classList.remove("is-loading");
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    const start = performance.now();
    let started = false;
    let exitTimer;
    let maxTimer;

    const begin = () => {
      if (started) return;
      started = true;
      clearTimeout(maxTimer);
      window.removeEventListener("load", begin);
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      exitTimer = setTimeout(() => setPhase("exit"), wait);
    };

    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin);
    maxTimer = setTimeout(begin, MAX_MS);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(maxTimer);
      window.removeEventListener("load", begin);
    };
  }, []);

  // Stop the page from scrolling behind the loader
  useEffect(() => {
    if (phase !== "show") return;
    const block = (e) => e.preventDefault();
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    return () => {
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "exit") return;
    document.documentElement.classList.remove("is-loading");
    const fallback = setTimeout(() => setPhase("done"), 1400);
    return () => clearTimeout(fallback);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className={`loader${phase === "exit" ? " exit" : ""}`}
      role="status"
      aria-label="Loading"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget && e.animationName === "loaderExit") {
          setPhase("done");
        }
      }}
    >
      <div className="loader-inner">
        <div className="loader-logo" aria-hidden="true">
          {LOGO.map((ch, i) => (
            <span key={i} className={ch === "." ? "dot" : undefined}>
              {ch}
            </span>
          ))}
        </div>
        <div className="loader-bar" aria-hidden="true" />
      </div>
    </div>
  );
}