import React from "React";
import "./Skills.css";

function Skills() {
  return (
    <section id="skills" className="skills">

      <h2 className="title">My Skills</h2>
      <p className="subtitle">Tools & technologies I work with</p>

      <div className="skills-container">

        {/* Graphic Design */}
        <div className="skill-card">
          <h3>🎨 Graphic Design</h3>

          <div className="skill">
            <p>Photoshop</p>
            <div className="bar"><span style={{width: "95%"}}></span></div>
          </div>

          <div className="skill">
            <p>Illustrator</p>
            <div className="bar"><span style={{width: "90%"}}></span></div>
          </div>

          <div className="skill">
            <p>CorelDraw</p>
            <div className="bar"><span style={{width: "85%"}}></span></div>
          </div>

          <div className="skill">
            <p>Canva</p>
            <div className="bar"><span style={{width: "92%"}}></span></div>
          </div>
        </div>

        {/* UI/UX */}
        <div className="skill-card">
          <h3>🖥 UI/UX Design</h3>

          <div className="skill">
            <p>Figma</p>
            <div className="bar"><span style={{width: "90%"}}></span></div>
          </div>

          <div className="skill">
            <p>Wireframing</p>
            <div className="bar"><span style={{width: "85%"}}></span></div>
          </div>

          <div className="skill">
            <p>Prototyping</p>
            <div className="bar"><span style={{width: "88%"}}></span></div>
          </div>
        </div>

        {/* Web Dev */}
        <div className="skill-card">
          <h3>💻 Web Development</h3>

          <div className="skill">
            <p>HTML</p>
            <div className="bar"><span style={{width: "95%"}}></span></div>
          </div>

          <div className="skill">
            <p>CSS</p>
            <div className="bar"><span style={{width: "90%"}}></span></div>
          </div>

          <div className="skill">
            <p>JavaScript</p>
            <div className="bar"><span style={{width: "85%"}}></span></div>
          </div>

          <div className="skill">
            <p>React</p>
            <div className="bar"><span style={{width: "80%"}}></span></div>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Skills;