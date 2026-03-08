import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <p className="hero-subtitle">March 8, 2026</p>
        <h1 className="hero-title">Give to Gain.</h1>
        <p className="hero-text">
          When we invest in women, we all rise. Join the global movement to dismantle barriers and enforce equal rights, justice, and action for all women and girls.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">Join the Movement</button>
          <button className="btn-outline">Learn More</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;