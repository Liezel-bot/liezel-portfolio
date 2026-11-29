import { useEffect, useRef } from "react";

const THRESHOLDS = Array.from({ length: 51 }, (_, i) => i / 50);

export default function useFadeIn() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.intersectionRect.height; 
        const total = entry.boundingClientRect.height;

        const showAt = Math.min(total * 0.4, window.innerHeight * 0.35);
  
        const hideAt = Math.max(0, Math.min(showAt * 0.6, showAt - 70));

        if (visible >= showAt) el.classList.add("show");
        else if (visible <= hideAt) el.classList.remove("show");
      },
      { threshold: THRESHOLDS }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}