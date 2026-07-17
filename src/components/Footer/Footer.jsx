import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>Steve Kaats · 2026</p>
      <div className="footerLinks">
        <a href="/contact">Contact</a>
        <a
          href="https://linkedin.com/in/stevekaats"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
