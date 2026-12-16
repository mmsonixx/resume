
import { Container } from "../../components/Container/Container";
import "./Languages.css";

const languages = [
  {
    name: "Ukrainian",
    level: "Native",
    skills: {
      Understanding: "Native",
      Speaking: "Native",
      Reading: "Native",
      Writing: "Native",
    },
  },
  {
    name: "Russian",
    level: "Native",
    skills: {
      Understanding: "Native",
      Speaking: "Native",
      Reading: "Native",
      Writing: "Native",
    },
  },
  {
    name: "English",
    level: "Beginner",
    skills: {
      Understanding: "Intermediate",
      Speaking: "Beginner",
      Reading: "Intermediate",
      Writing: "Intermediate",
    },
  },
];

export const Languages = () => (
  <section className="languages" id="languages">
    <Container>
      <div className="languages__heading">
        <span className="languages__subtitle">
          COMMUNICATION
        </span>

        <h2 className="languages__title">
          Languages <span>I Speak</span>
        </h2>
      </div>

      <div className="languages__list">
        {languages.map((language) => (
          <article className="languages__card" key={language.name}>
            <div className="languages__top">
              <h3>{language.name}</h3>
              <span>{language.level}</span>
            </div>

            <div className="languages__details">
              {Object.entries(language.skills).map(([skill, level]) => (
                <div className="languages__row" key={skill}>
                  <span>{skill}</span>
                  <span>{level}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Container>
  </section>
);
