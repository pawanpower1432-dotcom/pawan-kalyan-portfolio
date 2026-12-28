
import { Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import "./Footer.css";

const EMAIL = "pknj.dev@gmail.com";
const GITHUB_URL = "https://github.com/pawanpower1432-dotcom";
const LINKEDIN_URL = "https://www.linkedin.com/in/pawan-kalyan-velpuri/";

function Footer({ activeSection = "home" }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className={`footer-section footer-${activeSection}`}>
      <div className="footer-container">
        <div className="footer-divider" />

        <div className="footer-content">

          {/* Copyright */}
          <div className="footer-copyright">
            <span className="footer-logo-icon">PK</span>

            <p>
              © {currentYear}
              <strong> Pawan Kalyan.</strong>
              <span> All rights reserved.</span>
            </p>
          </div>

          {/* Social Links */}
          <div className="footer-socials">
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Send Email"
              title="Email"
            >
              <Mail size={18} />
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <FaGithub size={19} />
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <FaLinkedin size={19} />
            </a>
          </div>

          {/* Footer Right */}
          <div className="footer-right">
            <p className="footer-built">
              Designed &amp; Developed with
              <span aria-label="love"> ♥ </span>
            </p>

            <button
              type="button"
              className="footer-back-top"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={17} />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
