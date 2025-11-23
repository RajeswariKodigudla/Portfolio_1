import React, { useState, useEffect } from "react";
import "./BackToTop.css";

function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const scroll = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);

  return show && <button className="scroll-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>;
}

export default BackToTop;
