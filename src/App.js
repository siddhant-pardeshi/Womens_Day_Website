import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import ThemeSection from './components/ThemeSection';
import Events from './components/Events';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <ThemeSection />
        <Events />
      </main>
      <Footer />
    </div>
  );
}

export default App;
