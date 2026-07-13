import React from "react";
import { FaLinkedin, FaEnvelope } from "react-icons/fa";
import { PROFILE } from "../config";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <nav className="footer__links" aria-label="Footer navigation">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">My Skills</a>
        <a href="#projects">Portfolio</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="footer__socials">
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
        >
          <FaLinkedin />
        </a>
        <a href={`mailto:${PROFILE.email}`} aria-label="Send email">
          <FaEnvelope />
        </a>
      </div>

      <p className="footer__copy">
        Copyright &copy; {year} {PROFILE.name}. All right reserved.
      </p>
    </footer>
  );
}

export default Footer;
