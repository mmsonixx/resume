
import { Container } from "../../components/Container/Container";
import "./Courses.css";

const courses = [
  {
    title: "Frontend Development",
    period: "2026",
    duration: "164 days",
    description:
      "Studied HTML, CSS, SCSS and JavaScript. Worked on individual and team web projects and gained practical experience in creating responsive websites.",
    topics: ["HTML", "CSS", "SCSS", "JavaScript"],
  },
  {
    title: "Frontend Development",
    period: "2026",
    duration: "30 days",
    description:
      "Continued learning frontend development with a strong focus on JavaScript. Developed practical skills through web projects and explored modern web development.",
    topics: ["JavaScript", "Web Projects", "Frontend"],
  },
];

export const Courses = () => (
  <section className="courses" id="courses">
    <Container>
      <div className="courses__heading">
        <span className="courses__subtitle">CONTINUOUS LEARNING</span>
        <h2 className="courses__title">
          Courses <span>& Training</span>
        </h2>
      </div>

      <div className="courses__list">
        {courses.map((course, index) => (
          <article className="courses__card" key={index}>
            <span className="courses__number">
              0{index + 1}
            </span>

            <div className="courses__info">
              <h3>{course.title}</h3>
              <span className="courses__duration">
                {course.period} · {course.duration}
              </span>

              <p>{course.description}</p>

              <div className="courses__topics">
                {course.topics.map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Container>
  </section>
);
