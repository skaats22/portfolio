import ExperienceSnapshot from "../../components/ExperienceSnapshot/ExperienceSnapshot";
import carpayCollectLogo from "../../assets/carpay-collect-logo.png";
import profPic from "../../assets/profPic-optimized.jpg";
import upchargeLogo from "../../assets/upcharge-logo-full.png";
import "./HomePage.css";

const proofMetrics = [
  { value: "8 yrs", label: "customer-facing GTM" },
  { value: "420 hrs", label: "software engineering" },
  { value: "Fintech", label: "AI collections + payments" },
];

const featuredWork = [
  {
    title: "Carpay Collect",
    label: "AI-powered loan collections",
    logo: carpayCollectLogo,
    accent: "blue",
  },
  {
    title: "Upcharge",
    label: "Credit surcharging platform",
    logo: upchargeLogo,
    accent: "teal",
    logoTone: "light",
  },
  {
    title: "Independent builds",
    label: "Full-stack projects and prototypes",
    accent: "amber",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="heroSection">
        <div className="heroVisual" aria-label="Steve Kaats profile">
          <div className="heroPulse" aria-hidden="true" />
          <img src={profPic} alt="Steve Kaats" />
        </div>

        <div className="heroContent">
          <h1>Steve Kaats</h1>
          <p className="heroIntro">
            Bridging customer experience, product, and technical implementation.
          </p>

          <div className="heroProof" aria-label="Quick proof points">
            {proofMetrics.map((metric) => (
              <div className="heroProofItem" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="featuredWork" aria-labelledby="featured-work-title">
        <div className="featuredHeader">
          <h2 id="featured-work-title">Featured work</h2>
          <a href="/projects">View projects</a>
        </div>

        <div className="featuredGrid">
          {featuredWork.map((item) => (
            <article className={`featuredCard accent-${item.accent}`} key={item.title}>
              <div
                className={`featuredVisual ${
                  item.logoTone === "light" ? "lightLogo" : ""
                }`}
                aria-hidden="true"
              >
                {item.logo ? (
                  <img src={item.logo} alt="" />
                ) : (
                  <span>Builds</span>
                )}
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.label}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ExperienceSnapshot />
    </>
  );
}
