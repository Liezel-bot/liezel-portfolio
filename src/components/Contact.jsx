import { useState } from "react";
import "./styles/contact.css";
import useFadeIn from "../hooks/useFadeIn";

const EMAIL = "liezelannbcardente@gmail.com";

export default function Contact() {
  const contactRef = useFadeIn();
  const [status, setStatus] = useState("idle"); 
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    e.currentTarget.reset();
    setStatus("success");
  };

  return (
    <section id="contact" ref={contactRef} className="contact fade-in">
      <div className="contact-inner">
        <div className="contact-info">
          <h2 className="contact-title">Let’s build something together.</h2>

          <p className="contact-lead">
            Have a project, an idea, or just want to say hi? Send me a message
            and I’ll get back to you.
          </p>

          <p className="contact-status">
            <span className="contact-dot" aria-hidden="true" />
            Available for new projects
          </p>

          <div className="contact-email">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <button type="button" onClick={copyEmail} className="contact-copy">
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>

        <div className="contact-panel" aria-live="polite">
          {status === "success" ? (
            <div className="contact-success">
              <h3>Message sent</h3>
              <p>Thanks for reaching out. I’ll reply to your email soon.</p>
              <button
                type="button"
                className="contact-send"
                onClick={() => setStatus("idle")}
              >
                Send another
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <label className="contact-field">
                <span>Your name</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Jane Dela Cruz"
                />
              </label>

              <label className="contact-field">
                <span>Your email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="jane@example.com"
                />
              </label>

              <label className="contact-field">
                <span>Message</span>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project or idea…"
                />
              </label>

              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                className="contact-honey"
                aria-hidden="true"
              />

              <button type="submit" className="contact-send">
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}