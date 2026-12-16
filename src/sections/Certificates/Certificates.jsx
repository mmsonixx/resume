
import { Container } from "../../components/Container/Container";
import { FiFileText, FiExternalLink } from "react-icons/fi";
import "./Certificates.css";

export const Certificates = () => (
  <section className="certificates" id="certificates">
    <Container>
      <div className="certificates__heading">
        <span className="certificates__subtitle">
          MY ACHIEVEMENTS
        </span>

        <h2 className="certificates__title">
          Certificates <span>& Achievements</span>
        </h2>

        <p className="certificates__description">
          Certificates and achievements from my learning journey.
        </p>
      </div>

      <article className="certificates__card">
        <div className="certificates__icon">
          <FiFileText />
        </div>

        <div className="certificates__info">
          <h3>Frontend Development</h3>
          <p>Frontend Development Certificate · 2026</p>
          <span>HTML · CSS · SCSS · JavaScript</span>
        </div>

        <a
          className="certificates__button"
          href="/certificates/frontend-certificate.pdf"
          target="_blank"
          rel="noreferrer"
        >
          View PDF <FiExternalLink />
        </a>
      </article>
    </Container>
  </section>
);
