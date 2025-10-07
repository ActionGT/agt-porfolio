import React from 'react';

// This component holds all the text and layout for your portfolio.
// You can edit your information here directly.
export default function Portfolio() {
  return (
    <div className="portfolio-container">
      <div className="portfolio-header">
        <h1>Gary Tracey</h1>
        <p className="subtitle">Junior Software Developer</p>
      </div>

      <div className="portfolio-section">
        <h2>About Me</h2>
        <p>
          With over 12 years of multifaceted experience in IT, from technical support to software development, I bring a unique, holistic perspective to every project. My passion for building elegant software solutions led me to earn a first-class honours Higher Diploma in Computing, and I'm eager to apply my diverse skill set to a challenging development role.
        </p>
      </div>

      <div className="portfolio-section">
        <h2>Core Competencies</h2>
        <div className="skills-grid">
          <div className="skill-item"><strong>Front-End:</strong> JavaScript, React, HTML/CSS, three.js</div>
          <div className="skill-item"><strong>Back-End:</strong> Python, Django, Java, C#</div>
          <div className="skill-item"><strong>Databases:</strong> SQL, MySQL</div>
          <div className="skill-item"><strong>Concepts:</strong> OOP, Algorithms, Data Structures</div>
        </div>
      </div>
      
      <div className="portfolio-section">
        <h2>Professional Experience Highlight</h2>
        <p>
          <strong>Junior Software Developer at EY Ireland:</strong> Developed a key internal corporate tax calculator using Django, Python, and JavaScript. This tool was instrumental in automating complex calculations, significantly improving efficiency and accuracy for the financial analysis team.
        </p>
      </div>

      <div className="portfolio-section">
        <h2>Contact</h2>
        <p>
          <strong>Email:</strong> gtracey@gmail.com<br />
          <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/gary-tracey-326968193" target="_blank" rel="noopener noreferrer">/in/gary-tracey</a>
        </p>
      </div>
    </div>
  );
}

