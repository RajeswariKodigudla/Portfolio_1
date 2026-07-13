import React from "react";
import { HiBadgeCheck, HiFolderOpen, HiAcademicCap } from "react-icons/hi";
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
                <HiBadgeCheck className="about__card-icon" />
                <span className="about__card-value">
                  Python Full Stack Developer
                </span>
              </div>

              <div className="about__card">
                <HiFolderOpen className="about__card-icon" />
                <span className="about__card-value">5+ Projects</span>
              </div>

              <div className="about__card">
                <HiAcademicCap className="about__card-icon" />
                <span className="about__card-value">3 Internships</span>
              </div>
            </div>

            <p className="about__bio">
              Hi, I'm <strong>{PROFILE.name}</strong>, a passionate and
              enthusiastic <strong>{PROFILE.title}</strong> with a Bachelor's
              degree in Computer Science and Engineering. I have a strong
              foundation in Python, React, Django, JavaScript, SQL, HTML, and
              CSS, and I enjoy building responsive, scalable, and user-friendly
              web applications.
            </p>

            <p className="about__bio">
              I have completed hands-on projects including a Personal Portfolio,
              Weather Application, Calculator App, To-Do List, and a Machine
              Learning-based Fake News Detection System. These projects enhanced
              my knowledge of front-end development, back-end development, REST
              APIs, databases, debugging, and problem-solving.
            </p>

            <p className="about__bio">
              I have successfully completed internships in <strong>Python Programming</strong>,
              <strong> Full Stack Development</strong>, and <strong>Data Science</strong>,
              where I gained practical experience in software development,
              coding standards, teamwork, and real-world project implementation.
            </p>

            <p className="about__bio">
              As a motivated fresher, I am eager to start my career as a
              Software Engineer and contribute to innovative projects while
              continuously learning new technologies. My goal is to build
              reliable, high-quality applications that create value for users
              and organizations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;