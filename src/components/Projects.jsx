import React from "react";
import { FaGithub } from "react-icons/fa";
import { FEATURED_REPOS } from "../config";
import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="section-container">
        <div className="section-header">
          <p>My Recent Work</p>
          <h2>Projects</h2>
        </div>

        <div className="projects__grid">
          {FEATURED_REPOS.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-card__content">
                <h3 className="project-card__title">{project.name}</h3>
                <p className="project-card__description">
                  {project.description}
                </p>
                <div
                  className="project-card__technologies"
                  aria-label="Technologies"
                >
                  {project.technologies.map((technology) => (
                    <span
                      className="project-card__technology"
                      key={technology}
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-card__footer">
                <a
                  href={project.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card__link"
                  aria-label={`${project.name} GitHub repository`}
                >
                  <FaGithub />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
