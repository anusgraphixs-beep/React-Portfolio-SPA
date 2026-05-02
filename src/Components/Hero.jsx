import React from "React";
import "./Hero.css";
import heroImg from "../assets/profile.png";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-left">
        <p className="hero-tag">Creative Designer & Developer</p>

        <h1>
          Hi, I'm <span>Anas</span>
        </h1>

        <h2>Graphic Designer • UI/UX Designer • Web Developer</h2>

        <p className="hero-description">
          I create visually stunning designs, modern UI/UX experiences,
          and high-performance websites that bring ideas to life.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">View Portfolio</button>
          <button className="btn-secondary">Contact Me</button>
        </div>
      </div>   

      <div className="hero-right">
        <div className="image-wrapper">
          <img src={heroImg} alt="Anas" />
        </div>
      </div>
    </section>
  );
}

export default Hero;