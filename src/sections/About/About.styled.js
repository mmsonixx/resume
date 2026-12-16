
import styled from "styled-components";

export const AboutSection = styled.section`
  padding: 90px 0;
`;

export const AboutContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 35px;
  }
`;

export const AboutInfo = styled.div``;

export const AboutSubtitle = styled.span`
  color: #a78bfa;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 2px;
`;

export const AboutTitle = styled.h2`
  font-size: 42px;
  margin: 12px 0 25px;

  span {
    color: #a78bfa;
  }

  @media (max-width: 768px) {
    font-size: 34px;
  }
`;

export const AboutText = styled.p`
  color: #a1a1aa;
  font-size: 15px;
  margin-bottom: 18px;
`;

export const AboutCards = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const AboutCard = styled.article`
  padding: 25px;
  background: #19191f;
  border: 1px solid #30303a;
  border-radius: 12px;
  transition: 0.3s;

  &:hover {
    border-color: #a78bfa;
    transform: translateY(-5px);
  }

  h3 {
    margin: 15px 0 8px;
    font-size: 17px;
  }

  p {
    color: #a1a1aa;
    font-size: 13px;
  }
`;

export const AboutCardNumber = styled.span`
  color: #a78bfa;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 2px;
`;
