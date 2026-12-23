import React from "react";
import { HiBadgeCheck, HiCloud, HiAcademicCap } from "react-icons/hi";
import { PROFILE } from "../config";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="section-container">
        <div className="section-header">
          <p>Get To Know</p>
          <h2>About Me</h2>
        </div>

        <div className="about__grid">
          <div className="about__image-wrap">
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              className="about__image"
              loading="lazy"
            />
          </div>

          <div className="about__info">
            <div className="about__cards">
              <div className="about__card">
                <HiAcademicCap className="about__card-icon" />
                <span className="about__card-value">
                  B.Tech in Computer Science
                </span>
              </div>

              <div className="about__card">
                <HiBadgeCheck className="about__card-icon" />
                <span className="about__card-value">Full-Stack Python</span>
              </div>

              <div className="about__card">
                <HiCloud className="about__card-icon" />
                <span className="about__card-value">Deployed on Render</span>
              </div>
            </div>

            <p className="about__bio">
              I'm <strong>{PROFILE.name}</strong>, a Computer Science graduate
              trained in Full-Stack Python Development. I build responsive web
              applications with Python, Django, JavaScript, React, and SQL.
              My projects include an employee management system with
              authentication and role-based access, a machine-learning model
              for fake news detection, and a weather app using live APIs. After
              internships in Data Science and Python Programming, I'm seeking
              an entry-level Full-Stack Developer role where I can contribute
              and continue growing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;