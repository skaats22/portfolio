import {
  FaCode,
  FaDatabase,
  FaHandshake,
  FaProjectDiagram,
  FaTools,
  FaArrowRight,
} from "react-icons/fa";
import "./Skills.css";

const toolkitGroups = [
  {
    title: "Product + Implementation",
    icon: FaHandshake,
    accent: "teal",
    line: "Turning customer mess into useful rollout plans.",
    tools: ["Requirements", "Onboarding", "Enablement"],
  },
  {
    title: "Fintech Systems",
    icon: FaProjectDiagram,
    accent: "blue",
    line: "Payments, collections, and workflows where details matter.",
    tools: ["Payments", "Surcharging", "Collections"],
  },
  {
    title: "Full-Stack Foundation",
    icon: FaCode,
    accent: "amber",
    line: "Enough code to build, debug, and speak clearly with engineers.",
    tools: ["React", "Python", "Node"],
  },
  {
    title: "Technical Fluency",
    icon: FaDatabase,
    accent: "purple",
    line: "Comfortable around the moving parts behind customer workflows.",
    tools: ["APIs", "Data models", "AI workflows"],
  },
];

const learningPath = [
  {
    title: "420-hour SWE immersive",
    detail: "Full-stack development.",
  },
  {
    title: "Machine learning specialization",
    detail: "Models, evaluation, neural networks.",
  },
  {
    title: "Google Cloud Digital Leader",
    detail: "Cloud fundamentals and business use cases.",
  },
  {
    title: "B.A. Neuroscience",
    detail: "Systems, behavior, analytical thinking.",
  },
];

const appliedInterests = [
  "Customer workflows",
  "Payments and collections",
  "Technical requirements",
  "Rollout and adoption",
];

export default function Skills() {
  return (
    <main className="toolkitPage">
      <section className="toolkitHero">
        <h1>Toolkit for customer-facing technical work.</h1>
        <p>
          Practical range across customer workflows, fintech systems,
          implementation, and full-stack fundamentals.
        </p>
      </section>

      <section className="toolkitGrid" aria-label="Technical toolkit">
        {toolkitGroups.map((group) => (
          <article className={`toolkitCard accent-${group.accent}`} key={group.title}>
            <div className="toolkitVisual" aria-hidden="true">
              <group.icon />
            </div>
            <div className="toolkitCardBody">
              <h2>{group.title}</h2>
              <p>{group.line}</p>
              <div className="toolList">
                {group.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="toolkitStory">
        <div className="learningPanel">
          <p className="toolkitEyebrow">How I learned</p>
          <h2>Structured training, then applied practice.</h2>
          <div className="learningList">
            {learningPath.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="appliedPanel">
          <FaTools aria-hidden="true" />
          <h2>Where it shows up</h2>
          <p>
            Most interested in work where technical systems touch real users,
            revenue workflows, and operational teams.
          </p>
          <ul>
            {appliedInterests.map((interest) => (
              <li key={interest}>
                <FaArrowRight aria-hidden="true" />
                {interest}
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </main>
  );
}
