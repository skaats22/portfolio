import "./ExperienceSnapshot.css";

const storySteps = [
  {
    period: "2016-2024",
    title: "Customer and revenue foundation",
    context: "Epson / Gartner / Oxford Economics",
    points: [
      "Worked directly with customers, executives, revenue teams, and technical buyers.",
      "Managed enterprise accounts, sold technical products, and learned how business workflows break down in the real world.",
    ],
  },
  {
    period: "2025",
    title: "Technical reset",
    context: "General Assembly / Stanford Online / Google Cloud",
    points: [
      "Completed a full-time software engineering immersive and kept building after the program ended.",
      "Added machine learning fundamentals, cloud foundations, and hands-on full-stack projects.",
    ],
  },
  {
    period: "Now",
    title: "Applied fintech and AI systems",
    context: "Carpay / Upcharge",
    points: [
      "Building Carpay Collect, an AI-powered collections platform across voice, SMS, email, push, and payments.",
      "Supporting merchant payment workflows, onboarding tools, API-connected flows, and internal GTM enablement.",
    ],
  },
  {
    period: "Direction",
    title: "Customer-facing technical systems",
    context: "Interests going forward",
    points: [
      "Drawn to work that combines customer empathy, implementation detail, technical curiosity, and real product usage.",
      "Most interested in environments where understanding users and understanding systems both matter.",
    ],
  },
];

const proofPoints = [
  { value: "8 yrs", label: "customer-facing sales and GTM experience" },
  { value: "$30M", label: "annual account revenue managed at Epson" },
  { value: "$4M+", label: "monthly merchant payment volume supported" },
  { value: "420 hrs", label: "full-time software engineering immersive" },
];

export default function ExperienceSnapshot() {
  return (
    <section className="experienceSnapshot" aria-labelledby="snapshot-title">
      <div className="snapshotHeader">
        <p className="snapshotEyebrow">How I got here</p>
        <h2 id="snapshot-title">Customer experience, now paired with technical depth.</h2>
        <p>
          A quick version of the path from sales and GTM into fintech, AI, and
          hands-on product systems.
        </p>
      </div>

      <div className="snapshotLayout">
        <div className="storyRail" aria-label="Career story">
          {storySteps.map((step, index) => (
            <article className="storyStep" key={step.title}>
              <div className="stepMarker" aria-hidden="true">
                {index + 1}
              </div>
              <div>
                <p className="stepPeriod">{step.period}</p>
                <h3>{step.title}</h3>
                <p className="stepContext">{step.context}</p>
                <ul>
                  {step.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <aside className="proofPanel" aria-label="Quick proof points">
          <p className="cardEyebrow">Quick proof</p>
          <h3>Signals worth scanning</h3>
          <div className="proofList">
            {proofPoints.map((point) => (
              <div className="proofItem" key={point.label}>
                <strong>{point.value}</strong>
                <span>{point.label}</span>
              </div>
            ))}
          </div>
          <div className="currentFocus">
            <p className="cardEyebrow">Current focus</p>
            <p>
              AI collections, payment workflows, implementation tooling, and
              customer-facing technical systems.
            </p>
          </div>
          <div className="snapshotContact">
            <p className="cardEyebrow">Connect</p>
            <a href="mailto:stevenakaats@gmail.com">stevenakaats@gmail.com</a>
            <a
              href="https://linkedin.com/in/stevekaats"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="/contact">Contact form</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
