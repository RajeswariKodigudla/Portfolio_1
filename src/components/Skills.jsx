import React from "react";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiDjango,
  SiFastapi,
  SiMysql,
  SiSqlite,
  SiGit,
  SiGithub,
  SiPostman,
  SiJupyter,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiRender,
} from "react-icons/si";
import { BsCodeSlash, BsCloud } from "react-icons/bs";
import "./Skills.css";

const programmingSkills = [
  { name: "Python", icon: <SiPython /> },
  { name: "JavaScript (ES6)", icon: <SiJavascript /> },
  { name: "TypeScript", icon: <SiTypescript /> },
];

const webSkills = [
  { name: "HTML5", icon: <SiHtml5 /> },
  { name: "CSS3", icon: <SiCss /> },
  { name: "React.js", icon: <SiReact /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "Django", icon: <SiDjango /> },
  { name: "FastAPI", icon: <SiFastapi /> },
];

const coreSkills = [
  { name: "SQL", icon: <SiMysql /> },
  { name: "SQLite", icon: <SiSqlite /> },
  { name: "REST APIs & HTTP", icon: <BsCloud /> },
  { name: "Client-server architecture", icon: <BsCloud /> },
  { name: "OOP fundamentals", icon: <BsCodeSlash /> },
  { name: "Data structures & algorithms", icon: <BsCodeSlash /> },
  { name: "Asynchronous programming", icon: <BsCodeSlash /> },
  { name: "Debugging", icon: <BsCodeSlash /> },
];

const dataSkills = [
  { name: "Machine Learning", icon: <BsCodeSlash /> },
  { name: "NLP & TF-IDF", icon: <BsCodeSlash /> },
  { name: "Scikit-learn", icon: <SiScikitlearn /> },
  { name: "Pandas", icon: <SiPandas /> },
  { name: "NumPy", icon: <SiNumpy /> },
];

const toolSkills = [
  { name: "Git", icon: <SiGit /> },
  { name: "GitHub", icon: <SiGithub /> },
  { name: "Visual Studio Code", icon: <BsCodeSlash /> },
  { name: "Jupyter Notebook", icon: <SiJupyter /> },
  { name: "Postman", icon: <SiPostman /> },
  { name: "Render", icon: <SiRender /> },
  { name: "ChatGPT", icon: <BsCodeSlash /> },
  { name: "GitHub Copilot", icon: <BsCodeSlash /> },
  { name: "Cursor", icon: <BsCodeSlash /> },
  { name: "Claude Code", icon: <BsCodeSlash /> },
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
          <SkillCard title="Programming Languages" skills={programmingSkills} />
          <SkillCard title="Web & Backend" skills={webSkills} />
          <SkillCard title="Databases & Core Concepts" skills={coreSkills} />
          <SkillCard title="Data & Machine Learning" skills={dataSkills} />
          <SkillCard title="Tools & Platforms" skills={toolSkills} />
        </div>
      </div>
    </section>
  );
}

export default Skills;
