import React, { useState } from "react";
import "./ProjectCard3.css";

const ProjectCard3 = ({ title, desc }) => {
  // useState(false) initializes the state as 'false' (not liked)
  // 'isLiked' is the current value
  // 'setIsLiked' is the function we use to update that value
  const [isLiked, setIsLiked] = useState(false);

  const toggleLike = () => {
    setIsLiked(!isLiked); // Flips the value (true becomes false, false becomes true)
  };

  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{desc}</p>

      {/* The button style changes based on the state */}
      <button
        className={isLiked ? "like-btn liked" : "like-btn"}
        onClick={toggleLike}
      >
        {isLiked ? "❤️ Liked" : "🤍 Like"}
      </button>
    </div>
  );
};

export default ProjectCard3;
