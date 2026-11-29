import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../hooks/projectsData";
import "./styles/projectdetails.css";

const BACK_TO_PROJECTS = { pathname: "/", hash: "#projects" };

export default function ProjectDetails() {
  const { id } = useParams();
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];

  useEffect(() => {
    const previous = document.title;
    document.title = project
      ? `${project.title} | Liezel Cardente`
      : "Project not found | Liezel Cardente";

    return () => {
      document.title = previous;
    };
  }, [project]);

  if (!project) {
    return (
      <main className="project-details">
        <div className="pd-inner">
          <Link className="pd-back" to={BACK_TO_PROJECTS}>
            ← Back to projects
          </Link>
          <h1 className="pd-title">Project not found</h1>
          <p className="pd-lead">
            That project doesn't exist. Head back and pick another one.
          </p>
        </div>
      </main>
    );
  }

  const next = projects[(index + 1) % projects.length];

  return (
    <main className="project-details">
      <div className="pd-inner" key={project.id}>
        <Link className="pd-back" to={BACK_TO_PROJECTS}>
          <span>Back to</span>
          <strong>← Projects</strong>
        </Link>

        <h1 className="pd-title">{project.title}</h1>
        <p className="pd-lead">{project.description}</p>

        <div className="pd-cover">
          <img src={project.image} alt={`${project.title} preview`} />
        </div>

        <div className="pd-grid">
          <div className="pd-main">
            <h2>Overview</h2>
            <p>{project.overview}</p>

            {project.highlights?.length > 0 && (
              <>
                <h2>Highlights</h2>
                <ul>
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside className="pd-side">
            {project.tech?.length > 0 && (
              <div className="pd-block">
                <h2>Tech used</h2>
                <ul className="pd-tags">
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )}

            {(project.liveUrl || project.repoUrl) && (
              <div className="pd-block">
                <h2>Links</h2>
                <div className="pd-links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live demo ↗
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Source code ↗
                    </a>
                  )}
                </div>
              </div>
            )}
          </aside>
        </div>

        <Link className="pd-next" to={`/projects/${next.id}`}>
          <span>Next project</span>
          <strong>{next.title} →</strong>
        </Link>
      </div>
    </main>
  );
}