
import "./Skills.css";

import {
  Code2,
  BrainCircuit,
  Monitor,
  Server,
  Database,
  Wrench,
  Layers,
  Sparkles,
} from "lucide-react";

const skillCategories = [
  {
    id: "programming",
    title: "Programming Languages",
    icon: Code2,
    skills: [
      "Core Java",
      "OOP Concepts",
      "Java Collections",
      "Exception Handling",
      "Multithreading",
      "JDBC",
      "JavaScript (ES6+)",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    icon: Monitor,
    skills: [
      "HTML5",
      "CSS3",
      "React.js",
      "React Components",
      "Props & State",
      "React Hooks",
      "Vite",
      "Responsive Web Design",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: Server,
    skills: [
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "Hibernate",
      "REST API Development",
      "API Integration",
      "Authentication & Authorization",
      "JWT Authentication",
    ],
  },
  {
    id: "database",
    title: "Database Management",
    icon: Database,
    skills: [
      "SQL",
      "MySQL",
      "PostgreSQL",
      "CRUD Operations",
      "Joins",
      "Database Design",
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "IntelliJ IDEA",
      "VS Code",
      "Maven",
      "Postman",
      "Eclipse",
      "pgAdmin",
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise Development",
    icon: Layers,
    skills: [
      "ERP Application Development",
      "Employee Management Modules",
      "Attendance & Leave Management",
      "Payroll Module",
      "Dashboard & Reports",
      "Role-Based Access Control",
      "Audit Logs",
      "AWS Rekognition",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills-section">

      {/* Background Decoration */}
      <div className="skills-background" aria-hidden="true">
        <div className="skills-glow skills-glow-one" />
        <div className="skills-glow skills-glow-two" />
        <div className="skills-decoration-circle" />
      </div>

      <div className="skills-container">

        {/* Section Heading */}
        <div className="skills-heading">

          <div className="skills-eyebrow">
            <Sparkles size={15} />
            <span> TECHNICAL EXPERTISE</span>
          </div>

          <h2>
            My <span>Skills</span>
          </h2>

          <p>
            A focused overview of my programming, frontend, backend and
            enterprise application skills.
          </p>

          <div className="skills-heading-line" />

        </div>

        {/* Skill Categories */}
        <div className="skills-grid">

          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                className={`skill-card skill-card-${category.id}`}
                key={category.id}
              >

                <div className="skill-card-header">

                  <div className="skill-card-icon">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <h3>{category.title}</h3>

                </div>

                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="skill-card-bottom-line" />

              </article>
            );
          })}

        </div>

        {/* Footer Note */}
        <div className="skills-footer">
          <BrainCircuit size={24} />

          <p>
            Continuously learning and improving through
            hands-on development and practical projects.
          </p>

          <Sparkles
            className="skills-footer-decoration"
            size={24}
          />
        </div>

      </div>
    </section>
  );
}

export default Skills;
