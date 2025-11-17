import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

const MainPost = styled.main`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f3f3f3ff;
`;

const Card = styled.section`
  background-color: #ffffff;
  padding: 2.5rem 2rem;
  border-radius: 18px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  text-align: center;
  max-width: 420px;
`;

const Title = styled.h1`
  font-size: 1.7rem;
  margin-bottom: 1rem;
`;

const Text = styled.p`
  margin-bottom: 1.5rem;
  color: #555;
`;

const BackLink = styled(Link)`
  display: inline-block;
  margin-top: 0.5rem;
  color: #0077cc;
  text-decoration: underline;
  font-size: 0.95rem;

  &:hover {
    color: #005999;
  }
`;

const PostCheckout: React.FC = () => {
  return (
    <MainPost>
      <Card>
        <Title>¡Gracias por tu compra! 🎉</Title>
        <Text>
          Tu pedido ha sido registrado. En breve recibirás un correo con el
          resumen de tu compra.
        </Text>
        <BackLink to="/">Volver a la tienda</BackLink>
      </Card>
    </MainPost>
  );
};

export default PostCheckout;
