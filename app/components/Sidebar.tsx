"use client";

import { useEffect, useState } from "react";
import { nav, profile, contact } from "../data/content";

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = document.querySelectorAll(".section");
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-logo">
          {profile.firstName} <span>{profile.lastName}</span>
        </div>
        <div className="sidebar-role">{profile.sidebarRole}</div>
      </div>

      <div className="sidebar-status">
        <div className="status-dot" />
        <span className="status-text">{profile.status}</span>
      </div>

      <div className="nav-label">Navigation</div>
      <ul className="sidebar-nav">
        {nav.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className={activeSection === item.href.slice(1) ? "active" : ""}
            >
              <span className="nav-num">{item.num}</span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="sidebar-bottom">
        {contact.links.map((link) => {
          const external = link.href.startsWith("http");
          return (
            <a
              key={link.type}
              href={link.href}
              className="sidebar-contact-link"
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              {link.icon} {external ? link.type : link.val}
            </a>
          );
        })}
      </div>
    </aside>
  );
}
