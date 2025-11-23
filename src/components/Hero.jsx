import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <h1>Hello, I’m <span>Rajeswari</span> 👋</h1>
      <p className="typing">Frontend Developer & React JS Enthusiast</p>
      <a href="/CV.pdf" download className="resume-btn">Download Resume</a>
    </section>
  );
}

export default Hero;
