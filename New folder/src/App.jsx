import React from 'react';
import BackgroundCanvas from './components/BackgroundCanvas';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import About from './pages/About';
import ScrollRaspberry from './components/ScrollRaspberry'; // <-- Import added
import Projects from './pages/Projects';
import Achievements from './pages/Achievements';
import Skills from './pages/Skills';
import Teams from './pages/Teams';
import Contact from './pages/Contact';
import './styles/global.css';

function App() {
  return (
    <div className="app-container">
      <BackgroundCanvas />
      <Cursor />
      <Navbar />
      <main className="main-content">
        <About />
        
        {/* The interactive scroll element goes here */}
        <ScrollRaspberry /> 
        
        <Projects />
        <Achievements />
        <Skills />
        <Teams />
        <Contact />
      </main>
    </div>
  );
}

export default App;