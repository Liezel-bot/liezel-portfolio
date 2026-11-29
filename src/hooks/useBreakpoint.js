import { useState, useEffect } from "react";

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
};

export function useBreakpoint() {
  const getState = () => {
    const w = window.innerWidth;
    return {
      width: w,
      isMobile: w < breakpoints.md,
      isTablet: w >= breakpoints.md && w < breakpoints.lg,
      isDesktop: w >= breakpoints.lg,
    };
  };

  const [state, setState] = useState(getState);

  useEffect(() => {
    const onResize = () => setState(getState());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return state;
}