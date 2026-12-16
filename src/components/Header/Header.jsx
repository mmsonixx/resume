
import { useState } from "react";
import { Container } from "../Container/Container";
import "./Header.css";

const links = [
  { title: "About", href: "#about" },
  { title: "Experience", href: "#experience" },
  { title: "Education", href: "#education" },
  { title: "Skills", href: "#skills" },
  { title: "Certificates", href: "#certificates" },
];

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <Container>
        <div className="header__content">
          <a href="#home" className="header__logo">
            SOFIIA<span>.</span>
          </a>

          <nav
            className={`header__nav ${
              isOpen ? "header__nav--open" : ""
            }`}
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="header__link"
                onClick={() => setIsOpen(false)}
              >
                {link.title}
              </a>
            ))}

            <a
              href="#contact"
              className="header__contact"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
          </nav>

          <button
            className="header__menu"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? "×" : "☰"}
          </button>
        </div>
      </Container>
    </header>
  );
};
