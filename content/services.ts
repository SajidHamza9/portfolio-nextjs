import type { Service } from "@/types/content";

export const services: Service[] = [
  {
    title: "Backend Development",
    description:
      "Robust, scalable server-side systems and APIs built with clean architecture and a focus on performance and reliability.",
    image: "/images/services/backend.svg",
    features: [
      "REST & GraphQL API design",
      "Database design & data modeling",
      "Authentication, caching & scalability",
    ],
  },
  {
    title: "Frontend Development",
    description:
      "Fast, responsive and accessible web interfaces built with modern JavaScript & TypeScript frameworks.",
    image: "/images/services/frontend.svg",
    features: [
      "React, Next.js & Angular",
      "Responsive, accessible UI",
      "Performance optimization",
    ],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Automated, cloud-native infrastructure and CI/CD pipelines for reliable, repeatable and scalable deployments.",
    image: "/images/services/cloud.svg",
    features: [
      "CI/CD pipelines",
      "Docker & containerization",
      "AWS & cloud infrastructure",
    ],
  },
];
