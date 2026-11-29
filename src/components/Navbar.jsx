import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useBreakpoint } from "../hooks/useBreakpoint";
import { scrollToSection, setScrollTarget } from "./ui/scrollTo";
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
  const navigate = useNavigate();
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

  const goTo = (e, id) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;

    e.preventDefault();
    setMenuOpen(false);

    if (pathname === "/") {
      scrollToSection(id);
    } else {
      setScrollTarget(id);
      navigate("/");
    }
  };

  return (
    <header>
      <h2>LA.</h2>

      {(!isMobile || menuOpen) && (
        <nav className={isMobile ? "nav-mobile" : ""}>
          {links.map(({ id, label }) => (
            <Link
              key={id}
              to="/"
              className={activeSection === id ? "active" : ""}
              aria-label={label}
              onClick={(e) => goTo(e, id)}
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