import React from "react";
import "./Projects.css";

import Navbar from "../../components/headers/Navbar";
import Footer from "../../components/footers/Footer";
import ProjectCard from "./ProjectCard";
import ProjectCard1 from "./ProjectCard1";
import ProjectCard3 from "./ProjectCard3";

const Projects = () => {
  const projectList = [
    {
      id: 1,
      title: "Tribute Website",
      desc: "A biography project for A.P.J. Abdul Kalam featuring a custom layout.",
      tech: "HTML, CSS",
    },
    {
      id: 2,
      title: "Job Application Form",
      desc: "An interactive form capturing user inputs via JavaScript.",
      tech: "HTML, CSS, JavaScript",
    },
    {
      id: 3,
      title: "Glassmorphism Login",
      desc: "A modern login form utilizing a blurred-background aesthetic.",
      tech: "CSS, HTML",
    },
  ];

  const projectList1 = [
    {
      id: 1,
      title: "List 2 Tribute Website",
      desc: "A biography project for A.P.J. Abdul Kalam featuring a custom layout.",
      tech: "HTML, CSS",
    },
    {
      id: 2,
      title: "List 2 Job Application Form",
      desc: "An interactive form capturing user inputs via JavaScript.",
      tech: "HTML, CSS, JavaScript",
    },
    {
      id: 3,
      title: "List 2 Glassmorphism Login",
      desc: "A modern login form utilizing a blurred-background aesthetic.",
      tech: "CSS, HTML",
    },
  ];

  return (
    <>
      {/* <Navbar /> */}
      <section className="projects-section">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {/* {projectList.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="tech-stack">{project.tech}</div>
              <button className="view-btn">View Project</button>
            </div>
          ))} */}

          {/* By Props (complete project) */}
          {projectList.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}

          {/* By Props */}
          {projectList1.map((project, index) => (
            <ProjectCard1
              key={index}
              title={project.title}
              desc={project.desc}
              tech={project.tech}
            />
          ))}

          {/* By Props with useState in ProjectCard3 */}
          {projectList.map((project, index) => (
            <ProjectCard3
              key={index}
              title={project.title}
              desc={project.desc}
            />
          ))}

          {/* <div className="project-card">
            <h3>{projectList[0].title}</h3>
            <p>{projectList[0].desc}</p>
            <div className="tech-stack">{projectList[0].tech}</div>
            <button className="view-btn">View Project</button>
          </div>
          <div className="project-card">
            <h3>{projectList[1].title}</h3>
            <p>{projectList[1].desc}</p>
            <div className="tech-stack">{projectList[1].tech}</div>
            <button className="view-btn">View Project</button>
          </div>
          <div className="project-card">
            <h3>{projectList[2].title}</h3>
            <p>{projectList[2].desc}</p>
            <div className="tech-stack">{projectList[2].tech}</div>
            <button className="view-btn">View Project</button>
          </div> */}
        </div>
      </section>
      {/* <Footer /> */}
    </>
  );
};

export default Projects;
