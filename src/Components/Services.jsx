import React from "React";
import "./Services.css";

function Services() {
  return (
    <section id="services" className="services">

      <h2 className="services-title">My Services</h2>
      <p className="services-subtitle">
        What I can do for you
      </p>

      <div className="services-container">

        {/* Graphic Design */}
        <div className="service-card">
          <div className="icon">🎨</div>
          <h3>Graphic Design</h3>
          <p>
            I create logos, branding, social media posts, banners,
            and visually appealing designs that make your brand stand out.
          </p>
          <span>Photoshop • Illustrator • CorelDraw • Canva</span>
        </div>

        {/* UI/UX */}
        <div className="service-card">
          <div className="icon">🖥</div>
          <h3>UI/UX Design</h3>
          <p>
            I design modern and user-friendly interfaces, wireframes,
            and prototypes that provide smooth user experience.
          </p>
          <span>Figma • Wireframes • Prototypes</span>
        </div>

        {/* Web Dev */}
        <div className="service-card">
          <div className="icon">💻</div>
          <h3>Web Development</h3>
          <p>
            I build responsive and fast websites using modern technologies
            with clean UI and optimized performance.
          </p>
          <span>React • HTML • CSS • JavaScript</span>
        </div>

      </div>

    </section>
  );
}

export default Services;