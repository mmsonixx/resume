
import { Container } from "../../components/Container/Container";

import {
  AboutSection,
  AboutContent,
  AboutInfo,
  AboutSubtitle,
  AboutTitle,
  AboutText,
  AboutCards,
  AboutCard,
  AboutCardNumber,
} from "./About.styled.js";

export const About = () => {
  return (
    <AboutSection id="about">
      <Container>
        <AboutContent>

          <AboutInfo>
            <AboutSubtitle>
              GET TO KNOW ME
            </AboutSubtitle>

            <AboutTitle>
              About <span>Me</span>
            </AboutTitle>

            <AboutText>
              I am a responsible, flexible and fast-learning
              person who is motivated to develop both
              professionally and personally.
            </AboutText>

            <AboutText>
              I have experience in teamwork, customer service
              and project work. I work in an organised and
              careful manner and always focus on the quality
              of my work.
            </AboutText>

            <AboutText>
              I am interested in IT and web development.
              I enjoy creating responsive websites,
              learning new technologies and continuously
              improving my frontend development skills.
            </AboutText>
          </AboutInfo>

          <AboutCards>
            <AboutCard>
              <AboutCardNumber>01</AboutCardNumber>
              <h3>Responsibility</h3>
              <p>
                I take responsibility for my work
                and always try to deliver quality results.
              </p>
            </AboutCard>

            <AboutCard>
              <AboutCardNumber>02</AboutCardNumber>
              <h3>Teamwork</h3>
              <p>
                I enjoy collaborating, communicating
                and sharing ideas with others.
              </p>
            </AboutCard>

            <AboutCard>
              <AboutCardNumber>03</AboutCardNumber>
              <h3>Learning</h3>
              <p>
                I am always motivated to learn
                new technologies and improve my skills.
              </p>
            </AboutCard>

            <AboutCard>
              <AboutCardNumber>04</AboutCardNumber>
              <h3>Problem Solving</h3>
              <p>
                I approach challenges with a positive
                attitude and a willingness to find solutions.
              </p>
            </AboutCard>
          </AboutCards>

        </AboutContent>
      </Container>
    </AboutSection>
  );
};
