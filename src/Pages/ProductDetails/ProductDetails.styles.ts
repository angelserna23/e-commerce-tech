import styled from "styled-components";

const MainDetails = styled.main`
  padding: 2rem;
  display: grid;
  grid-template-columns: 1.2fr 1.8fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ImgContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ImgProductDetails = styled.img`
  max-width: 100%;
  border-radius: 16px;
`;

const InfoContainer = styled.section`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const TitleDetails = styled.h1`
  font-size: 1.8rem;
  font-weight: 600;
`;

const PriceDetails = styled.p`
  font-size: 1.4rem;
  font-weight: 600;
  color: #333;
`;

const DescriptionDetails = styled.p`
  line-height: 1.5;
  color: #555;
`;

const CategoryDetails = styled.span`
  display: inline-block;
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
  background-color: #f1f1f1;
  font-size: 0.9rem;
`;

const ButtonAddCartDetails = styled.button`
  cursor: pointer;
  background-color: #f3c83c;
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 18px;
  font-weight: 500;
  margin-top: 1rem;
  transition: all 0.2s ease;

  &:hover {
    background-color: #e0b936;
  }
`;

const BackLink = styled.button`
  margin-top: 1rem;
  border: none;
  background: transparent;
  color: #0077cc;
  cursor: pointer;
  text-decoration: underline;
  align-self: flex-start;
`;

export {
  MainDetails,
  ImgContainer,
  ImgProductDetails,
  InfoContainer,
  TitleDetails,
  PriceDetails,
  DescriptionDetails,
  CategoryDetails,
  ButtonAddCartDetails,
  BackLink,
};
