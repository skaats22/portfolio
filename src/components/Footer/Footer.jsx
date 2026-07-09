import "./Footer.css";
import linkedin from "../../assets/liblack.png";

export default function Footer() {
  return (
    <footer className="footer">
      <p>&copy; 2026 Steve Kaats</p>
      <div className="footerLinks">
        <a href="mailto:stevenakaats@gmail.com">Email</a>
        <a
          href="https://linkedin.com/in/stevekaats"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
        >
          <img src={linkedin} alt="" />
        </a>
      </div>
    </footer>
  );
}
