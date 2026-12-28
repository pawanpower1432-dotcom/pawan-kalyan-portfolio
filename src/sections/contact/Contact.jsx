import { useState } from "react";
import emailjs from "@emailjs/browser";

import {
  ArrowUpRight,
  Mail,
  Phone,
  BriefcaseBusiness,
  Send,
  MapPin,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  Code2,
  AlertCircle,
} from "lucide-react";

import "./Contact.css";

const CONTACT_EMAIL = "pknj.dev@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/pawan-kalyan-velpuri/";
const GITHUB_URL = "https://github.com/pawanpower1432-dotcom";
const CONTACT_PHONE = "+918217753801";
const DISPLAY_PHONE = "+91 82177 53801";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (submitStatus) {
      setSubmitStatus("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSending) return;

    if (
      !EMAILJS_SERVICE_ID ||
      !EMAILJS_TEMPLATE_ID ||
      !EMAILJS_PUBLIC_KEY
    ) {
      console.error("EmailJS configuration is missing.");
      setSubmitStatus("error");
      return;
    }

    setIsSending(true);
    setSubmitStatus("");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      setSubmitStatus("success");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS submission failed:", error);
      setSubmitStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      {/* Background */}
      <div className="contact-background">
        <div className="contact-glow contact-glow-one"></div>
        <div className="contact-glow contact-glow-two"></div>
        <div className="contact-decoration"></div>
      </div>

      <div className="contact-container">

        {/* Section Heading */}
        <header className="contact-heading">
          <span className="contact-eyebrow">
            <Sparkles size={14} />
            GET IN TOUCH
          </span>

          <h2>
            Let's Start a <span>Conversation</span>
          </h2>

          <p>
            Have a project in mind, a career opportunity, or simply
            want to connect? I'd love to hear from you.
          </p>
        </header>

        {/* Main Contact Content */}
        <div className="contact-content">

          {/* Contact Information */}
          <div className="contact-info">

            <div className="contact-info-heading">
              <span className="contact-section-label">
                CONTACT INFORMATION
              </span>

              <h3>
                Let's build
                <br />
                something <span>meaningful.</span>
              </h3>

              <p>
                I'm passionate about software development and building
                practical solutions. Feel free to reach out for
                professional opportunities, technical discussions,
                or collaborations.
              </p>
            </div>

            {/* Email */}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="contact-info-card"
            >
              <div className="contact-info-icon">
                <Mail size={21} />
              </div>

              <div className="contact-info-text">
                <span>EMAIL ADDRESS</span>
                <h4>{CONTACT_EMAIL}</h4>
              </div>

              <ArrowUpRight size={19} className="contact-arrow" />
            </a>

            {/* Phone */}
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="contact-info-card"
            >
              <div className="contact-info-icon">
                <Phone size={21} />
              </div>

              <div className="contact-info-text">
                <span>PHONE NUMBER</span>
                <h4>{DISPLAY_PHONE}</h4>
              </div>

              <ArrowUpRight size={19} className="contact-arrow" />
            </a>

            {/* LinkedIn */}
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <div className="contact-info-icon">
                <BriefcaseBusiness size={21} />
              </div>

              <div className="contact-info-text">
                <span>LINKEDIN</span>
                <h4>Connect Professionally</h4>
              </div>

              <ArrowUpRight size={19} className="contact-arrow" />
            </a>

            {/* GitHub */}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-card"
            >
              <div className="contact-info-icon">
                <Code2 size={21} />
              </div>

              <div className="contact-info-text">
                <span>GITHUB</span>
                <h4>Explore My Projects</h4>
              </div>

              <ArrowUpRight size={19} className="contact-arrow" />
            </a>

            {/* Location */}
            <div className="contact-info-card">
              <div className="contact-info-icon">
                <MapPin size={21} />
              </div>

              <div className="contact-info-text">
                <span>LOCATION</span>
                <h4>Bengaluru, Karnataka, India</h4>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">

            <div className="contact-form-heading">
              <div className="contact-form-icon">
                <MessageCircle size={22} />
              </div>

              <div>
                <span className="contact-section-label">
                  SEND AN ENQUIRY
                </span>

                <h3>Send a Message</h3>
                <p>I'd be happy to hear from you.</p>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              {/* Name and Email */}
              <div className="contact-form-row">

                <div className="contact-input-group">
                  <label htmlFor="contact-name">
                    Your Name <span>*</span>
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    maxLength={100}
                    required
                    disabled={isSending}
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="contact-email">
                    Email Address <span>*</span>
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    maxLength={254}
                    required
                    disabled={isSending}
                  />
                </div>

              </div>

              {/* Subject */}
              <div className="contact-input-group">
                <label htmlFor="contact-subject">
                  Subject <span>*</span>
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What would you like to discuss?"
                  value={formData.subject}
                  onChange={handleChange}
                  maxLength={150}
                  required
                  disabled={isSending}
                />
              </div>

              {/* Message */}
              <div className="contact-input-group">
                <label htmlFor="contact-message">
                  Your Message <span>*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={3000}
                  required
                  disabled={isSending}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="contact-submit-button"
                disabled={isSending}
              >
                <span>
                  {isSending ? "Sending Message..." : "Send Message"}
                </span>

                <Send size={17} />
              </button>

              {/* Success Message */}
              {submitStatus === "success" && (
                <p
                  className="contact-form-note"
                  role="status"
                >
                  <CheckCircle2 size={14} />
                  Your message has been sent successfully. Thank you
                  for reaching out!
                </p>
              )}

              {/* Error Message */}
              {submitStatus === "error" && (
                <p
                  className="contact-form-note"
                  role="alert"
                >
                  <AlertCircle size={14} />
                  Unable to send your message. Please try again later.
                </p>
              )}

              {/* Default Message */}
              {!submitStatus && (
                <p className="contact-form-note">
                  <CheckCircle2 size={14} />
                  Your message will be delivered directly to my inbox.
                </p>
              )}

            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="contact-footer">

          <div className="contact-footer-icon">
            <Code2 size={20} />
          </div>

          <div className="contact-footer-content">
         

            <p>
              Every meaningful connection starts with a conversation.
            </p>
          </div>

          <Sparkles
            className="contact-footer-decoration"
            size={24}
          />

        </div>

      </div>
    </section>
  );
}

export default Contact;