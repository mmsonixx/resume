
import { Container } from "../../components/Container/Container";
import "./Hero.css";

export const Hero = () => {
  return (
    <section className="hero" id="home">
      <Container>
        <div className="hero__content">

          <div className="hero__info">
            <span className="hero__greeting">
              HELLO, I'M SOFIIA
            </span>

            <h1 className="hero__title">
              Sofiia <span>Zubrilova</span>
            </h1>

            <h2 className="hero__profession">
              Junior Frontend Developer
            </h2>

            <p className="hero__description">
              I am a motivated and responsible person
              passionate about frontend development.
              I enjoy creating responsive websites,
              learning new technologies and improving
              my programming skills.
            </p>

            <p className="hero__location">
              <span>⌖</span> Søborg, Denmark
            </p>

            <div className="hero__buttons">
              <a href="#contact" className="hero__button">
                Contact Me <span>↗</span>
              </a>

              <a
                href="https://github.com/mmsonixx"
                target="_blank"
                rel="noreferrer"
                className="hero__button hero__button--outline"
              >
                GitHub <span>↗</span>
              </a>
            </div>

            <a href="#about" className="hero__scroll">
              <span>↓</span> Scroll to explore
            </a>
          </div>

          <div className="hero__decoration">
            <div className="hero__circle">
              <span className="hero__circle-text">CREATIVE</span>
              <span className="hero__circle-name">S.</span>
              <span className="hero__circle-bottom">
                FRONTEND DEVELOPER
              </span>
            </div>

            <div className="hero__tag hero__tag--top">
              HTML / CSS
            </div>

            <div className="hero__tag hero__tag--bottom">
              JavaScript / React
            </div>

            <div className="hero__glow"></div>
          </div>

        </div>
      </Container>
    </section>
  );
};
