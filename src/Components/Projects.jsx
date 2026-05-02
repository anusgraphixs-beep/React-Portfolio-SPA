import React from "React";
import "./Projects.css";

import p1 from "../assets/projects/project1.png";
import p2 from "../assets/projects/project2.png";
import p3 from "../assets/projects/project3.png";
import p4 from "../assets/projects/project4.png";   

function Projects() {
  return (
    <section id="project" className="projects">

      <h2 className="title">My Projects</h2>
      <p className="subtitle">Some of my recent work</p>

      <div className="projects-container">

        <div className="project-card">
          <img src={p1} alt="project" />
          <div className="overlay">
            <h3>Brand Design</h3>
            <p>Logo & Identity</p>
          </div>
        </div>

        <div className="project-card">
          <img src={p2} alt="project" />
          <div className="overlay">
            <h3>UI/UX Design</h3>
            <p>Mobile App UI</p>
          </div>
        </div>

        <div className="project-card">
          <img src={p3} alt="project" />
          <div className="overlay">
            <h3>Web Design</h3>
            <p>Modern Website</p>
          </div>
        </div>

        <div className="project-card">
          <img src={p4} alt="project" />
          <div className="overlay">
            <h3>Social Media</h3>
            <p>Creative Posts</p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Projects;