import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { useGitHub } from "../hooks/useGitHub";
import "./Projects.css";

function formatName(name) {
  return name.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function Projects() {
  const { repos, loading } = useGitHub();

  return (
    <section className="projects" id="projects">
      <div className="section-container">
        <div className="section-header">
          <p>My Recent Work</p>
          <h2>Project</h2>
        </div>

        {loading ? (
          <div className="projects__grid">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="project-card project-card--skeleton" />
            ))}
          </div>
        ) : (
          <div className="projects__grid">
            {repos.map((repo) => (
              <article key={repo.id || repo.name} className="project-card">
                <div className="project-card__image-wrap">
                  <img
                    src={repo.image}
                    alt={formatName(repo.name)}
                    className="project-card__image"
                    loading="lazy"
                  />
                </div>

                <div className="project-card__footer">
                  <h3 className="project-card__title">{formatName(repo.name)}</h3>
                  <div className="project-card__links">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__link"
                      aria-label={`${formatName(repo.name)} on GitHub`}
                    >
                      <FaGithub />
                    </a>
                    {repo.demo_url && (
                      <a
                        href={repo.demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-card__link"
                        aria-label={`${formatName(repo.name)} live demo`}
                      >
                        <FaExternalLinkAlt />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
