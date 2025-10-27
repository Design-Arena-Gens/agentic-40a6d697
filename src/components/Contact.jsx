"use client";

import { useState } from "react";

const socials = [
  {
    name: "Instagram",
    handle: "@jacobbeckmusic",
    href: "https://instagram.com",
  },
  {
    name: "YouTube",
    handle: "Jacob Beck",
    href: "https://youtube.com",
  },
  {
    name: "Facebook",
    handle: "Jacob Beck Official",
    href: "https://facebook.com",
  },
];

export default function Contact() {
  const [status, setStatus] = useState("idle");

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // In a production app, this is where you would send the message to an API or service.
    setStatus("submitted");
    form.reset();
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="contact">
      <div className="contact__inner">
        <div className="contact__copy">
          <p className="section-label">Connect</p>
          <h2 id="contact-heading">Let&apos;s create something unforgettable</h2>
          <p>
            For booking, collaborations, or press inquiries, send a message below. Stay in the loop with exclusive previews and tour announcements.
          </p>

          <ul className="contact__socials" aria-label="Social media links">
            {socials.map((social) => (
              <li key={social.name}>
                <a href={social.href} target="_blank" rel="noreferrer noopener">
                  <span>{social.name}</span>
                  <span>{social.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="contact__form-card">
          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="contact__fields">
              <div className="contact__field">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required autoComplete="name" />
              </div>
              <div className="contact__field">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                />
              </div>
            </div>
            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={4} required />
            </div>
            <button type="submit" className="btn">
              Send message
            </button>
            {status === "submitted" && (
              <p role="status" className="contact__status">
                Thank you! Your message has been noted — Jacob&#39;s team will be in touch.
              </p>
            )}
          </form>

          <div className="signup" aria-label="Newsletter signup">
            <h3>Newsletter</h3>
            <p>Receive monthly updates, early ticket access, and exclusive tracks.</p>
            <form className="signup__form" onSubmit={(event) => event.preventDefault()}>
              <label htmlFor="signup-email" className="visually-hidden">
                Email address
              </label>
              <input
                type="email"
                id="signup-email"
                name="signup-email"
                placeholder="you@example.com"
                required
                inputMode="email"
                autoComplete="email"
              />
              <button type="submit" className="btn secondary">
                Join list
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
