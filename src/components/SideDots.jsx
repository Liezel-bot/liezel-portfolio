import { useEffect, useState } from "react";
import "./styles/sidedots.css";

export default function SideDots() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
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
  }, []);

  return (
    <div className="dots">
      <a
        href="#hero"
        className={activeSection === "hero" ? "active" : ""}
        aria-label="Home"
      />

      <a
        href="#projects"
        className={activeSection === "projects" ? "active" : ""}
        aria-label="Projects"
      />

      <a
        href="#contact"
        className={activeSection === "contact" ? "active" : ""}
        aria-label="Contact"
      />
    </div>
  );
}