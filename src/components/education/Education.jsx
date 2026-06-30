import React from "react";
import "./Education.css";

const Education = () => {
  const educationData = [
    {
      id: 1,
      title: "Self-Taught Web Development",
      period: "2025 - Present",
      description:
        "Focused on building projects with React, JavaScript, HTML, and CSS.",
    },
    {
      id: 2,
      title: "Programming Fundamentals",
      period: "2025",
      description:
        "Learning core computer science concepts and data structures.",
    },
  ];

  return (
    <section className="education-section">
      <h2 className="section-title">My Learning Journey</h2>
      <div className="education-grid">
        {educationData.map((item) => (
          <div key={item.id} className="education-card">
            <h3>{item.title}</h3>
            <span className="period">{item.period}</span>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
