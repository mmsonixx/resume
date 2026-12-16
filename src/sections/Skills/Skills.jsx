
import { Container } from "../../components/Container/Container";
import "./Skills.css";

const technicalSkills = [
  "HTML",
  "CSS",
  "SCSS / SASS",
  "JavaScript",
  "C++",
  "Git",
  "GitHub",
  "Figma",
  "Responsive Web Design",
  "Web Design",
];

const learningSkills = ["React"];

const personalSkills = [
  "Communication",
  "Responsibility",
  "Teamwork",
  "Problem Solving",
  "Adaptability",
  "Organisation",
  "Attention to Detail",
  "Fast Learning",
];

export const Skills = () => (
  <section className="skills" id="skills">
    <Container>
      <div className="skills__heading">
        <span className="skills__subtitle">WHAT I CAN DO</span>
        <h2 className="skills__title">
          My <span>Skills</span>
        </h2>
      </div>

      <div className="skills__content">
        <div className="skills__block">
          <h3 className="skills__block-title">
            Technical Skills
          </h3>

          <div className="skills__list">
            {technicalSkills.map((skill) => (
              <span className="skills__item" key={skill}>
                {skill}
              </span>
            ))}
          </div>

          <h3 className="skills__block-title skills__learning-title">
            Currently Learning
          </h3>

          <div className="skills__list">
            {learningSkills.map((skill) => (
              <span
                className="skills__item skills__item--learning"
                key={skill}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="skills__block">
          <h3 className="skills__block-title">
            Personal Skills
          </h3>

          <div className="skills__list">
            {personalSkills.map((skill) => (
              <span className="skills__item" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Container>
  </section>
);
