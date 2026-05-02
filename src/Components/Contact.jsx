import React from "React";
import "./Contact.css";
import { FaInstagram, FaFacebook, FaLinkedin, FaGithub, FaTiktok } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact">

      <div className="contact-container">

        {/* LEFT - FORM */}
        <div className="contact-left">

          <h2>Contact Me</h2>
          <p>Feel free to reach out for work or collaboration</p>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message..." required></textarea>
            <button type="submit">Send Message</button>
          </form>

        </div>

        {/* RIGHT - SOCIAL */}
        <div className="contact-right">

          <h3>Connect With Me</h3>

          <div className="social-icons">

            <a href="https://www.instagram.com/anus.graphixs/" target="_blank"><FaInstagram /></a>
            <a href="https://www.tiktok.com/@anusgraphix" target="_blank"><FaTiktok /></a>
            <a href="https://www.facebook.com/anas.syed.779857" target="_blank"><FaFacebook /></a>
            <a href="https://www.linkedin.com/in/anus-graphixs786/?skipRedirect=true" target="_blank"><FaLinkedin /></a>
            <a href="https://github.com/anusgraphixs-beep" target="_blank"><FaGithub /></a>

          </div>

        </div>

      </div>

      {/* FAQ SECTION */}
      <div className="faq">

        <h3>FAQs</h3>

        <div className="faq-item">
          <h4>How can I contact you?</h4>
          <p>You can send me a message through the contact form.</p>
        </div>

        <div className="faq-item">
          <h4>Do you work on freelance projects?</h4>
          <p>Yes, I am available for freelance and remote work.</p>
        </div>

        <div className="faq-item">
          <h4>What services do you provide?</h4>
          <p>Graphic Design, UI/UX Design and Web Development.</p>
        </div>

      </div>

    </section>
  );
}

export default Contact;