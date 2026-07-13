import React, { useState } from "react";
import {
  FaEnvelope,
  FaLinkedin,
  FaSpinner,
} from "react-icons/fa";
import { PROFILE } from "../config";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      setForm({
        name: "",
        email: "",
        message: "",
      });

      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  return (
    <section className="contact" id="contact">
      <div className="section-container">
        <div className="section-header">
          <p>Get In Touch</p>
          <h2>Contact Me</h2>
        </div>

        <div className="contact__grid">

          {/* Contact Cards */}

          <div className="contact__cards">

            <div className="contact__card">
              <FaEnvelope className="contact__card-icon" />

              <h3>Email</h3>

              <p>{PROFILE.email}</p>

              <a
                href={`mailto:${PROFILE.email}`}
                className="contact__card-link"
              >
                Send Email
              </a>
            </div>

            <div className="contact__card">
              <FaLinkedin className="contact__card-icon" />

              <h3>LinkedIn</h3>

              <p>linkedin.com</p>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__card-link"
              >
                View LinkedIn
              </a>
            </div>

          </div>

          {/* Contact Form */}

          <form
            className="contact__form"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <textarea
              rows="7"
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              className={`btn btn-filled contact__submit ${
                success ? "contact__submit--success" : ""
              }`}
              disabled={loading}
            >
              {loading ? (
                <>
                  <FaSpinner className="contact__spinner" />
                  Sending...
                </>
              ) : success ? (
                "Message Sent ✓"
              ) : (
                "Send Message"
              )}
            </button>

          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;