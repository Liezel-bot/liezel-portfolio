import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation(); // add key

  useEffect(() => {
    if (hash === "#hero") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      return;
    }

    if (hash) {
      const timer = setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView();
      }, 0);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash, key]); // add key

  return null;
}