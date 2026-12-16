
import { Container } from "../../components/Container/Container";
import {
  FiMail,
  FiPhone,
  FiGithub,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";
import "./Contact.css";

const contacts = [
  {
    title: "Email",
    value: "sofiyazubrilova@gmail.com",
    href: "mailto:sofiyazubrilova@gmail.com",
    icon: <FiMail />,
  },
  {
    title: "Phone",
    value: "+45 91 69 74 66",
    href: "tel:+4591697466",
    icon: <FiPhone />,
  },
  {
    title: "GitHub",
    value: "github.com/mmsonixx",
    href: "https://github.com/mmsonixx",
    icon: <FiGithub />,
  },
  {
    title: "Location",
    value: "Søborg, Denmark",
    href: null,
    icon: <FiMapPin />,
  },
];

export const Contact = () => (
  <>
    <section className="contact" id="contact">
      <Container>
        <div className="contact__content">
          <span className="contact__subtitle">GET IN TOUCH</span>

          <h2 className="contact__title">
            Let's work <span>together!</span>
          </h2>

          <p className="contact__description">
            I am open to new opportunities, internships
            and collaborations. Feel free to contact me!
          </p>

          <div className="contact__list">
            {contacts.map((contact) => {
              const Content = (
                <>
                  <span className="contact__icon">
                    {contact.icon}
                  </span>

                  <span className="contact__info">
                    <span className="contact__label">
                      {contact.title}
                    </span>
                    <span className="contact__value">
                      {contact.value}
                    </span>
                  </span>

                  {contact.href && (
                    <FiArrowUpRight className="contact__arrow" />
                  )}
                </>
              );

              return contact.href ? (
                <a
                  key={contact.title}
                  href={contact.href}
                  className="contact__card"
                  target={
                    contact.title === "GitHub" ? "_blank" : undefined
                  }
                  rel={
                    contact.title === "GitHub"
                      ? "noreferrer"
                      : undefined
                  }
                >
                  {Content}
                </a>
              ) : (
                <div className="contact__card" key={contact.title}>
                  {Content}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>

    <footer className="footer">
      <Container>
        <div className="footer__content">
          <a href="#home" className="footer__logo">
            SOFIIA<span>.</span>
          </a>

          <p className="footer__copyright">
            © 2026 Sofiia Zubrilova. All rights reserved.
          </p>

          <a href="#home" className="footer__top">
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  </>
);
