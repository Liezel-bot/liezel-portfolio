import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  clearScrollTarget,
  getScrollTarget,
  scrollToSection,
} from "./scrollTo";

export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    let target = getScrollTarget();

    if (!target && hash) {
      target = hash.slice(1);
      window.history.replaceState(
        window.history.state,
        "",
        pathname + window.location.search
      );
    }

    if (!target) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }

    let tries = 0;
    let raf;

    const run = () => {
      if (scrollToSection(target, "instant")) {
        clearScrollTarget();
        return;
      }
      if (tries++ < 30) raf = requestAnimationFrame(run);
      else clearScrollTarget();
    };

    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash, key]);

  return null;
}