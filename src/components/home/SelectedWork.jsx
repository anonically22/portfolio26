import React from 'react';
import Heading from '../common/Heading.jsx';
import ProjectGrid from '../common/ProjectGrid.jsx';
import ProjectCard from '../common/ProjectCard.jsx';
import projectsData from '../../data/projects.json';

export default function SelectedWork() {
  const featuredProjects = projectsData.filter(p => p.featured);

  return (
    <div className="flex flex-col gap-12">
      <Heading title="Selected Work" description="A collection of recent projects and explorations." />
      <ProjectGrid>
        {featuredProjects.map(project => (
          <ProjectCard 
            key={project.id}
            title={project.title}
            year={project.year}
            category={project.category}
            status={project.status || "Completed"}
          />
        ))}
      </ProjectGrid>
    </div>
  );
}
