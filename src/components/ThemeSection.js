import React from 'react';

const ThemeSection = () => {
  return (
    <section id="theme" className="theme-section">
      <div className="container">
        <h2 className="section-title">The 2026 Dual Theme</h2>
        <p className="section-subtitle">
          This year marks a powerful convergence of two global calls to action, emphasizing that supporting women is not a subtraction, but an intentional multiplication of societal progress.
        </p>

        <div className="theme-grid">
          <div className="theme-card card-purple">
            <div className="icon">⚖️</div>
            <h3>Rights. Justice. Action.</h3>
            <p>
              The UN's official theme demands equal rights and justice for all women and girls. It focuses on dismantling discriminatory laws globally.
            </p>
          </div>
          <div className="theme-card card-green">
            <div className="icon">🤝</div>
            <h3>Give to Gain</h3>
            <p>
              The global campaign theme highlights the power of reciprocity. Sharing resources and opportunities creates stronger, inclusive communities.
            </p>
          </div>
          <div className="theme-card card-yellow">
            <div className="icon">📈</div>
            <h3>Collective Progress</h3>
            <p>
              Empowering women leads to stronger families and massive economic growth. When society gives women equal opportunities, the entire world gains.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThemeSection;