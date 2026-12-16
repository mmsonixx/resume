
import { Container } from "../../components/Container/Container";
import "./Experience.css";

const jobs = [
  {
    position: "Waitress",
    company: 'Restaurant "Нарешті"',
    period: "May 2026 – July 2026",
    tasks: [
      "Served restaurant guests and took orders.",
      "Advised customers about the menu and served food and drinks.",
      "Handled payments and kept the workplace clean and organised.",
      "Worked efficiently as part of a team.",
    ],
    learned:
      "Customer service, communication, order management, working under time pressure and teamwork.",
  },
  {
    position: "Barista",
    company: "CoffeeArt",
    period: "May 2025 – January 2026",
    tasks: [
      "Provided customer service and prepared drinks and quick meals.",
      "Kept the workplace and equipment clean.",
      "Monitored stock levels and prepared supply orders.",
      "Followed workplace procedures and service standards.",
    ],
    learned:
      "Preparing drinks, customer communication, stock management, organisation and efficient teamwork.",
  },
];

export const Experience = () => (
  <section className="experience" id="experience">
    <Container>
      <div className="experience__heading">
        <span className="experience__subtitle">MY JOURNEY</span>
        <h2 className="experience__title">
          Work <span>Experience</span>
        </h2>
      </div>

      <div className="experience__list">
        {jobs.map((job, index) => (
          <article className="experience__card" key={job.company}>
            <div className="experience__top">
              <div>
                <span className="experience__number">
                  0{index + 1}
                </span>
                <h3 className="experience__position">
                  {job.position}
                </h3>
                <p className="experience__company">
                  {job.company}
                </p>
              </div>

              <span className="experience__period">
                {job.period}
              </span>
            </div>

            <h4>Responsibilities</h4>

            <ul className="experience__tasks">
              {job.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>

            <div className="experience__learned">
              <h4>What I learned</h4>
              <p>{job.learned}</p>
            </div>
          </article>
        ))}
      </div>
    </Container>
  </section>
);
