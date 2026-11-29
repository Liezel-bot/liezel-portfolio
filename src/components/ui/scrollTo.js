let pending = null;

export const setScrollTarget = (id) => {
  pending = id;
};
export const getScrollTarget = () => pending;
export const clearScrollTarget = () => {
  pending = null;
};

export function scrollToSection(id, behavior = "smooth") {
  if (id === "hero") {
    window.scrollTo({ top: 0, left: 0, behavior });
    return true;
  }

  const el = document.getElementById(id);
  if (!el) return false;

  el.scrollIntoView({ behavior, block: "start" });
  return true;
}