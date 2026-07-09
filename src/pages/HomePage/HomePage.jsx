import ExperienceSnapshot from "../../components/ExperienceSnapshot/ExperienceSnapshot";
import profPic from "../../assets/profPic-optimized.jpg";
import "./HomePage.css";

export default function HomePage() {
  return (
    <>
      <section className="heroSection">
        <img className="heroAvatar" src={profPic} alt="Steve Kaats" />
        <div className="heroContent">
          <h1>Steve Kaats</h1>
          <p className="heroIntro">
            Turning customer problems into working systems.
          </p>
        </div>
      </section>

      <ExperienceSnapshot />
    </>
  );
}
