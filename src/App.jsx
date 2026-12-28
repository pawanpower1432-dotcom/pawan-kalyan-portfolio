
import { useState } from "react";

import Navbar from "./components/navigation/Navbar";
import Hero from "./sections/hero/Hero";
import About from "./sections/about/About";
import Skills from "./sections/skills/Skills";
import Projects from "./sections/projects/Projects";
import ProjectDetails from "./sections/projects/ProjectDetails";
import projects from "./sections/projects/projectsData";
import Education from "./sections/education/Education";
import Contact from "./sections/contact/Contact";
import Footer from "./components/footer/Footer";

import "./App.css";

const sections = {
  home: Hero,
  about: About,
  skills: Skills,
  projects: Projects,
  education: Education,
  contact: Contact,
};

function App() {
  const [activeSection, setActiveSection] = useState("home");

  const handleNavigation = (sectionId) => {
    const isProject = sectionId.startsWith("project-");

    if (sections[sectionId] || isProject) {
      setActiveSection(sectionId);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  const selectedProject = projects.find(
    (project) => `project-${project.id}` === activeSection
  );

  const ActivePage = sections[activeSection] || Hero;

  const sidebarSection = selectedProject ? "projects" : activeSection;

  return (
    <div className="app-layout">
      <Navbar
        activeSection={sidebarSection}
        onNavigate={handleNavigation}
      />

      <main className="main-content" key={activeSection}>
        {selectedProject ? (
          <ProjectDetails
            project={selectedProject}
            onNavigate={handleNavigation}
          />
        ) : (
          <ActivePage onNavigate={handleNavigation} />
        )}

        <Footer activeSection={sidebarSection} />
      </main>
    </div>
  );
}

export default App;
