import {
  FaCode,
  FaComments,
  FaCreditCard,
} from "react-icons/fa6";
import { Link } from "react-router";
import "./ExperienceSnapshot.css";

const storySteps = [
  {
    period: "2016-2024",
    title: "Customer-first foundation",
    Icon: FaComments,
    accent: "teal",
    summary: "Sales, GTM, technical buyers, real workflow pain.",
  },
  {
    period: "2025",
    title: "Technical upskill",
    Icon: FaCode,
    accent: "amber",
    summary: "Full-stack training layered onto customer-facing experience.",
  },
  {
    period: "Now",
    title: "Fintech systems in practice",
    Icon: FaCreditCard,
    accent: "blue",
    summary: "AI collections, payments, implementation, customer workflows.",
  },
];

export default function ExperienceSnapshot() {
  return (
    <section className="experienceSnapshot" aria-labelledby="snapshot-title">
      <div className="snapshotHeader">
        <h2 id="snapshot-title">Experience snapshot</h2>
        <Link to="/experience">View full experience</Link>
      </div>

      <div className="compactStory" aria-label="Career story">
        {storySteps.map((step, index) => (
          <article className={`compactStep accent-${step.accent}`} key={step.title}>
            <div className="compactIcon" aria-hidden="true">
              <step.Icon />
            </div>
            <div>
              <p className="stepPeriod">{step.period}</p>
              <h3>{step.title}</h3>
              <p>{step.summary}</p>
            </div>
            {index < storySteps.length - 1 && (
              <span className="stepConnector" aria-hidden="true" />
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
