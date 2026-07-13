import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { HiDownload, HiArrowRight } from "react-icons/hi";
import { PROFILE } from "../config";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__socials">
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        <a href={`mailto:${PROFILE.email}`} aria-label="Email">
          <FaEnvelope />
        </a>
      </div>

      <div className="hero__layout section-container">
        <div className="hero__text">
          <p className="hero__greeting">Hello I'm</p>

          <h1 className="hero__name">{PROFILE.name}</h1>

          <p className="hero__title">{PROFILE.title}</p>

          <div className="hero__actions">
            <a href={PROFILE.resume} download className="btn btn-outline">
              <HiDownload /> Download CV
            </a>

            <a href="#contact" className="btn btn-filled">
              Let's Talk <HiArrowRight />
            </a>
          </div>
        </div>

        <div className="hero__image-wrapper">
          <img
            src={process.env.PUBLIC_URL + "/hero-image.png"}
            alt="Full Stack Developer at work"
            className="hero__image"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;