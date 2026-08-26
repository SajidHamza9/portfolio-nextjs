"use client";

import React from "react";
import type { Experience as ExperienceType } from "@/types/content";
import {
  Item,
  Dot,
  Card,
  Header,
  Role,
  Type,
  Period,
  SubHeader,
  Company,
  Location,
  Project,
  ProjectSummary,
  ProjectName,
  Highlights,
  Tech,
  TechLabel,
} from "./styles";

type ExperienceItemProps = ExperienceType & {
  animation: "fade-right" | "fade-left";
};

const ExperienceItem = ({
  role,
  company,
  type,
  period,
  location,
  projects,
  animation,
}: ExperienceItemProps) => {
  return (
    <Item>
      <Dot />
      <Card data-aos={animation}>
        <Header>
          <Role>
            {role} <Type>({type})</Type>
          </Role>
          <Period>{period}</Period>
        </Header>
        <SubHeader>
          <Company>{company}</Company>
          <Location>{location}</Location>
        </SubHeader>

        {projects.map((project, index) => (
          <Project key={project.name ?? index}>
            <ProjectSummary>
              {project.name && <ProjectName>{project.name}</ProjectName>}
              {project.name ? " — " : ""}
              {project.summary}
            </ProjectSummary>
            {project.highlights && project.highlights.length > 0 && (
              <Highlights>
                {project.highlights.map((highlight, i) => (
                  <li key={i}>{highlight}</li>
                ))}
              </Highlights>
            )}
            <Tech>
              <TechLabel>Tech:</TechLabel> {project.tech.join(", ")}
            </Tech>
          </Project>
        ))}
      </Card>
    </Item>
  );
};

export default ExperienceItem;
