import React from "react";

const ProjectCard1 = (props) => {
  return (
    <div className="project-card">
      <h3>{props.title}</h3>
      <p>{props.desc}</p>
      <div className="tech-stack">{props.tech}</div>
      <button className="view-btn">View Project</button>
    </div>
  );
};

export default ProjectCard1;
