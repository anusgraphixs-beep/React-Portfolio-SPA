import React from "React";
import "./About.css";

function About() {
  return (
    <section id="about" className="about">

      <div className="about-container">

        <div className="about-left">
          <h2>About Me</h2>

          <p>
            I am <span>Anas</span>, a creative Graphic Designer, UI/UX Designer,
            and Frontend Web Developer. I love turning ideas into visually
            stunning and user-friendly digital experiences.
          </p>

          <p>
            I specialize in designing modern brands, intuitive interfaces, and
            responsive websites that deliver both beauty and performance.
          </p>

          <div className="about-stats">
            <div>
              <h3>2+</h3>
              <p>Years Experience</p>
            </div>

            <div>
              <h3>50+</h3>
              <p>Projects Completed</p>
            </div>

            <div>
              <h3>100%</h3>
              <p>Client Satisfaction</p>
            </div>
          </div>
        </div>

        <div className="about-right">
          <div className="glass-card">
            <h3>My Expertise</h3>

            <ul>
              <li> Graphic Design (Photoshop, Illustrator, CorelDraw, Canva)</li>
              <li> UI/UX Design (Figma)</li>
              <li> Web Development (React, HTML, CSS, JS)</li>
            </ul>
          </div>
        </div>

      </div>

    </section>
  );
}

export default About;