import { useEffect, useRef, useState } from "react";
import FadeIn from "./ui/FadeIn";
import "./styles/fonts.css";
import "./styles/hero.css"; 
import "./styles/home.css"; 

const EMAIL = "liezelannbcardente@gmail.com";

const gmailLink =
  `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}` +
  `&su=${encodeURIComponent("Greetings, Liezel!")}`;

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const icon = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const GithubIcon = () => (
  <svg {...icon}>
    <path d="M9 19c-4 1.2-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1-.3-3.400 1.300a11.700 11.700 0 0 0-6.200 0C6.600 2.800 5.600 3.100 5.600 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4.200 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21" />
  </svg>
);

const ResumeIcon = () => (
  <svg {...icon}>
    <path d="M8 4h11v13a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1h11v1a1 1 0 0 0 2 0V4" />
    <path d="M8 4v12M11 8h5M11 11.500h5" />
  </svg>
);

const MailIcon = () => (
  <svg {...icon}>
    <rect x="3" y="6" width="18" height="13" rx="3" />
    <path d="m3.500 8.500 8.500 6 8.500-6" />
  </svg>
);

const CapIcon = () => (
  <svg {...icon} width={14} height={14}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const links = [
  { label: "GitHub", href: "https://github.com/Liezel-bot", Icon: GithubIcon },
  { label: "Resume", href: "/resume/Cardente-Resume.pdf", Icon: ResumeIcon },
  { label: "Email", href: gmailLink, Icon: MailIcon },
];

const logo = (name) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;

const techStack = [
  {
    id: "python",
    name: "Python",
    icon: logo("python"),
    description:
      "A readable, general-purpose language for scripting, automation, data work, and backend development.",
  },
  {
    id: "react",
    name: "React",
    icon: logo("react"),
    description:
      "A JavaScript library for building fast, component-based user interfaces.",
  },
  {
    id: "mysql",
    name: "MySQL",
    icon: logo("mysql"),
    description:
      "A relational database for storing structured data and querying it with SQL.",
  },
  {
    id: "docker",
    name: "Docker",
    icon: logo("docker"),
    description:
      "Packages an app and its dependencies into containers so it runs the same everywhere.",
  },
  {
    id: "nodejs",
    name: "Node.js",
    icon: logo("nodejs"),
    description:
      "A JavaScript runtime for building servers and APIs outside the browser.",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    icon: logo("postgresql"),
    description:
      "An open-source relational database system used for reliable and scalable data storage.",
  },
  {
    id: "git",
    name: "Git",
    icon: logo("git"),
    description:
      "A distributed version control system used to track changes and manage software development workflows.",
  },
  {
    id: "html",
    name: "HTML",
    icon: logo("html5"),
    description:
      "The standard markup language used to structure content and interfaces on the web.",
  },
  {
    id: "css",
    name: "CSS",
    icon: logo("css3"),
    description:
      "A stylesheet language used to design, layout, and customize the appearance of web applications.",
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: logo("javascript"),
    description:
      "A programming language used to build interactive web applications and full-stack applications.",
  },
  {
    id: "vercel",
    name: "Vercel",
    icon: logo("vercel"),
    mono: true,
    description:
      "A cloud platform for deploying and hosting modern web applications and frontend projects.",
  },
  {
    id: "github",
    name: "GitHub",
    icon: logo("github"),
    mono: true,
    description:
      "A platform for hosting code, collaborating on projects, and managing Git repositories.",
  },
  {
    id: "SQLite",
    name: "SQLite",
    icon: logo("sqlite"),
    mono: true,
    description:
      "A lightweight, serverless, self-contained, and zero-configuration relational database management system (RDBMS) written in C.",
  },
];

export default function Home() {
  const [openId, setOpenId] = useState(null);

  const [section, setSection] = useState(null);
  const [arena, setArena] = useState(null);
  const itemRefs = useRef({});
  const pausedRef = useRef(false);

  useEffect(() => {
    const el = section;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("show", entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [section]);

  useEffect(() => {
    if (!arena) return;

    if (prefersReducedMotion) {
      arena.classList.add("static");
      return;
    }

    const els = techStack.map(({ id }) => itemRefs.current[id]);
    if (els.some((el) => !el)) return;

    const size = els[0].offsetWidth || 40;
    let W = arena.clientWidth;
    let H = arena.clientHeight;

    const balls = els.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    balls.forEach((b, i) => {
      for (let t = 0; t < 100; t++) {
        b.x = Math.random() * (W - size);
        b.y = Math.random() * (H - size);
        const clear = balls
          .slice(0, i)
          .every((o) => Math.hypot(o.x - b.x, o.y - b.y) > size + 4);
        if (clear) break;
      }
      const angle = Math.random() * Math.PI * 2;
      const speed = 25 + Math.random() * 25; 
      b.vx = Math.cos(angle) * speed;
      b.vy = Math.sin(angle) * speed;
    });

    const resizeObserver = new ResizeObserver(() => {
      W = arena.clientWidth;
      H = arena.clientHeight;
    });
    resizeObserver.observe(arena);

    let last = performance.now();
    let raf;

    const tick = (now) => {
      const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
      last = now;

      if (!W || !H) {
        W = arena.clientWidth;
        H = arena.clientHeight;
      }

      if (!pausedRef.current) {
        for (const b of balls) {
          b.x += b.vx * dt;
          b.y += b.vy * dt;

          if (b.x < 0) {
            b.x = 0;
            b.vx = Math.abs(b.vx);
          } else if (b.x > W - size) {
            b.x = Math.max(0, W - size);
            b.vx = -Math.abs(b.vx);
          }
          if (b.y < 0) {
            b.y = 0;
            b.vy = Math.abs(b.vy);
          } else if (b.y > H - size) {
            b.y = Math.max(0, H - size);
            b.vy = -Math.abs(b.vy);
          }
        }

        for (let i = 0; i < balls.length; i++) {
          for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i];
            const b = balls[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy);
            if (dist === 0 || dist >= size) continue;

            const nx = dx / dist;
            const ny = dy / dist;
            const approach = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
            if (approach > 0) {
              a.vx -= approach * nx;
              a.vy -= approach * ny;
              b.vx += approach * nx;
              b.vy += approach * ny;
            }
            const push = (size - dist) / 2;
            a.x -= nx * push;
            a.y -= ny * push;
            b.x += nx * push;
            b.y += ny * push;
          }
        }
      }

      balls.forEach((b, i) => {
        els[i].style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
      });
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
    };
  }, [arena]);

  const pause = (e) => {
    pausedRef.current = true;

    const li = e.currentTarget.closest("li");
    const box = arena.getBoundingClientRect();
    const rect = li.getBoundingClientRect();

    const half = 110; 
    const centerX = rect.left + rect.width / 2 - box.left;
    const shift =
      Math.max(0, half - centerX) + Math.min(0, box.width - (centerX + half));
    li.style.setProperty("--tip-shift", `${shift}px`);
  };

  const resume = () => {
    pausedRef.current = false;
  };

  const onMove = (e) => {
    if (prefersReducedMotion) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <FadeIn>
      <section
        ref={setSection}
        id="hero"
        className="hero home fade-in"
        onPointerMove={onMove}
      >
        <div className="hero-inner home-grid">
          <div className="home-side">
            <div className="home-photo">
              <img src="/images/liezel.webp" alt="Photo of Liezel" />
            </div>

            <div className="home-school">
            <span className="school-tag">
                <CapIcon />
                BSIT Student
            </span>

            <p className="school-name">
                Cebu Technological University
                <br />
                Ginatilan Extension Campus
            </p>
            </div>
        </div>
          <div className="home-main">
            <h1 className="hero-title">
              Hello, I’m <span className="hero-name">Liezel</span>.
            </h1>

            <p className="hero-sub">
              A full-stack developer focused on building modern, minimalist,
              and high-performance web applications. I combine clean,
              intuitive interfaces with reliable backend systems to create
              digital experiences that are both functional and scalable.
            </p>

            <div className="tech-panel">
              <h2 className="tech-title">Tech stack</h2>

              <ul className="tech-list" ref={setArena}>
                {techStack.map(({ id, name, icon, description, mono }) => (
                  <li
                    key={id}
                    ref={(el) => {
                      itemRefs.current[id] = el;
                    }}
                    className={`tech-item${openId === id ? " open" : ""}`}
                    onMouseEnter={pause}
                    onMouseLeave={() => openId === null && resume()}
                  >
                    <button
                      type="button"
                      className="tech-btn"
                      aria-label={name}
                      aria-describedby={`tip-${id}`}
                      onFocus={pause}
                      onBlur={() => {
                        setOpenId(null);
                        resume();
                      }}
                      onClick={(e) => {
                        if (openId === id) {
                          setOpenId(null);
                          resume();
                        } else {
                          setOpenId(id);
                          pause(e);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") {
                          setOpenId(null);
                          resume();
                        }
                      }}
                    >
                      <img
                        className={mono ? "mono" : undefined}
                        src={icon}
                        alt=""
                        width="32"
                        height="32"
                        draggable="false"
                      />
                    </button>

                    <span id={`tip-${id}`} role="tooltip" className="tech-tip">
                      <strong>{name}</strong>
                      {description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-keys">
              {links.map(({ label, href, Icon }) => {
                const isExternal =
                  href.startsWith("http") || href.endsWith(".pdf");
                return (
                  <a
                    key={label}
                    className="key"
                    href={href}
                    aria-label={label}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                  >
                    <span className="key-face">
                      <Icon />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}