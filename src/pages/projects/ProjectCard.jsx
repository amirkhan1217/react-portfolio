import React from "react";

const ProjectCard = ({ project }) => {
  return (
    <div key={project.id} className="project-card">
      <h3>{project.title}</h3>
      <p>{project.desc}</p>
      <div className="tech-stack">{project.tech}</div>
      <button className="view-btn">View Project</button>
    </div>
  );
};

export default ProjectCard;
