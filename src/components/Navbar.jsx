import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useBreakpoint } from "../hooks/useBreakpoint";
import "./styles/navbar.css";
import "./styles/fonts.css";
import ThemeToggleButton from "./ui/ThemeToggleButton";

const links = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { isMobile } = useBreakpoint();

  useEffect(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("projects");
      return;
    }

    const sections = document.querySelectorAll("section");

    const handleScroll = () => {
      const viewportCenter = window.innerHeight / 2;

      let closestSection = "hero";
      let closestDistance = Infinity;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestSection = section.id;
        }
      });

      setActiveSection(closestSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  return (
    <header>
      <h2>LA.</h2>

      {(!isMobile || menuOpen) && (
        <nav className={isMobile ? "nav-mobile" : ""}>
          {links.map(({ id, label }) => (
            <Link
              key={id}
              to={`/#${id}`}
              className={activeSection === id ? "active" : ""}
              aria-label={label}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}

      <div className="nav-actions">
        <ThemeToggleButton />

        {isMobile && (
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        )}
      </div>
    </header>
  );
}