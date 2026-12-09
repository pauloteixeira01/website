import type { Experiment } from "@/types/experiment";

export const experiments: readonly Experiment[] = [
  {
    id: "EXP-001",
    slug: "smart-stock",
    title: "Smart Stock",

    description:
      "An intelligent inventory management system exploring automation, predictive analytics and artificial intelligence.",

    overview:
      "Smart Stock is an experimental platform focused on intelligent inventory management. Its objective is to combine software engineering, data analysis and machine learning to improve inventory operations and explore predictive capabilities.",

    status: "in-progress",

    domains: ["artificial-intelligence", "software-engineering", "automation"],

    technologies: [
      "TypeScript",
      "Python",
      "React",
      "Next.js",
      "NestJS",
      "FastAPI",
      "PostgreSQL",
      "Prisma",
    ],

    featured: true,

    objectives: [
      "Develop a reliable inventory management platform.",
      "Explore machine learning for inventory demand forecasting.",
      "Automate inventory monitoring and operational processes.",
      "Investigate predictive analytics for inventory optimization.",
      "Apply scalable and maintainable software architecture.",
    ],

    milestones: [
      {
        id: "EXP-001-M01",
        title: "Project Initialization",
        description:
          "Define the initial architecture, technology stack and development environment.",
        status: "completed",
      },
      {
        id: "EXP-001-M02",
        title: "Backend Development",
        description:
          "Implement the core inventory management services and business rules.",
        status: "in-progress",
      },
      {
        id: "EXP-001-M03",
        title: "Frontend Development",
        description:
          "Build the application interface and integrate the operational services.",
        status: "in-progress",
      },
      {
        id: "EXP-001-M04",
        title: "Predictive Intelligence",
        description:
          "Research and implement machine learning models for inventory forecasting.",
        status: "pending",
      },
      {
        id: "EXP-001-M05",
        title: "System Validation",
        description:
          "Evaluate system reliability, predictive accuracy and operational performance.",
        status: "pending",
      },
    ],

    logs: [
      {
        id: "EXP-001-L01",
        date: "2026-07-09",
        title: "Experiment Initialized",
        description:
          "The Smart Stock project was initiated to explore intelligent inventory management through software engineering and artificial intelligence.",
      },
    ],
  },

  {
    id: "EXP-002",
    slug: "underground-cyberspace",
    title: "Underground Cyberspace",

    description:
      "An independent digital territory inspired by cyberpunk culture, terminal interfaces and futuristic human-computer interaction.",

    overview:
      "An ongoing experiment in web design, digital aesthetics and interactive interfaces. Underground Cyberspace explores how a personal website can become an immersive environment for sharing knowledge, ideas and technological experiments.",

    status: "in-progress",

    domains: ["software-engineering", "experimental-technology"],

    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "CSS Animations",
    ],

    featured: true,

    repositoryUrl: "https://github.com/pauloteixeira01/website",

    objectives: [
      "Create an independent digital territory inspired by cyberpunk culture.",
      "Explore immersive terminal-based user interfaces.",
      "Develop a consistent cyberpunk design system.",
      "Build an interactive environment for knowledge sharing.",
      "Experiment with alternative human-computer interaction patterns.",
    ],

    milestones: [
      {
        id: "EXP-002-M01",
        title: "Cyberpunk Design System",
        description:
          "Establish the visual identity, typography, color palette and reusable interface components.",
        status: "completed",
      },
      {
        id: "EXP-002-M02",
        title: "Root Terminal",
        description:
          "Transform the homepage into an immersive cyberpunk terminal interface.",
        status: "completed",
      },
      {
        id: "EXP-002-M03",
        title: "Underground Archives",
        description:
          "Develop the knowledge archive and Neural Reader experience.",
        status: "completed",
      },
      {
        id: "EXP-002-M04",
        title: "Underground Lab",
        description:
          "Build the experimental laboratory and external source code network.",
        status: "in-progress",
      },
      {
        id: "EXP-002-M05",
        title: "Connect Interface",
        description: "Redesign the communication and contact interface.",
        status: "pending",
      },
      {
        id: "EXP-002-M06",
        title: "Interactive Terminal",
        description:
          "Explore command-based navigation and interactive terminal functionality.",
        status: "pending",
      },
    ],

    logs: [],
  },
];

export function getExperimentBySlug(slug: string): Experiment | undefined {
  return experiments.find((experiment) => experiment.slug === slug);
}

export function getFeaturedExperiments(): Experiment[] {
  return experiments.filter((experiment) => experiment.featured);
}

export function getOtherExperiments(slug: string): Experiment[] {
  return experiments.filter((experiment) => experiment.slug !== slug);
}
