import {
  FaCloud,
  FaCode,
  FaDatabase,
  FaProjectDiagram,
  FaTools,
} from "react-icons/fa";
import "./Skills.css";

const toolkitGroups = [
  {
    title: "Frontend",
    icon: FaCode,
    tools: ["React", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind"],
  },
  {
    title: "Backend & Data",
    icon: FaDatabase,
    tools: ["Python", "Django", "Node", "Express", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Product Systems",
    icon: FaProjectDiagram,
    tools: ["APIs", "Webhooks", "Payment flows", "AI workflows", "Internal tools"],
  },
  {
    title: "Cloud & Tools",
    icon: FaCloud,
    tools: ["Git", "GitHub", "Vercel", "Google Cloud foundations", "OAuth"],
  },
];

const learningPath = [
  {
    title: "Software Engineering Immersive",
    detail: "420-hour full-time program focused on full-stack development.",
  },
  {
    title: "Machine Learning Specialization",
    detail: "100+ hours covering supervised learning, neural networks, and model evaluation.",
  },
  {
    title: "Google Cloud Digital Leader",
    detail: "Cloud fundamentals, architecture, operations, and business use cases.",
  },
  {
    title: "B.A. Neuroscience",
    detail: "USC foundation in analytical thinking, systems, and human behavior.",
  },
];

const appliedInterests = [
  "Implementing customer workflows",
  "Connecting APIs and operational tools",
  "Improving product onboarding",
  "Translating customer needs into technical requirements",
  "Building useful internal systems",
];

export default function Skills() {
  return (
    <main className="toolkitPage">
      <section className="toolkitHero">
        <p className="toolkitEyebrow">Toolkit</p>
        <h1>Technical foundation for customer-facing systems.</h1>
        <p>
          A practical mix of full-stack development, cloud fundamentals,
          product workflows, and customer context.
        </p>
      </section>

      <section className="toolkitGrid" aria-label="Technical toolkit">
        {toolkitGroups.map((group) => (
          <article className="toolkitCard" key={group.title}>
            <group.icon className="toolkitIcon" aria-hidden="true" />
            <h2>{group.title}</h2>
            <div className="toolList">
              {group.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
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
            Most interested in work where technical systems touch real users.
          </p>
          <ul>
            {appliedInterests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </aside>
      </section>
    </main>
  );
}
