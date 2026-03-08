import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <h2>IWD 2026</h2>
        <p>Celebrating the social, economic, cultural, and political achievements of women worldwide.</p>
        <small>&copy; {new Date().getFullYear()} International Women's Day Celebration. All rights reserved.</small>
      </div>
    </footer>
  );
};

export default Footer;