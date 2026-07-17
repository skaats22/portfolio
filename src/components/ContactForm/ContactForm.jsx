import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";
import "./ContactForm.css";

export default function ContactForm() {
  const form = useRef();
  const recaptcha = useRef();
  const [status, setStatus] = useState({ message: "", type: "" });
  const [captchaToken, setCaptchaToken] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    if (!captchaToken) {
      setStatus({
        message: "Please verify you are not a robot.",
        type: "error",
      });
      return;
    }

    const formData = new FormData(e.target);
    let name = formData.get("name") || "";
    const email = formData.get("email") || "";
    const message = formData.get("message") || "";

    const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);

    const templateParams = {
      name: capitalizedName,
      email,
      message,
    };

    emailjs
      .send(
        "service_veo5xei", // Your EmailJS service ID
        "template_74kzeli", // Your EmailJS template ID
        templateParams,
        "670bWeAta9lFOvq2F" // Your EmailJS public key
      )
      .then(
        () => {
          setStatus({ message: "Message sent successfully!", type: "success" });
          form.current.reset();
          setCaptchaToken("");
          recaptcha.current?.reset();
        },
        () => {
          setStatus({
            message: "Failed to send message. Try again later.",
            type: "error",
          });
        }
      );
  };

  return (
    <div className="contactFormWrap">
      {status.message && (
        <p className={`contactFormStatus ${status.type}`}>
          {status.message}
        </p>
      )}
      <form className="contactForm" ref={form} onSubmit={sendEmail}>
        <label className="contactField">
          <span>Name</span>
          <input type="text" name="name" required />
        </label>
        <label className="contactField">
          <span>Email</span>
          <input type="email" name="email" required />
        </label>
        <label className="contactField">
          <span>Message</span>
          <textarea name="message" required />
        </label>
        <ReCAPTCHA
          ref={recaptcha}
          sitekey="6LfTQl0rAAAAAEIpZsoHsSeN0tRr4oieH4U1cCNh"
          theme="dark"
          onChange={(token) => setCaptchaToken(token || "")}
          onExpired={() => setCaptchaToken("")}
        />
        <button className="contactSubmit" type="submit">Send message</button>
      </form>
    </div>
  );
}
