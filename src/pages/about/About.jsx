import React from "react";
import "./About.css";

import Education from "../../components/education/Education";
import Navbar from "../../components/headers/Navbar";
import Footer from "../../components/footers/Footer";

const About = () => {
  return (
    <>
      {/* <Navbar /> */}
      <section className="about-page">
        <div className="about-container">
          <h1>About Me</h1>
          <div className="about-content">
            <div className="about-text">
              <p>
                Hi! I'm Amir, a budding web developer dedicated to turning ideas
                into clean, functional, and visually appealing web experiences.
              </p>
              <p>
                My journey began with a curiosity for how websites work, which
                quickly turned into a passion for coding. I enjoy the process of
                learning new technologies and solving problems through logic and
                creativity.
              </p>
              <p>
                When I'm not writing code, you can find me diving into
                historical literature or catching up on the latest humor reels.
                I believe that a good sense of humor is just as important as a
                clean codebase!
              </p>
            </div>
            <div className="about-skills">
              <h3>My Toolkit</h3>
              <ul>
                <li>HTML5 & CSS3</li>
                <li>JavaScript (ES6+)</li>
                <li>React.js</li>
                <li>Responsive Web Design</li>
              </ul>
            </div>
          </div>
        </div>

        <Education />
      </section>
      {/* <Footer /> */}
    </>
  );
};

export default About;
