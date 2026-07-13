import React from "react";
import { HiCheckCircle } from "react-icons/hi";
import "./Skills.css";

const frontendSkills = ["HTML", "CSS", "JavaScript", "React JS"];

const backendSkills = ["Python", "Django", "Node JS", "SQL"];

function SkillItem({ name }) {
  return (
    <div className="skill-item">
      <HiCheckCircle className="skill-item__icon" />
      <span>{name}</span>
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
          <div className="skills__card">
            <h3 className="skills__card-title">Frontend Development</h3>
            <div className="skills__list">
              {frontendSkills.map((skill) => (
                <SkillItem key={skill} name={skill} />
              ))}
            </div>
          </div>

          <div className="skills__card">
            <h3 className="skills__card-title">Backend Development</h3>
            <div className="skills__list">
              {backendSkills.map((skill) => (
                <SkillItem key={skill} name={skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
