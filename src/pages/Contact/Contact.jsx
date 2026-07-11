import ContactForm from "../../components/ContactForm/ContactForm";
import "./Contact.css";

export default function Contact() {
  return (
    <main className="contactPage">
      <section className="contactIntro">
        <p className="contactEyebrow">Contact</p>
        <h1>Let's talk through the work.</h1>
        <p>
          Best for customer-facing technical roles, implementation work,
          product systems, fintech workflows, and practical AI use cases.
        </p>
      </section>

      <section className="contactLayout" aria-label="Contact options">
        <aside className="contactDetails">
          <h2>Direct links</h2>
          <a href="mailto:stevenakaats@gmail.com">stevenakaats@gmail.com</a>
          <a
            href="https://linkedin.com/in/stevekaats"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <p>The form stays CAPTCHA-protected to reduce automated spam.</p>
        </aside>

        <div className="contactFormPanel">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
