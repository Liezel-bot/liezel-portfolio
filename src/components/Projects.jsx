import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import FadeIn from "./ui/FadeIn";
import { projects } from "../hooks/projectsData";
import "./styles/projects.css";

const reduceMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Projects() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const swipeStart = useRef(null);
  const count = projects.length;

  const go = (n, focus = false) => {
    const next = (n + count) % count;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onTabsKeyDown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1, true);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1, true);
    }
  };

  const onPointerDown = (e) => {
    swipeStart.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
  };

  const current = projects[active];

  const [section, setSection] = useState(null);

  useEffect(() => {
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => section.classList.toggle("show", entry.isIntersecting),
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [section]);

  return (
    <FadeIn>
      <section id="projects" ref={setSection} className="projects">
        <div className="projects-bgs" aria-hidden="true">
          {projects.map((p, i) => (
            <div
              key={p.id}
              className={`projects-bg${i === active ? " active" : ""}`}
              style={{ backgroundImage: `url(${p.image})` }}
            />
          ))}
        </div>

        <div className="projects-inner">
          <h2 className="projects-title">
            <span className="project-name">My</span> projects
          </h2>

          <div className="projects-slider">
            <div
              className="projects-tabs"
              role="tablist"
              aria-orientation="vertical"
              onKeyDown={onTabsKeyDown}
            >
              {projects.map((p, i) => (
                <button
                  key={p.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  id={`project-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-controls="project-panel"
                  aria-label={p.title}
                  tabIndex={i === active ? 0 : -1}
                  className="projects-tab"
                  onClick={() => setActive(i)}
                >
                  <span className="tab-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {i === active && !reduceMotion && (
                    <span
                      className="tab-progress"
                      onAnimationEnd={() => go(active + 1)}
                    />
                  )}
                </button>
              ))}
            </div>

            <div
              id="project-panel"
              role="tabpanel"
              aria-labelledby={`project-tab-${active}`}
              className="projects-panel"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (swipeStart.current = null)}
            >
              <div className="projects-copy" key={current.id}>
                <h3>{current.title}</h3>
                <span className="projects-line" />
                <p>{current.description}</p>
                <Link className="projects-btn" to={`/projects/${current.id}`}>
                  More Info
                </Link>
              </div>

              <div className="projects-media">
                {projects.map((p, i) => (
                  <img
                    key={p.id}
                    src={p.image}
                    alt={i === active ? `${p.title} preview` : ""}
                    draggable="false"
                    className={i === active ? "active" : undefined}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}