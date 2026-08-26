import type { Experience } from "@/types/content";

export const experiences: Experience[] = [
  {
    role: "Full Stack Developer",
    company: "Deloitte",
    type: "Full-time",
    period: "Nov 2023 — Present",
    location: "Grenoble, France",
    projects: [
      {
        name: "Data Portal",
        summary:
          "the data platform of a global leader in industrial technology.",
        highlights: [
          "Full-stack development of new features, including a module for integrating Power BI dashboards.",
          "Improved platform performance: SQL query optimization, caching, response compression, and front-end bundle size reduction.",
          "Designed and deployed a multi-region (3-region) AWS architecture that reduced latency and increased availability, with monitoring (alarms, alerts) and centralized logging.",
        ],
        tech: [
          "Angular",
          "NestJS",
          "TypeScript",
          "Webpack",
          "Docker",
          "CI/CD",
          "GitHub Actions",
          "AWS",
          "PostgreSQL",
          "Jest",
          "gzip",
        ],
      },
      {
        name: "FinOps Platform",
        summary: "cloud infrastructure cost tracking for internal teams.",
        highlights: [
          "Developed a FinOps platform providing real-time visibility into costs and per-team budget management.",
        ],
        tech: [
          "React",
          "NestJS",
          "TypeScript",
          "AWS SDK",
          "Azure SDK",
          "Google Cloud SDK",
          "Jest",
        ],
      },
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Neoxia",
    type: "End-of-studies internship",
    period: "Mar 2023 — Aug 2023",
    location: "Grenoble, France",
    projects: [
      {
        summary:
          "Internal management and steering platform: time tracking, project evaluation, and quality-of-work-life surveys.",
        highlights: [
          "Developed new features across all three tools of the platform, from the front end to the database.",
          "Introduced a GraphQL API alongside the REST API for better performance on critical use cases.",
        ],
        tech: [
          "Angular",
          "TypeScript",
          "Tailwind CSS",
          "NestJS",
          "GraphQL",
          "PostgreSQL",
          "Jest",
          "Cypress",
        ],
      },
    ],
  },
  {
    role: "Cloud Full Stack Developer",
    company: "4D",
    type: "End-of-studies internship",
    period: "Feb 2022 — Jun 2022",
    location: "Rabat, Morocco",
    projects: [
      {
        summary:
          "Administration dashboard letting support teams manage client applications deployed on 4D Cloud.",
        highlights: [
          "Designed and developed the application end to end, from business need to production.",
          "Next.js front end with server-side rendering (SSR) and a fully serverless backend of Lambda functions exposed through API Gateway.",
        ],
        tech: [
          "Next.js",
          "React",
          "Node.js",
          "TypeScript",
          "AWS Lambda",
          "API Gateway",
          "DynamoDB",
          "Cognito",
          "Amplify",
          "Serverless Framework",
          "Jest",
          "Cypress",
        ],
      },
    ],
  },
  {
    role: "Full Stack Developer",
    company: "BEAMTEL",
    type: "Internship",
    period: "Jul 2021 — Sep 2021",
    location: "Rabat, Morocco",
    projects: [
      {
        summary:
          "Designed, developed and deployed the 5G EVENT MOROCCO event website, including integration of the CMI payment gateway.",
        tech: ["React", "Material UI", "Node.js", "Express", "MongoDB"],
      },
    ],
  },
];
