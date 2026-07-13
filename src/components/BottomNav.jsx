import React, { useState, useEffect } from "react";
import {
  HiOutlineHome,
  HiOutlineUser,
  HiOutlineBookOpen,
  HiOutlineChatAlt2,
} from "react-icons/hi";
import "./BottomNav.css";

const navItems = [
  { id: "home", href: "#home", icon: <HiOutlineHome />, label: "Home" },
  { id: "about", href: "#about", icon: <HiOutlineUser />, label: "About" },
  {
    id: "book",
    href: "#skills",
    icon: <HiOutlineBookOpen />,
    label: "Skills & Projects",
    sections: ["skills", "projects"],
  },
  { id: "contact", href: "#contact", icon: <HiOutlineChatAlt2 />, label: "Contact" },
];

function BottomNav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;

      for (let i = navItems.length - 1; i >= 0; i--) {
        const item = navItems[i];
        const sectionIds = item.sections || [item.id];
        const matched = sectionIds.some((id) => {
          const el = document.getElementById(id);
          return el && el.offsetTop <= scrollPos;
        });

        if (matched) {
          setActive(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="bottom-nav" aria-label="Section navigation">
      {navItems.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className={`bottom-nav__item ${active === item.id ? "bottom-nav__item--active" : ""}`}
          aria-label={item.label}
          aria-current={active === item.id ? "page" : undefined}
        >
          {item.icon}
        </a>
      ))}
    </nav>
  );
}

export default BottomNav;
