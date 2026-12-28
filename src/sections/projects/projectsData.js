
import {
  Layers3,
  Database,
  BrainCircuit,
} from "lucide-react";

const projects = [
  {
    id: "erp",
    number: "01",
    name: "P1NOVA ERP",
    category: "ENTERPRISE RESOURCE PLANNING",

    description:
      "A full-stack Enterprise Resource Planning platform developed to streamline organizational operations through centralized employee management, attendance tracking, payroll processing, leave administration, authentication, and reporting. Built with a modern React frontend and a Java-based backend.",

    status: "Completed & Deployed",
    statusType: "completed",
    icon: Layers3,

    technologies: [
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "React",
      "Vite",
      "PostgreSQL",
      "JWT",
      "Flyway",
      "Maven",
      "AWS Rekognition",
    ],

    features: [
      "Centralized Dashboard",
      "Employee Management",
      "Department Management",
      "Team Management",
      "Attendance Management",
      "Weekly Off Management",
      "Leave Management",
      "Holiday Management",
      "Payroll Management",
      "Salary History",
      "Authentication & Authorization",
      "Role-Based Access Control",
      "Audit Logging",
      "Notification Management",
      "Reports & User Profiles",
    ],

    links: {
      demo: "https://p1nova-erp-frontend.pages.dev",
      frontend:
        "https://github.com/pawanpower1432-dotcom/p1nova-erp-frontend",
      backend:
        "https://github.com/pawanpower1432-dotcom/p1nova-erp-backend",
    },
  },

  {
    id: "crm",
    number: "02",
    name: "P1NOVA CRM",
    category: "CUSTOMER RELATIONSHIP MANAGEMENT",

    description:
      "A customer relationship management solution currently under development, with the goal of organizing customer information and supporting structured business relationship workflows.",

    status: "Under Development",
    statusType: "development",
    icon: Database,

    technologies: [],
    features: [],

    links: {
      demo: "",
      frontend: "",
      backend: "",
    },
  },

  {
    id: "ai",
    number: "03",
    name: "P1NOVA AI",
    category: "MULTILINGUAL AI PLATFORM",

    description:
      "A multilingual AI platform in the planning and development stage, envisioned to combine natural language interaction with intelligent digital operations through voice, text, and authorized device control.",

    status: "Under Development",
    statusType: "development",
    icon: BrainCircuit,

    technologies: [],

    features: [
      "Voice & Text Interaction",
      "Multilingual Communication",
      "Automatic Language Detection",
      "Cloud & Local Hybrid Architecture",
      "Permission-Based Digital Operations",
      "Task Planning & Execution Workflow",
    ],

    links: {
      demo: "",
      frontend: "",
      backend: "",
    },
  },
];

export default projects;
