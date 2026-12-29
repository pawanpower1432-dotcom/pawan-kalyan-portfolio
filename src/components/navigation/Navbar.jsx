
import { useEffect, useState } from "react";

import {
  Code2,
  UserRound,
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  House,
  Menu,
  X,
  Download,
  Sparkles,
} from "lucide-react";

import sidebarProfile from "../../assets/sidebar-profile.png";

import "./Navbar.css";

const navLinks = [
  { label: "Home", id: "home", icon: House, color: "home" },
  { label: "About", id: "about", icon: UserRound, color: "about" },
  { label: "Skills", id: "skills", icon: Code2, color: "skills" },
  {
    label: "Projects",
    id: "projects",
    icon: BriefcaseBusiness,
    color: "projects",
  },
  {
    label: "Education",
    id: "education",
    icon: GraduationCap,
    color: "education",
  },
  { label: "Contact", id: "contact", icon: Mail, color: "contact" },
];

function Navbar({ activeSection, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const handleNavigation = (sectionId) => {
    onNavigate(sectionId);
    setMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="mobile-header">
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <img
              src="/pk-logo.png"
              alt="PK Logo"
              className="mobile-brand-logo"
            />

            <div className="sidebar-brand-caption">
              <strong>PAWAN KALYAN</strong>
              <span>SOFTWARE DEVELOPER</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="sidebar-menu-button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </header>

      {/* Mobile Overlay */}
      {menuOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation menu"
        />
      )}

      {/* Main Sidebar */}
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        {/* Glossy Profile */}
        <div className="sidebar-profile">
          <div className="profile-gloss profile-gloss-one" />
          <div className="profile-gloss profile-gloss-two" />

          <div className="sidebar-avatar-wrapper">
            <div className="sidebar-avatar">
              <img
                src={sidebarProfile}
                alt="Pawan Kalyan"
                className="sidebar-avatar-image"
              />
            </div>

            <span className="sidebar-avatar-status" />
          </div>

          <div className="sidebar-profile-info">
            <h3>Pawan Kalyan</h3>
            <p>Software Developer</p>
          </div>

          <div className="sidebar-availability">
            <span />
            Available for opportunities
          </div>

          <div className="profile-bottom-line" />
        </div>

        {/* Navigation Heading */}
        <div className="sidebar-navigation-heading">
          <span>MENU</span>
          <Sparkles size={15} />
        </div>

        {/* Navigation Links */}
        <nav className="sidebar-nav-links" aria-label="Main navigation">
          {navLinks.map(({ label, id, icon: Icon, color }) => {
            const isActive = activeSection === id;

            return (
              <button
                key={id}
                type="button"
                className={[
                  "sidebar-nav-link",
                  `sidebar-${color}`,
                  isActive ? "active" : "",
                ].join(" ")}
                onClick={() => handleNavigation(id)}
                aria-current={isActive ? "page" : undefined}
              >
                <span className="sidebar-nav-icon">
                  <Icon size={19} strokeWidth={1.9} />
                </span>

                <span className="sidebar-nav-label">{label}</span>

                <span className="sidebar-nav-indicator" />
              </button>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="sidebar-bottom">
          <a
            href="/Pawan_Kalyan_Resume.pdf"
            className="sidebar-resume-button"
            download="Pawan_Kalyan_Velpuri_Resume.pdf"
          >
            <Download size={17} />
            <span>Download Resume</span>
          </a>

          <div className="sidebar-divider" />

          <div className="sidebar-footer">
            <span>Designed &amp; Developed</span>
            <strong>© 2026 PK Portfolio</strong>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
