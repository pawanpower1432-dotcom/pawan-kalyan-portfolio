
import "./Hero.css";

import {
  ArrowUpRight,
  Code2,
  Mail,
  UserRound,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    url: "https://github.com/pawanpower1432-dotcom",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/pawan-kalyan-velpuri/",
    icon: FaLinkedin,
  },
  {
    name: "Email",
    url: "mailto:pknj.dev@gmail.com",
    icon: Mail,
  },
];

function Hero({ onNavigate }) {
  return (
    <section id="home" className="hero-section">

      {/* Technology Background */}
      <div className="hero-pattern-background" aria-hidden="true">

        <div className="pattern-glow pattern-glow-blue" />
        <div className="pattern-glow pattern-glow-purple" />

        <svg
          className="pattern-circuits"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
        >
          <g fill="none" strokeWidth="1.5">

            <g stroke="#3985ff">
              <path d="M0 110 H110 L165 55 H300 L355 0" />
              <path d="M0 150 H75 L130 95 H260" />
              <path d="M1200 110 H1100 L1040 170 H950" />
              <path d="M1200 650 H1100 L1040 710 H920 L860 770" />
              <path d="M0 680 H100 L160 740 H280" />
            </g>

            <g stroke="#9065ff">
              <path d="M0 210 L100 110 H180" />
              <path d="M1200 540 L1100 640 H1030" />
              <path d="M0 750 H80 L130 800" />
            </g>

          </g>

          <g fill="#55aaff">
            <circle cx="165" cy="55" r="4" />
            <circle cx="300" cy="55" r="3" />
            <circle cx="1040" cy="170" r="4" />
            <circle cx="1040" cy="710" r="4" />
            <circle cx="160" cy="740" r="4" />
          </g>
        </svg>

        <div className="pattern-hexagon pattern-hex-one" />
        <div className="pattern-hexagon pattern-hex-two" />
        <div className="pattern-hexagon pattern-hex-three" />

        <div className="pattern-dots pattern-dots-one" />
        <div className="pattern-dots pattern-dots-two" />
        <div className="pattern-dots pattern-dots-three" />

        <div className="pattern-code-icon">
          <Code2 size={24} />
        </div>

      </div>

      {/* Main Hero Card */}
      <div className="hero-main-card">

        <div className="hero-card-inner">

          {/* Introduction */}
          <div className="hero-content">

            <span className="hero-greeting">
              <span className="hero-greeting-star">✦</span>
              WELCOME TO MY PORTFOLIO
            </span>

            <p className="hero-overline">
              SOFTWARE DEVELOPMENT
            </p>

            <h1>
              Hi, I'm
              <span className="hero-name"> Pawan Kalyan</span>
            </h1>

            <h2>Aspiring Software Developer</h2>

            <p className="hero-description">
              Computer Science and Cyber Security graduate focused on
              building reliable, user-centered applications. I work with
              Java, Spring Boot, React and modern web technologies, with
              hands-on project experience including P1NOVA ERP. I enjoy
              solving practical problems and writing maintainable software.
            </p>

            {/* Primary Actions */}
            <div className="hero-actions">

              <button
                type="button"
                className="primary-btn"
                onClick={() => onNavigate?.("projects")}
              >
                <Code2 size={18} />
                View My Projects
                <ArrowUpRight size={18} />
              </button>

              <button
                type="button"
                className="secondary-btn"
                onClick={() => onNavigate?.("contact")}
              >
                <Mail size={17} />
                Contact Me
              </button>

            </div>

            {/* Social Media Links */}
            <div className="hero-socials">

              {SOCIAL_LINKS.map(({ name, url, icon: Icon }) => (
                <a
                  key={name}
                  href={url}
                  target={name === "Email" ? undefined : "_blank"}
                  rel={
                    name === "Email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={name}
                  title={name}
                >
                  <Icon size={21} />
                </a>
              ))}

            </div>

          </div>

          {/* Profile Card */}
          <div className="hero-profile-section">

            <div className="hero-profile-card">

              <div className="hero-profile-code">
                <Code2 size={23} />
              </div>

              <div className="hero-profile-ring">
                <UserRound size={85} strokeWidth={1.2} />
              </div>

              <span className="hero-profile-initials">
                PK
              </span>

              <h3>Profile Photo</h3>

              <p>Photo Coming Soon</p>

              <div className="hero-profile-wave" />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
