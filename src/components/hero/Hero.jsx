import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Hi, I'm Amir</h1>
        <p>A passionate beginner developer building web experiences.</p>
        <div className="hero-buttons">
          <button className="btn-primary">View Projects</button>
          <button className="btn-secondary">Contact Me</button>
        </div>
      </div>
      <div className="hero-image">
        {/* Replace with your image */}
        <div className="placeholder-img"></div>
      </div>
    </section>
  );
};

export default Hero;