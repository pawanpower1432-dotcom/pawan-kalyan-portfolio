
import "./About.css";

import {
  GraduationCap,
  Code2,
  Lightbulb,
  Target,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

function About({ onNavigate }) {
  const highlights = [
    {
      icon: GraduationCap,
      number: "01",
      title: "Education",
      description:
        "B.Tech in Computer Science and Cyber Security from Chalapathi Institute of Technology.",
    },
    {
      icon: Code2,
      number: "02",
      title: "Technical Skills",
      description:
        "Java, Spring Boot, React, JavaScript and relational databases.",
    },
    {
      icon: Lightbulb,
      number: "03",
      title: "Project Experience",
      description:
        "Developing practical features and enterprise workflows through hands-on projects.",
    },
    {
      icon: Target,
      number: "04",
      title: "Career Objective",
      description:
        "Seeking a role where I can build useful products and grow as a software developer.",
    },
  ];

  return (
    <section id="about" className="about-section">

      {/* Background Decoration */}
      <div className="about-background" aria-hidden="true">
        <div className="about-glow about-glow-one" />
        <div className="about-glow about-glow-two" />
        <div className="about-decoration-circle" />
      </div>

      <div className="about-container">

        {/* Section Heading */}
        <div className="about-heading">

          <div className="about-eyebrow">
            <Sparkles size={15} />
            <span>GET TO KNOW ME</span>
          </div>

          <h2>
            About <span>Me</span>
          </h2>

          <p>
            A Computer Science and Cyber Security graduate focused on
            full-stack development, practical projects and maintainable
            software.
          </p>

          <div className="about-heading-line" />
        </div>

        {/* Main Content */}
        <div className="about-layout">

          {/* Introduction */}
          <div className="about-introduction">

            <span className="about-subtitle">
              WHO I AM
            </span>

            <h3>
              Building Ideas Into
              <span> Software Solutions.</span>
            </h3>

            <p className="about-paragraph">
              I'm Pawan Kalyan, a Computer Science and Cyber Security
              graduate from Chalapathi Institute of Technology. I focus
              on building reliable software that solves practical
              problems.
            </p>

            <p className="about-paragraph">
              My work centers on <strong>Java, Spring Boot, React</strong>
              {" "}and relational databases. Through <strong>P1NOVA ERP</strong>
              {" "}and other projects, I've gained hands-on experience
              developing application features and understanding
              enterprise workflows.
            </p>

            <p className="about-paragraph">
              I value thoughtful problem-solving, clean and maintainable
              code, and continuous improvement. I'm looking to contribute
              to a collaborative team while growing as a software
              developer.
            </p>

            <div className="about-focus-card">

              <div className="about-focus-icon">
                <Code2 size={21} />
              </div>

              <div className="about-focus-content">
                <span>MY DEVELOPMENT FOCUS</span>
                <strong>
                  Java Full Stack & Enterprise Application Development
                </strong>
              </div>

            </div>

            <button
              type="button"
              className="about-project-button"
              onClick={() => onNavigate?.("projects")}
            >
              Explore My Projects
              <ArrowUpRight size={18} />
            </button>

          </div>

          {/* Highlights */}
          <div className="about-highlights">

            <div className="about-highlights-heading">

              <div>
                <span>MY PROFILE</span>
                <h3>What Defines Me</h3>
              </div>

              <div className="about-heading-icon">
                <Sparkles size={20} />
              </div>

            </div>

            <div className="about-cards-grid">

              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    className="about-highlight-card"
                    key={item.number}
                  >

                    <div className="about-card-top">

                      <div className="about-highlight-icon">
                        <Icon size={23} strokeWidth={1.8} />
                      </div>

                      <span className="about-card-number">
                        {item.number}
                      </span>

                    </div>

                    <h4>{item.title}</h4>

                    <p>{item.description}</p>

                    <div className="about-card-bottom-line" />

                  </article>
                );
              })}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
