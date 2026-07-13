import React from "react";
import { HiBadgeCheck, HiFolderOpen } from "react-icons/hi";
import { PROFILE } from "../config";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="section-container">
        <div className="section-header">
          <p>Get To Know</p>
          <h2>About me</h2>
        </div>

        <div className="about__grid">
          <div className="about__image-wrap">
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              className="about__image"
            />
          </div>

          <div className="about__info">
            <div className="about__cards">
              <div className="about__card">
                <HiBadgeCheck className="about__card-icon" />
                <span className="about__card-value">Fresher</span>
              </div>
              <div className="about__card">
                <HiFolderOpen className="about__card-icon" />
                <span className="about__card-value">Projects</span>
              </div>
            </div>

            <p className="about__bio">
              Hi, I'm <strong>{PROFILE.name}</strong>, a {PROFILE.title} with a
              B.Tech in Computer Science & Engineering. Outside of my academic
              and professional journey, I derive satisfaction from solving problems
              and turning ideas into working applications. Currently, I am
              immersing myself in full stack web development — building responsive
              frontends with HTML, CSS, JavaScript, and React JS, and powerful
              backends using Python, Django, Node JS, and SQL.
            </p>
            <p className="about__bio">
              I have completed hands-on projects including a Portfolio website,
              To Do List app, Calculator App, and Weather App. Being proactive,
              curious, and organized, I enjoy learning new technologies and
              delivering clean, user-friendly solutions. I'm eager to contribute
              my skills to innovative teams and grow as a developer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
