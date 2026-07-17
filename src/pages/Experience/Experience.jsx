import {
  FaCode,
  FaComments,
  FaCreditCard,
  FaLightbulb,
  FaPeopleArrows,
  FaScrewdriverWrench,
} from "react-icons/fa6";
import "./Experience.css";

const timeline = [
  {
    period: "2016-2024",
    title: "Customer and revenue foundation",
    org: "Epson / Gartner / Oxford Economics",
    icon: FaComments,
    accent: "teal",
    summary:
      "Worked closest to customers, revenue teams, executives, and technical buyers.",
    proof: [
      "Managed enterprise accounts and learned how buying decisions actually happen.",
      "Built the habit of translating vague customer pain into clearer business needs.",
      "Saw where tools, workflows, and handoffs break down in the real world.",
    ],
  },
  {
    period: "2025",
    title: "Technical reset",
    org: "General Assembly / Stanford Online / Google Cloud",
    icon: FaCode,
    accent: "amber",
    summary:
      "Stepped into software fundamentals so I could understand systems more deeply.",
    proof: [
      "Completed a full-time software engineering immersive.",
      "Built full-stack projects across React, Node, Python, Django, and databases.",
      "Added cloud and machine learning fundamentals to understand modern product systems.",
    ],
  },
  {
    period: "Now",
    title: "Fintech product systems",
    org: "Carpay / Upcharge",
    icon: FaCreditCard,
    accent: "blue",
    summary:
      "Working on payments, AI collections, customer workflows, and implementation details.",
    proof: [
      "Building around voice, SMS, email, push, payment, and collections workflows.",
      "Supporting product requirements, rollout needs, internal tools, and GTM enablement.",
      "Working between customer reality, technical constraints, and product decisions.",
    ],
  },
];

const operatingStyle = [
  {
    title: "Customer translator",
    icon: FaPeopleArrows,
    detail:
      "Comfortable sitting between customers, product, GTM, and engineering without losing the plot.",
  },
  {
    title: "Systems learner",
    icon: FaScrewdriverWrench,
    detail:
      "I like understanding how the workflow actually works, not just the slide that describes it.",
  },
  {
    title: "Useful over flashy",
    icon: FaLightbulb,
    detail:
      "I'm drawn to practical tools, smoother handoffs, better onboarding, and products people actually use.",
  },
];

export default function Experience() {
  return (
    <main className="experiencePage">
      <section className="experienceHero">
        <p className="experienceEyebrow">Experience</p>
        <h1>The through-line is customer-facing technical systems.</h1>
        <p>
          Sales gave me the customer muscle. Engineering training gave me the
          technical base. Fintech product work is where those two sides meet.
        </p>
      </section>

      <section className="experienceTimeline" aria-label="Experience timeline">
        {timeline.map((item) => (
          <article className={`experienceStep accent-${item.accent}`} key={item.title}>
            <div className="experienceMarker" aria-hidden="true">
              <item.icon />
            </div>
            <div className="experienceStepBody">
              <p className="experiencePeriod">{item.period}</p>
              <h2>{item.title}</h2>
              <p className="experienceOrg">{item.org}</p>
              <p className="experienceSummary">{item.summary}</p>
              <ul>
                {item.proof.map((proof) => (
                  <li key={proof}>{proof}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="personalSection" aria-labelledby="personal-title">
        <div>
          <p className="experienceEyebrow">Personal style</p>
          <h2 id="personal-title">A little more human than the resume version.</h2>
        </div>

        <div className="personalGrid">
          {operatingStyle.map((item) => (
            <article className="personalCard" key={item.title}>
              <item.icon aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
