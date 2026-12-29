
import {
  ArrowUpRight,
  Code2,
  FolderGit2,
  CheckCircle2,
  Clock3,
  Sparkles,
  KeyRound,
  GitBranch,
  Cloud,
} from "lucide-react";

import {
  SiOpenjdk,
  SiSpringboot,
  SiHibernate,
  SiReact,
  SiVite,
  SiPostgresql,
  SiApachemaven,
} from "react-icons/si";

import projects from "./projectsData";
import "./Projects.css";

/* TECHNOLOGY ICONS & COLORS */
const technologyConfig = {
  "Java 21": {
    icon: SiOpenjdk,
    color: "#ff914d",
    background: "rgba(255, 145, 77, 0.13)",
  },
  "Spring Boot": {
    icon: SiSpringboot,
    color: "#75d98b",
    background: "rgba(117, 217, 139, 0.12)",
  },
  "Spring Security": {
    icon: SiSpringboot,
    color: "#75d98b",
    background: "rgba(117, 217, 139, 0.12)",
  },
  "Spring Data JPA": {
    icon: SiSpringboot,
    color: "#75d98b",
    background: "rgba(117, 217, 139, 0.12)",
  },
  Hibernate: {
    icon: SiHibernate,
    color: "#80b9ff",
    background: "rgba(128, 185, 255, 0.12)",
  },
  React: {
    icon: SiReact,
    color: "#61dafb",
    background: "rgba(97, 218, 251, 0.12)",
  },
  Vite: {
    icon: SiVite,
    color: "#c49aff",
    background: "rgba(196, 154, 255, 0.13)",
  },
  PostgreSQL: {
    icon: SiPostgresql,
    color: "#6daeff",
    background: "rgba(109, 174, 255, 0.13)",
  },
  JWT: {
    icon: KeyRound,
    color: "#f6c76b",
    background: "rgba(246, 199, 107, 0.12)",
  },
  Flyway: {
    icon: GitBranch,
    color: "#46dfc5",
    background: "rgba(70, 223, 197, 0.12)",
  },
  Maven: {
    icon: SiApachemaven,
    color: "#f28a83",
    background: "rgba(242, 138, 131, 0.12)",
  },
  "AWS Rekognition": {
    icon: Cloud,
    color: "#ffad59",
    background: "rgba(255, 173, 89, 0.13)",
  },
};

function TechnologyCard({ technology }) {
  const config = technologyConfig[technology] || {
    icon: Code2,
    color: "#9ebcff",
    background: "rgba(158, 188, 255, 0.12)",
  };

  const TechIcon = config.icon;

  return (
    <div
      className="featured-tech-card"
      style={{
        "--tech-color": config.color,
        "--tech-background": config.background,
      }}
    >
      <div className="featured-tech-icon">
        <TechIcon size={19} />
      </div>

      <span>{technology}</span>

      <div className="featured-tech-shine"></div>
    </div>
  );
}

function Projects({ onNavigate }) {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-background">
        <div className="projects-glow projects-glow-one"></div>
        <div className="projects-glow projects-glow-two"></div>
        <div className="projects-decoration"></div>
      </div>

      <div className="projects-container">
        <header className="projects-heading">
          <span className="projects-eyebrow">
            <Sparkles size={14} />
            MY WORK & CREATIONS
          </span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            Exploring ideas, engineering solutions, and building
            software products through practical development.
          </p>
        </header>

        <div className="projects-grid">
          {projects.map((project) => {
            const ProjectIcon = project.icon;

            return (
              <article
                className={`project-card project-${project.id}`}
                key={project.id}
              >
                <div className="project-card-top">
                  <div className="project-icon">
                    <ProjectIcon size={27} strokeWidth={1.7} />
                  </div>

                  <span className="project-number">
                    {project.number}
                  </span>
                </div>

                <div className="project-main">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>
                </div>

                <div className="project-status-row">
                  <span
                    className={`project-status ${project.statusType}`}
                  >
                    {project.statusType === "completed" ? (
                      <CheckCircle2 size={15} />
                    ) : (
                      <Clock3 size={15} />
                    )}

                    {project.status}
                  </span>

                  <span className="project-type">
                    <Code2 size={14} />
                    Personal Project
                  </span>
                </div>

                <div className="project-details">
                  <span className="project-label">
                    TECHNOLOGIES
                  </span>

                  <div className="featured-tech-grid">
                    {project.technologies.length > 0 ? (
                      project.technologies.map((tech) => (
                        <TechnologyCard
                          key={tech}
                          technology={tech}
                        />
                      ))
                    ) : (
                      <span className="featured-tech-empty">
                        Details Coming Soon
                      </span>
                    )}
                  </div>
                </div>

                <div className="project-details project-features">
                  <span className="project-label">
                    KEY HIGHLIGHTS
                  </span>

                  <ul>
                    {project.features.length > 0 ? (
                      project.features.map((feature) => (
                        <li key={feature}>
                          <CheckCircle2 size={15} />
                          <span>{feature}</span>
                        </li>
                      ))
                    ) : (
                      <li>
                        <Clock3 size={15} />
                        <span>Project details in progress</span>
                      </li>
                    )}
                  </ul>
                </div>

                <div className="project-card-footer">
                  <span className="project-footer-label">
                    VIEW PROJECT DETAILS
                  </span>

                  <button
                    className="project-view-button"
                    onClick={() =>
                      onNavigate(`project-${project.id}`)
                    }
                    aria-label={`View ${project.name} details`}
                  >
                    <span>View Details</span>
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-note">
          <div className="projects-note-icon">
            <FolderGit2 size={24} />
          </div>

          <div className="projects-note-content">
            <p>
              Building practical solutions through continuous learning,
              development, and experimentation.
            </p>
          </div>

          <Sparkles className="projects-note-decoration" size={25} />
        </div>
      </div>
    </section>
  );
}

export default Projects;
