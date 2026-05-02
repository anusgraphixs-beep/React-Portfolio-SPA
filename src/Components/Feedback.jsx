import React, { useState } from "react";
import "./Feedback.css";

function Feedback() {
  const [form, setForm] = useState({
    name: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for your feedback!");
    setForm({ name: "", message: "" });
  };

  return (
    <section id="feedback" className="feedback-section">

      <h2 className="feedback-title">Client Feedback</h2>
      <p className="feedback-subtitle">
        What people say about my work
      </p>

      {/* Cards */}
      <div className="feedback-grid">
        <div className="feedback-card">
          <p>“Amazing design quality and very professional work.”</p>
          <h4>Ahmed Khan</h4>
          <span>⭐⭐⭐⭐⭐</span>
        </div>

        <div className="feedback-card">
          <p>“UI/UX design was clean and exactly what I needed.”</p>
          <h4>Sarah Ali</h4>
          <span>⭐⭐⭐⭐⭐</span>
        </div>

        <div className="feedback-card">
          <p>“Great graphic design skills. Highly recommended.”</p>
          <h4>Ali Raza</h4>
          <span>⭐⭐⭐⭐⭐</span>
        </div>
      </div>

      {/* Form */}
      <div className="feedback-form-wrapper">

        <h3>Leave Your Feedback</h3>
        <p>Share your experience after working with me</p>

        <form onSubmit={handleSubmit} className="feedback-form">

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Feedback..."
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit Feedback</button>

        </form>
      </div>

    </section>
  );
}

export default Feedback;