import React, { useState } from "react";
import { FaLinkedin, FaEnvelope, FaSpinner } from "react-icons/fa";
import { PROFILE } from "../config";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status === "error") setStatus("idle");
  };

  const openEmail = () => {
    window.location.href = `mailto:${PROFILE.email}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio message from ${formData.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await res.json();

      if (res.ok && data.success !== "false") {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
        return;
      }

      throw new Error("Form submit failed");
    } catch {
      const subject = encodeURIComponent(`Portfolio message from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const getButtonText = () => {
    if (status === "sending") return "Sending...";
    if (status === "success") return "Message Sent!";
    if (status === "error") return "Try Again";
    return "Send Message";
  };

  return (
    <section className="contact" id="contact">
      <div className="section-container">
        <div className="section-header">
          <p>Get in Touch</p>
          <h2>Contact Me</h2>
        </div>

        <div className="contact__grid">
          <div className="contact__cards">
            <div className="contact__card">
              <FaEnvelope className="contact__card-icon" />
              <h3>Email</h3>
              <p>{PROFILE.email}</p>
              <button type="button" className="contact__card-link" onClick={openEmail}>
                Send a message
              </button>
            </div>

            <div className="contact__card">
              <FaLinkedin className="contact__card-icon" />
              <h3>Linkedin</h3>
              <p>linkedin.com</p>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__card-link"
              >
                Send a message
              </a>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              required
              value={formData.name}
              onChange={handleChange}
              disabled={status === "sending"}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={handleChange}
              disabled={status === "sending"}
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your message"
              required
              value={formData.message}
              onChange={handleChange}
              disabled={status === "sending"}
            />

            {errorMsg && <p className="contact__error">{errorMsg}</p>}

            <button
              type="submit"
              className={`btn btn-filled contact__submit ${
                status === "success" ? "contact__submit--success" : ""
              }`}
              disabled={status === "sending"}
            >
              {status === "sending" && <FaSpinner className="contact__spinner" />}
              {getButtonText()}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
