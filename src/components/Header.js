import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-nav">
        <div className="logo">💜 IWD 2026</div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#theme">2026 Theme</a>
          <a href="#events">Events</a>
        </nav>
        <button className="btn-primary">Get Involved</button>
      </div>
    </header>
  );
};

export default Header;