import styled from "styled-components";

const MainCheckout = styled.main`
  min-height: 100vh;
  padding: 2rem 3rem;
  background-color: #f3f3f3ff;

  @media (max-width: 900px) {
    padding: 1.5rem 1rem;
  }
`;

const CheckoutContainer = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1.2fr;
  gap: 2rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const TitleCheckout = styled.h1`
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.6rem;
`;

export {
  MainCheckout,
  CheckoutContainer,
  LeftColumn,
  RightColumn,
  TitleCheckout,
  SectionTitle,
};
