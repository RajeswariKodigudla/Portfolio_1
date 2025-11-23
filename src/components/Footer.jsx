import React, { useEffect } from "react";
import "./Footer.css";

const Footer = () => {
  useEffect(() => {
    const btn = document.querySelector(".back-btn");

    const handleScroll = () => {
      if (window.scrollY > 300) {
        btn.style.display = "block";
      } else {
        btn.style.display = "none";
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <p>© Rajeswari 2025 All Rights Reserved</p>
      <button className="back-btn" onClick={backToTop}>↑</button>
    </footer>
  );
};

export default Footer;
