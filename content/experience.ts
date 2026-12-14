import type { Experience } from "@/types/content";

export const experiences: Experience[] = [
  {
    role: "Full Stack Developer",
    company: "Deloitte",
    type: "Full-time",
    period: "Nov 2023 — Aug 2026",
    location: "Grenoble, France",
    projects: [
      {
        name: "Data Portal",
        summary:
          "the data platform of a global leader in industrial technology, centralizing group data (dashboards, analytics) to drive performance.",
        highlights: [
          "End-to-end development of a Power BI integration module: dashboard embedding via the JS SDK, secure embed-token generation, workspace/report retrieval through the Power BI REST API, and an admin UI for report access rights.",
          "Structured the Angular architecture into decoupled modules (NgRx + Signals, RxJS) and built reusable design-system components (Tailwind CSS, Storybook, RGAA compliance) alongside the Product Owner and UX/UI team.",
          "Optimized load times (lazy loading, client-side caching, Webpack tuning, gzip compression): ~40% smaller initial bundle and ~35% faster load time.",
          "Designed REST APIs with NestJS, modeled the PostgreSQL database with TypeORM, and built background cron jobs (e.g. access-rights sync) on a separate job server with scheduling and execution history.",
          "Optimized SQL queries (indexing, eliminating N+1 queries) and compressed HTTP responses, halving response times on critical endpoints.",
          "Designed a multi-region AWS architecture (Europe, Americas, Asia) with ALB and Auto Scaling Groups, plus cross-region PostgreSQL replication on RDS, cutting average latency by ~50%.",
          "Containerized services with Docker, improved CI/CD with a configurable GitHub Actions pipeline (3x faster deployments), and set up CloudWatch monitoring and alerting.",
          "Maintained >80% test coverage with Jest and SonarQube quality gates integrated into CI/CD.",
        ],
        tech: [
          "Angular",
          "TypeScript",
          "RxJS",
          "NgRx",
          "Tailwind CSS",
          "Storybook",
          "Power BI",
          "NestJS",
          "TypeORM",
          "PostgreSQL",
          "Docker",
          "GitHub Actions",
          "AWS",
          "Webpack",
          "Jest",
          "SonarQube",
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
          "Delivered end-to-end features across all three apps of the platform, from the front end to the database, ensuring functional and technical consistency.",
          "Built responsive, modular Angular interfaces in TypeScript with Tailwind CSS and reusable components.",
          "Designed REST APIs with NestJS, complemented by a GraphQL API to load complex screens in a single request, and modeled the PostgreSQL database with TypeORM.",
          "Automated team notifications and reminders on Mattermost via GCP cron jobs, webhooks, and NestJS endpoints, removing manual follow-ups.",
          "Covered core user journeys with Jest unit tests and Cypress end-to-end tests.",
        ],
        tech: [
          "Angular",
          "TypeScript",
          "Tailwind CSS",
          "NestJS",
          "TypeORM",
          "GraphQL",
          "PostgreSQL",
          "Jest",
          "Cypress",
          "GCP",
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
          "Designed and developed the application end to end, from business-need analysis to production.",
          "Built the admin interface in Next.js, React, and TypeScript: supervision dashboards, instance-management forms, and server-side rendering (SSR).",
          "Built a fully serverless backend: AWS Lambda functions in Node.js and TypeScript exposed through Amazon API Gateway, with DynamoDB table modeling.",
          "Secured access with AWS Cognito authentication and authorization policies for support users, plus endpoint protection via API Gateway.",
          "Deployed with Infrastructure as Code (Serverless Framework) and continuous deployment on AWS Amplify, tested with Jest and Cypress.",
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
