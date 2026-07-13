import React from "react";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiReact,
  SiBootstrap,
  SiDjango,
  SiFastapi,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostman,
  SiJupyter,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
} from "react-icons/si";

import { BsCodeSlash } from "react-icons/bs";
import "./Skills.css";

const frontendSkills = [
  { name: "HTML5", icon: <SiHtml5 /> },
{ name: "CSS3", icon: <SiCss /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "React JS", icon: <SiReact /> },
  { name: "Bootstrap", icon: <SiBootstrap /> },
];

const backendSkills = [
  { name: "Python", icon: <SiPython /> },
  { name: "Django", icon: <SiDjango /> },
  { name: "FastAPI", icon: <SiFastapi /> },
  { name: "REST APIs", icon: <BsCodeSlash /> },
  { name: "SQL", icon: <SiMysql /> },
];

const mlSkills = [
  { name: "Machine Learning", icon: <BsCodeSlash /> },
  { name: "Scikit-learn", icon: <SiScikitlearn /> },
  { name: "Pandas", icon: <SiPandas /> },
  { name: "NumPy", icon: <SiNumpy /> },
  { name: "NLP", icon: <BsCodeSlash /> },
  { name: "Jupyter Notebook", icon: <SiJupyter /> },
];

const toolSkills = [
  { name: "Git", icon: <SiGit /> },
  { name: "GitHub", icon: <SiGithub /> },
  { name: "VS Code", icon: <BsCodeSlash /> },
  { name: "Postman", icon: <SiPostman /> },
];

function SkillCard({ title, skills }) {
  return (
    <div className="skills__card">
      <h3 className="skills__card-title">{title}</h3>

      <div className="skills__list">
        {skills.map((skill) => (
          <div className="skill-item" key={skill.name}>
            <span className="skill-item__icon">{skill.icon}</span>
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-container">
        <div className="section-header">
          <p>What Skills I Have</p>
          <h2>My Skills</h2>
        </div>

        <div className="skills__grid">
          <SkillCard title="Frontend Development" skills={frontendSkills} />
          <SkillCard title="Backend Development" skills={backendSkills} />
          <SkillCard title="Machine Learning" skills={mlSkills} />
          <SkillCard title="Tools & Platforms" skills={toolSkills} />
        </div>
      </div>
    </section>
  );
}

export default Skills;