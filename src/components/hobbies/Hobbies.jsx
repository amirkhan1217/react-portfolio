import React from 'react';
import './Hobbies.css';

const Hobbies = () => {
  return (
    <section className="hobbies-section">
      <h2 className="section-title">Beyond Coding</h2>
      <div className="hobbies-grid">
        <div className="hobby-card">
          <span className="icon">📚</span>
          <h3>Historical Literature</h3>
          <p>I enjoy diving into history books to understand the past and gain new perspectives.</p>
        </div>
        <div className="hobby-card">
          <span className="icon">😂</span>
          <h3>Comedy & Reels</h3>
          <p>I love keeping things lighthearted. Whether it's a funny clip or a clever reel, a good laugh is my favorite way to recharge.</p>
        </div>
      </div>
    </section>
  );
};

export default Hobbies;