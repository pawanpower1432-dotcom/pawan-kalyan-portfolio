
import {
  GraduationCap,
  CalendarDays,
  MapPin,
  BookOpen,
  ShieldCheck,
  Sparkles,
  Award,
} from "lucide-react";

import "./Education.css";

function Education() {
  return (
    <section className="education-section" id="education">
      {/* Background */}
      <div className="education-background">
        <div className="education-glow education-glow-one"></div>
        <div className="education-glow education-glow-two"></div>
        <div className="education-decoration"></div>
      </div>

      <div className="education-container">
        {/* Heading */}
        <header className="education-heading">
          <span className="education-eyebrow">
            <Sparkles size={14} />
            MY ACADEMIC JOURNEY
          </span>

          <h2>
            Education <span>& Learning</span>
          </h2>

          <p>
            My academic background and educational foundation
            in technology and computer science.
          </p>
        </header>

        {/* Education Content */}
        <div className="education-content">
          <div className="education-timeline">
            <div className="timeline-line"></div>

            <div className="timeline-marker">
              <GraduationCap size={23} />
            </div>

            <article className="education-card">
              {/* Card Header */}
              <div className="education-card-top">
                <span className="education-type">
                  UNDERGRADUATE DEGREE
                </span>

                <span className="education-year">
                  <CalendarDays size={15} />
                  2022 – 2026
                </span>
              </div>

              {/* Degree */}
              <div className="education-degree">
                <div className="education-icon">
                  <ShieldCheck size={29} strokeWidth={1.7} />
                </div>

                <div className="education-degree-info">
                  <h3>Bachelor of Technology</h3>

                  <p>
                    Computer Science and Cyber Security
                  </p>
                </div>
              </div>

              <div className="education-divider"></div>

              {/* Institution */}
              <div className="education-college">
                <div className="college-icon">
                  <GraduationCap size={21} />
                </div>

                <div className="education-college-info">
                  <h4>Chalapathi Institute of Technology</h4>

                  <span>
                    <MapPin size={14} />
                    Guntur, Andhra Pradesh, India
                  </span>
                </div>
              </div>

              {/* Academic Summary */}
              <div className="education-summary">
                <div className="summary-icon">
                  <BookOpen size={19} />
                </div>

                <p>
                  Built an academic foundation in computer science,
                  programming, databases, and cybersecurity.
                </p>
              </div>

              {/* Completion */}
              <div className="education-completion">
                <span className="completion-dot"></span>
                <span>Degree Completed</span>
                <Award size={18} />
              </div>
            </article>
          </div>
        </div>

        {/* Bottom Message */}
        <div className="education-footer">
          <div className="education-footer-icon">
            <BookOpen size={21} />
          </div>

          <div className="education-footer-content">
            <p>
              Learning is a continuous process. I focus on strengthening
              my technical knowledge through practical development.
            </p>
          </div>

          <Sparkles className="education-footer-decoration" size={25} />
        </div>
      </div>
    </section>
  );
}

export default Education;
