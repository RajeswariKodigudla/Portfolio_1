import React from "react";
import "./Projects.css";

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2>My Projects</h2>
      <div className="projects-grid">

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>React-based personal portfolio with animations.</p>
          <a href="https://github.com/RajeswariKodigudla/Portfolio.git" target="_blank" rel="noopener noreferrer">
            🔗 View Project
          </a>
        </div>

        <div className="project-card">
          <h3>To Do List</h3>
          <p>Built task manager with local storage and CRUD functionalities in React.</p>
          <a href="https://github.com/RajeswariKodigudla/To_Do_List.git" target="_blank" rel="noopener noreferrer">
            🔗 View Project
          </a>
        </div>

        <div className="project-card">
          <h3>Personal Finance Tracker</h3>
          <p>Track income, expenses & monthly progress.</p>
          <a href="https://github.com/RajeswariKodigudla/personal-finance-tracker.git" target="_blank" rel="noopener noreferrer">
            🔗 View Project
          </a>
        </div>

        <div className="project-card">
          <h3>Json Tree Visualizer</h3>
          <p>Created JSON visualizer converting raw data into interactive tree structure.</p>
          <a href="https://github.com/RajeswariKodigudla/json-tree-visualizer.git" target="_blank" rel="noopener noreferrer">
            🔗 View Project
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;
