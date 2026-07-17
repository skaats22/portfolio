import { FaGithub } from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import carpayCollectLogo from "../../assets/carpay-collect-logo.png";
import upchargeLogo from "../../assets/upcharge-logo-full.png";
import "./Projects.css";

const professionalWork = [
  {
    name: "Carpay Collect",
    type: "Professional product work",
    logo: carpayCollectLogo,
    summary:
      "AI-powered loan collections platform focused on customer engagement, payment recovery workflows, and multi-channel borrower communication.",
    proof: [
      "Worked across voice, SMS, email, mobile push notifications, and payment workflow concepts.",
      "Translated collections and operational needs into product requirements and internal tooling.",
      "Supported customer-facing rollout work where product, technical detail, and adoption all mattered.",
    ],
    technologies: [
      "Fintech",
      "AI workflows",
      "Loan collections",
      "Payments",
      "Customer systems",
      "Implementation",
    ],
  },
  {
    name: "Upcharge",
    type: "Professional product work",
    logo: upchargeLogo,
    publicLink: "https://upchargepayments.com",
    summary:
      "Credit surcharging platform helping businesses reduce card-processing fee impact through compliant payment workflows and public-facing savings tools.",
    proof: [
      "Worked on customer-facing payment workflow concepts and product rollout needs.",
      "Translated merchant pain points into clearer product and implementation requirements.",
      "Supported GTM enablement around payments, customer adoption, and operational clarity.",
    ],
    technologies: [
      "Payments",
      "Surcharging",
      "Merchant workflows",
      "Implementation",
      "GTM enablement",
    ],
  },
];

const projects = [
  {
    name: "American Roofing & Waterproofing",
    type: "Small business platform",
    accent: "#2563eb",
    link: "https://github.com/skaats22/american-roofing",
    summary:
      "A full-stack site built to help a local service business capture leads, show completed work, collect reviews, and manage admin content.",
    proof: [
      "Photo upload workflow backed by AWS S3",
      "Admin tools for reviews and portfolio content",
      "JWT authentication and REST API routes",
    ],
    technologies: [
      "React",
      "Vite",
      "Tailwind",
      "Node",
      "Express",
      "MongoDB",
      "AWS S3",
      "JWT",
    ],
    screenshots: [
      "https://imgur.com/IFuJtbJ.jpg",
      "https://imgur.com/V111mas.jpg",
      "https://imgur.com/WEq7Rg3.jpg",
      "https://imgur.com/Oof4R5D.jpg",
    ],
  },
  {
    name: "Sales Meeting Summarizer",
    type: "AI workflow prototype",
    accent: "#d97706",
    link: "https://github.com/skaats22/summarizer",
    summary:
      "A full-stack experiment that turns messy sales meeting notes into concise summaries and follow-up drafts.",
    proof: [
      "React interface for note capture and generated outputs",
      "Django REST API for summarization endpoints",
      "Explores LLM workflows through a sales/customer lens",
    ],
    technologies: [
      "React",
      "Vite",
      "Django REST Framework",
      "Hugging Face",
      "Flan-T5",
      "Docker",
    ],
    placeholder: {
      label: "In progress",
      title: "Sales notes -> summary -> follow-up",
      detail: "Workflow prototype for turning unstructured meeting notes into useful customer follow-up.",
    },
  },
  {
    name: "DigiWorld",
    type: "Collection app",
    accent: "#7c3aed",
    link: "https://github.com/skaats22/digiworld",
    summary:
      "A collecting app for browsing, saving, and managing Digimon in a user account.",
    proof: [
      "Authenticated user flows",
      "Relational data modeling with Django",
      "Custom CSS interface built around collection management",
    ],
    technologies: ["Python", "Django", "PostgreSQL", "Django ORM", "CSS"],
    screenshots: [
      "https://imgur.com/IZAIg0X.jpg",
      "https://imgur.com/VMCHoT0.jpg",
      "https://imgur.com/Hd8KfsS.jpg",
    ],
  },
  {
    name: "Poptaco",
    type: "Local discovery app",
    accent: "#dc2626",
    link: "https://github.com/skaats22/poptaco",
    summary:
      "A server-rendered app for discovering, reviewing, and managing taco stand listings.",
    proof: [
      "CRUD flows for places and reviews",
      "MongoDB data models for users, reviews, and listings",
      "Responsive EJS views using custom CSS",
    ],
    technologies: ["Node", "Express", "EJS", "MongoDB", "Mongoose", "CSS"],
    screenshots: [
      "https://imgur.com/5pCBKMc.jpg",
      "https://imgur.com/H91PsVa.jpg",
      "https://imgur.com/JY2I24q.jpg",
    ],
  },
];

export default function Projects() {
  return (
    <main className="projectsPage">
      <section className="projectsIntro">
        <p className="projectsEyebrow">Projects</p>
        <h1>Proof I can turn a workflow into software.</h1>
        <p>
          A few builds that show the bridge between customer problems, product
          thinking, and hands-on technical implementation.
        </p>
      </section>

      <section className="projectSection" aria-labelledby="professional-work-title">
        <div className="projectSectionHeader">
          <p className="projectsEyebrow">Professional product work</p>
          <h2 id="professional-work-title">Real fintech systems</h2>
        </div>

        <div className="professionalWork">
          {professionalWork.map((work) => (
            <article className="professionalCard" key={work.name}>
              <div className="professionalLogoPlate">
                <img src={work.logo} alt={`${work.name} logo`} />
              </div>

              <div className="professionalContent">
                <p className="projectType">{work.type}</p>
                <h2>{work.name}</h2>
                <p className="projectSummary">{work.summary}</p>

                <div className="projectProof">
                  <h3>What it demonstrates</h3>
                  <ul>
                    {work.proof.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="projectTech">
                  {work.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="professionalAction">
                  {work.publicLink ? (
                    <a
                      className="projectLink"
                      href={work.publicLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View public site
                      <FaArrowUpRightFromSquare aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="privateWorkNote">
                      Professional work summary
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="projectSection" aria-labelledby="independent-builds-title">
        <div className="projectSectionHeader">
          <p className="projectsEyebrow">Independent builds</p>
          <h2 id="independent-builds-title">Hands-on technical practice</h2>
        </div>

        <div className="projectGrid">
          {projects.map((project) => (
            <article
              className="projectCard"
              key={project.name}
              style={{ "--project-accent": project.accent }}
            >
              <div className="projectMedia" aria-label={`${project.name} media`}>
                {project.placeholder ? (
                  <div className="projectPlaceholder">
                    <span>{project.placeholder.label}</span>
                    <strong>{project.placeholder.title}</strong>
                    <p>{project.placeholder.detail}</p>
                  </div>
                ) : (
                  project.screenshots.map((src, index) => (
                    <div className="projectShot" key={src}>
                      <img
                        src={src}
                        alt={`${project.name} screenshot ${index + 1}`}
                      />
                    </div>
                  ))
                )}
              </div>

              <div className="projectContent">
                <div>
                  <p className="projectType">{project.type}</p>
                  <h2>{project.name}</h2>
                  <p className="projectSummary">{project.summary}</p>
                </div>

                <div className="projectProof">
                  <h3>What it demonstrates</h3>
                  <ul>
                    {project.proof.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="projectTech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <a
                  className="projectLink"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub aria-hidden="true" />
                  View code
                  <FaArrowUpRightFromSquare aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
