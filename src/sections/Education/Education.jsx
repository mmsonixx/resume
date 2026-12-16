
import { Container } from "../../components/Container/Container";
import "./Education.css";

const education = [
  {
    degree: "Bachelor's Degree in Computer Science",
    institution: 'National University "Zaporizhzhia Polytechnic"',
    period: "2025 – 2026",
    description:
      "Completed the first year of a Bachelor's degree in Computer Science. Studied basic programming, C++, object-oriented programming and fundamental computer science concepts.",
    type: "University",
  },
  {
    degree: "General Secondary Education",
    institution: 'Zaporizhzhia Academic Lyceum "Vybir"',
    period: "2014 – 2025",
    description:
      "Completed general secondary education with a humanities-focused study programme. Developed an interest in computer science and web development.",
    type: "School",
  },
];

export const Education = () => (
  <section className="education" id="education">
    <Container>
      <div className="education__heading">
        <span className="education__subtitle">MY BACKGROUND</span>
        <h2 className="education__title">
          Education <span>& Learning</span>
        </h2>
      </div>

      <div className="education__list">
        {education.map((item) => (
          <article className="education__card" key={item.type}>
            <span className="education__type">{item.type}</span>

            <div className="education__info">
              <h3>{item.degree}</h3>
              <h4>{item.institution}</h4>
              <p>{item.description}</p>
            </div>

            <span className="education__period">
              {item.period}
            </span>
          </article>
        ))}
      </div>
    </Container>
  </section>
);
