import React, { useState, useEffect } from "react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.scrollY > 300) setIsVisible(true);
    else setIsVisible(false);
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          style={{
            position: "fixed",
            bottom: "80px",
            right: "20px",
            background: "linear-gradient(45deg, #ff6a00, #ee0979)",
            border: "none",
            color: "white",
            padding: "12px",
            borderRadius: "50%",
            cursor: "pointer",
            boxShadow: "0 0 10px rgba(0,0,0,0.3)",
            zIndex: "1000",
          }}
        >
          ↑
        </button>
      )}
    </>
  );
}
