
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import {
    ArrowLeft,
    ArrowUpRight,
    CheckCircle2,
    ExternalLink,
    Layers3,
    Code2,
    Image,
    Sparkles,
    KeyRound,
    GitBranch,
    Cloud,
    ChevronLeft,
    ChevronRight,
    X,
    Maximize2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import {
    SiOpenjdk,
    SiSpringboot,
    SiHibernate,
    SiReact,
    SiVite,
    SiPostgresql,
    SiApachemaven,
} from "react-icons/si";

import p1novaLogin from "../../assets/p1nova-erp-login.png";
import p1novaDashboard from "../../assets/p1nova-erp-dashboard.png";
import p1novaEmployees from "../../assets/p1nova-erp-employees.png";
import p1novaDepartments from "../../assets/p1nova-erp-departments.png";
import p1novaTeams from "../../assets/p1nova-erp-teams.png";
import p1novaAttendance from "../../assets/p1nova-erp-attendance.png";
import p1novaWeeklyOff from "../../assets/p1nova-erp-weekly-off.png";
import p1novaAuth from "../../assets/p1nova-erp-auth.png";
import p1novaPayroll from "../../assets/p1nova-erp-payroll.png";
import p1novaLeave from "../../assets/p1nova-erp-leave.png";
import p1novaHoliday from "../../assets/p1nova-erp-holiday.png";
import p1novaSalaryHistory from "../../assets/p1nova-erp-salary-history.png";
import p1novaAuditLog from "../../assets/p1nova-erp-audit-log.png";
import p1novaNotifications from "../../assets/p1nova-erp-notifications.png";
import p1novaReports from "../../assets/p1nova-erp-reports.png";
import p1novaProfile from "../../assets/p1nova-erp-profile.png";

import "./ProjectDetails.css";


/* =========================================
   TECHNOLOGY ICONS & COLORS
========================================= */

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


/* =========================================
   TECHNOLOGY CARD
========================================= */

function TechnologyCard({ technology }) {
    const config = technologyConfig[technology] || {
        icon: Code2,
        color: "#9ebcff",
        background: "rgba(158, 188, 255, 0.12)",
    };

    const TechIcon = config.icon;

    return (
        <div
            className="project-tech-item"
            style={{
                "--tech-color": config.color,
                "--tech-background": config.background,
            }}
        >
            <div className="project-tech-icon">
                <TechIcon size={22} />
            </div>

            <span>{technology}</span>

            <div className="project-tech-shine" />
        </div>
    );
}


/* =========================================
   PROJECT SCREENSHOT DATA
========================================= */

const projectScreenshots = {
    "P1NOVA ERP": [
        {
            src: p1novaLogin,
            title: "Login & Welcome Screen",
            description: "Enterprise authentication interface",
            label: "LOGIN & AUTHENTICATION",
        },
        {
            src: p1novaDashboard,
            title: "Enterprise Dashboard",
            description: "Organization overview and workforce analytics",
            label: "DASHBOARD DATA",
        },

        {
            src: p1novaEmployees,
            title: "Employee Management",
            description:
                "Interactive employee management preview featuring fictional employee records, workforce statistics and sample department information.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },

        {
            src: p1novaDepartments,
            title: "Department Management",
            description:
                "Department directory showcasing fictional sample departments, employee distribution, department codes and organizational status.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },

        {
            src: p1novaTeams,
            title: "Team Management",
            description:
                "Team management preview featuring fictional sample teams, team leads, department assignments and member distribution.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },

        {
            src: p1novaAttendance,
            title: "Attendance Management",
            description:
                "Attendance dashboard featuring fictional sample employee records, check-in and check-out times, working hours and attendance status.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },

        {
            src: p1novaWeeklyOff,
            title: "Weekly Off Management",
            description:
                "Weekly scheduling preview featuring fictional employee records, Saturday and Sunday off assignments, department details and schedule status.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },

        {
            src: p1novaAuth,
            title: "Authentication & Access Management",
            description:
                "Authentication dashboard featuring fictional sample user accounts, role assignments, department access, login activity and account status.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },

        {
            src: p1novaPayroll,
            title: "Payroll Management",
            description:
                "Payroll dashboard featuring fictional sample employee salary records, working days, paid days, deductions, net salary and payment status.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },

        {
            src: p1novaLeave,
            title: "Leave Management",
            description:
                "Leave management preview featuring fictional employee leave requests, leave application details, approval workflows and request statuses.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },

        {
            src: p1novaHoliday,
            title: "Holiday Management",
            description:
                "Holiday calendar preview featuring fictional sample national, festival and company holidays, dates, descriptions and holiday status.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },

        {
            src: p1novaSalaryHistory,
            title: "Salary History Management",
            description:
                "Salary history preview featuring fictional employee salary records, monthly compensation, effective salary periods and current salary status.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },

        {
            src: p1novaAuditLog,
            title: "Audit Log Management",
            description:
                "Audit log preview featuring fictional sample system activities, user actions, affected modules, timestamps and activity tracking.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },

        {
            src: p1novaNotifications,
            title: "Notification Management",
            description:
                "Notification dashboard featuring fictional sample system alerts, payroll and leave updates, notification categories and read/unread statuses.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },

        {
            src: p1novaReports,
            title: "Reports & Analytics",
            description:
                "Reports dashboard featuring fictional sample employee records, attendance analytics, leave summaries, payroll insights and report generation previews.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },

        {
            src: p1novaProfile,
            title: "User Profile Management",
            description:
                "Profile management preview featuring fictional sample user information, professional details, profile settings and face recognition enrollment interface.",
            label: "SAMPLE DATA • DEMO PREVIEW",
        },
    ],
};


/* =========================================
   PROJECT DETAILS
========================================= */

function ProjectDetails({ project, onNavigate }) {
    const [activeScreenshot, setActiveScreenshot] = useState(0);
    const [isImageOpen, setIsImageOpen] = useState(false);

    const technologies = project?.technologies || [];
    const features = project?.features || [];
    const links = project?.links || {};
    const screenshots = project
        ? projectScreenshots[project.name] || []
        : [];

    const hasScreenshots = screenshots.length > 0;

    const currentScreenshot = screenshots[activeScreenshot];


    /* Screenshot Navigation */

    const nextScreenshot = () => {
        if (!hasScreenshots) return;

        setActiveScreenshot((current) =>
            (current + 1) % screenshots.length
        );
    };

    const previousScreenshot = () => {
        if (!hasScreenshots) return;

        setActiveScreenshot((current) =>
            (current - 1 + screenshots.length) % screenshots.length
        );
    };


    /* Fullscreen Keyboard Controls */

    useEffect(() => {
        if (!isImageOpen || screenshots.length === 0) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsImageOpen(false);
            }

            if (event.key === "ArrowRight") {
                setActiveScreenshot((current) =>
                    (current + 1) % screenshots.length
                );
            }

            if (event.key === "ArrowLeft") {
                setActiveScreenshot((current) =>
                    (current - 1 + screenshots.length) % screenshots.length
                );
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isImageOpen, screenshots.length]);


    /* Prevent background scrolling in fullscreen */

    useEffect(() => {
        if (!isImageOpen) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isImageOpen]);

    if (!project) return null;

    return (
        <section className={`project-details-page project-${project.id}`}>
            <div className="project-details-container">

                {/* Back Navigation */}

                <button
                    className="project-back-button"
                    onClick={() => onNavigate("projects")}
                >
                    <ArrowLeft size={17} />
                    Back to Projects
                </button>


                {/* Project Header */}

                <header className="project-details-header">

                    <div className="project-details-title">

                        <div className="project-details-eyebrow">
                            <Sparkles size={15} />
                            PROJECT OVERVIEW
                        </div>

                        <span className="project-details-category">
                            {project.category}
                        </span>

                        <h1>{project.name}</h1>

                        <p>{project.description}</p>

                    </div>

                    <span className={`project-status ${project.statusType}`}>
                        <span className="project-status-dot" />
                        {project.status}
                    </span>

                </header>


                {/* Project Information */}

                <div className="project-details-content">


                    {/* =================================
                       PROJECT PREVIEW CAROUSEL
                    ================================= */}

                    <section className="project-info-section project-preview-section">

                        <div className="project-section-heading">
                            <Image size={20} />
                            <h2>Project Preview</h2>
                        </div>

                        {hasScreenshots ? (

                            <div className="project-preview-gallery">

                                {/* Main Screenshot */}

                                <div className="project-carousel">

                                    <div className="project-carousel-image-wrapper">

                                        <img
                                            key={currentScreenshot.src}
                                            src={currentScreenshot.src}
                                            alt={currentScreenshot.title}
                                            className="project-carousel-image"
                                            onClick={() => setIsImageOpen(true)}
                                        />


                                        {/* Screenshot Label */}

                                        <span className="project-carousel-label">
                                            {currentScreenshot.label}
                                        </span>


                                        {/* Previous Button */}

                                        {screenshots.length > 1 && (
                                            <button
                                                type="button"
                                                className="project-carousel-arrow project-carousel-prev"
                                                onClick={previousScreenshot}
                                                aria-label="Previous screenshot"
                                            >
                                                <ChevronLeft size={24} />
                                            </button>
                                        )}


                                        {/* Next Button */}

                                        {screenshots.length > 1 && (
                                            <button
                                                type="button"
                                                className="project-carousel-arrow project-carousel-next"
                                                onClick={nextScreenshot}
                                                aria-label="Next screenshot"
                                            >
                                                <ChevronRight size={24} />
                                            </button>
                                        )}


                                        {/* Fullscreen Button */}

                                        <button
                                            type="button"
                                            className="project-carousel-expand"
                                            onClick={() => setIsImageOpen(true)}
                                            aria-label="Open full-size screenshot"
                                        >
                                            <Maximize2 size={18} />
                                        </button>

                                    </div>


                                    {/* Screenshot Information */}

                                    <div className="project-carousel-caption">

                                        <div>
                                            <h3>
                                                {currentScreenshot.title}
                                            </h3>

                                            <p>
                                                {currentScreenshot.description}
                                            </p>
                                        </div>

                                        <span className="project-carousel-counter">
                                            {String(activeScreenshot + 1).padStart(2, "0")}
                                            {" / "}
                                            {String(screenshots.length).padStart(2, "0")}
                                        </span>

                                    </div>


                                    {/* Screenshot Indicators */}

                                    {screenshots.length > 1 && (
                                        <div className="project-carousel-indicators">

                                            {screenshots.map((screenshot, index) => (
                                                <button
                                                    key={screenshot.title}
                                                    type="button"
                                                    className={`project-carousel-dot ${activeScreenshot === index
                                                        ? "active"
                                                        : ""
                                                        }`}
                                                    onClick={() =>
                                                        setActiveScreenshot(index)
                                                    }
                                                    aria-label={`View screenshot ${index + 1}`}
                                                    aria-current={
                                                        activeScreenshot === index
                                                            ? "true"
                                                            : undefined
                                                    }
                                                />
                                            ))}

                                        </div>
                                    )}

                                </div>


                                {/* Gallery Footer */}

                                <div className="project-preview-footer">
                                    <span>PROJECT VISUAL SHOWCASE</span>

                                    <span>
                                        {String(screenshots.length).padStart(2, "0")}
                                        {" SCREENSHOTS"}
                                    </span>
                                </div>

                            </div>

                        ) : (

                            <div className="project-preview-placeholder">

                                <div className="project-preview-icon">
                                    <Layers3 size={42} />
                                </div>

                                <h3>Project Screenshots</h3>

                                <p>
                                    Visual previews will be added as the project progresses.
                                </p>

                                <span className="project-preview-label">
                                    VISUAL SHOWCASE
                                </span>

                            </div>

                        )}

                    </section>


                    {/* =================================
                       FULLSCREEN IMAGE LIGHTBOX
                    ================================= */}

                    {isImageOpen && currentScreenshot && createPortal(
                        <div
                            className="project-image-lightbox"
                            onClick={() => setIsImageOpen(false)}
                        >
                            <div className="project-lightbox-header">
                                <div>
                                    <span className="project-lightbox-eyebrow">
                                        PROJECT SCREENSHOT
                                    </span>

                                    <h3 className="project-lightbox-title">
                                        {currentScreenshot.title}
                                    </h3>
                                </div>

                                <button
                                    type="button"
                                    className="project-lightbox-close"
                                    onClick={() => setIsImageOpen(false)}
                                    aria-label="Close image preview"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <div
                                className="project-lightbox-content"
                                onClick={(event) => event.stopPropagation()}
                            >
                                {screenshots.length > 1 && (
                                    <button
                                        type="button"
                                        className="project-lightbox-arrow"
                                        onClick={previousScreenshot}
                                        aria-label="Previous screenshot"
                                    >
                                        <ChevronLeft size={28} />
                                    </button>
                                )}

                                <img
                                    src={currentScreenshot.src}
                                    alt={currentScreenshot.title}
                                    className="project-lightbox-image"
                                />

                                {screenshots.length > 1 && (
                                    <button
                                        type="button"
                                        className="project-lightbox-arrow"
                                        onClick={nextScreenshot}
                                        aria-label="Next screenshot"
                                    >
                                        <ChevronRight size={28} />
                                    </button>
                                )}
                            </div>

                            <div className="project-lightbox-footer">
                                <span>{currentScreenshot.description}</span>

                                <span>
                                    {activeScreenshot + 1} / {screenshots.length}
                                </span>
                            </div>
                        </div>,
                        document.body
                    )}


                    {/* =================================
                       TECHNOLOGIES
                    ================================= */}

                    <section className="project-info-section">

                        <div className="project-section-heading">
                            <Code2 size={20} />
                            <h2>Technologies & Tools</h2>
                        </div>

                        {technologies.length > 0 ? (

                            <div className="project-detail-tech-list">

                                {technologies.map((tech) => (
                                    <TechnologyCard
                                        key={tech}
                                        technology={tech}
                                    />
                                ))}

                            </div>

                        ) : (

                            <p className="project-empty-message">
                                Technology details will be added as development progresses.
                            </p>

                        )}

                    </section>


                    {/* =================================
                       KEY FEATURES
                    ================================= */}

                    <section className="project-info-section">

                        <div className="project-section-heading">
                            <CheckCircle2 size={20} />
                            <h2>Key Features & Highlights</h2>
                        </div>

                        {features.length > 0 ? (

                            <ul className="project-detail-feature-list">

                                {features.map((feature) => (
                                    <li key={feature}>
                                        <CheckCircle2 size={17} />
                                        <span>{feature}</span>
                                    </li>
                                ))}

                            </ul>

                        ) : (

                            <p className="project-empty-message">
                                Project features will be updated as development progresses.
                            </p>

                        )}

                    </section>


                    {/* =================================
                       PROJECT LINKS
                    ================================= */}

                    <section className="project-info-section">

                        <div className="project-section-heading">
                            <ExternalLink size={20} />
                            <h2>Project Links</h2>
                        </div>

                        <div className="project-detail-links">

                            {links.demo && (
                                <a
                                    href={links.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-link-button primary"
                                >
                                    Explore Live Demo
                                    <ArrowUpRight size={17} />
                                </a>
                            )}

                            {links.frontend && (
                                <a
                                    href={links.frontend}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-link-button"
                                >
                                    <FaGithub size={17} />
                                    Frontend Source
                                    <ArrowUpRight size={15} />
                                </a>
                            )}

                            {links.backend && (
                                <a
                                    href={links.backend}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-link-button"
                                >
                                    <FaGithub size={17} />
                                    Backend Source
                                    <ArrowUpRight size={15} />
                                </a>
                            )}

                            {!links.demo &&
                                !links.frontend &&
                                !links.backend && (
                                    <p className="project-empty-message">
                                        Project links will be available as development progresses.
                                    </p>
                                )}

                        </div>

                    </section>

                </div>

            </div>
        </section>
    );
}

export default ProjectDetails;
