import styled from "styled-components";
import { Link } from "react-router-dom";

const MainRegister = styled.main`
  min-height: 100vh; /* ocupa toda la pantalla */
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f3f3f3ff;
`;

const ArticleRegister = styled.article`
  background-color: #ffffff;
  padding: 2.5rem 2rem;
  border-radius: 18px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const TitleRegister = styled.h1`
  font-size: 1.6rem;
  font-weight: 600;
  text-align: center;
  margin: 0;
`;

const FormRegister = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const LabelRegister = styled.label`
  font-size: 0.9rem;
  font-weight: 500;
  color: #333;
`;

const InputRegister = styled.input`
  width: 100%;
  padding: 0.6rem 0.8rem;
  border-radius: 12px;
  border: 1px solid #d0d0d0;
  font-size: 0.95rem;
  outline: none;
  transition: all 0.2s ease;

  &:focus {
    border-color: #f3c83cff;
    box-shadow: 0 0 0 2px rgba(243, 200, 60, 0.25);
  }
`;

const ButtonRegister = styled.button`
  cursor: pointer;
  margin-top: 0.5rem;
  background-color: #f3c83cff;
  padding: 0.6rem 0.8rem;
  border: none;
  border-radius: 18px;
  font-weight: 500;
  font-size: 0.95rem;
  transition: all 0.2s ease;
  width: 100%;

  &:hover {
    background-color: #e0b936ff;
  }
`;

const LoginContainer = styled.div`
  margin-top: 1rem;
  display: flex;
  justify-content: center;
  gap: 0.3rem;
  align-items: center;
`;

const LoginText = styled.span`
  font-size: 0.85rem;
  color: #555;
`;

const LoginLink = styled(Link)`
  font-size: 0.85rem;
  color: #0077cc;
  text-decoration: underline;
  cursor: pointer;

  &:hover {
    color: #005999;
  }
`;

export {
  MainRegister,
  ArticleRegister,
  TitleRegister,
  FormRegister,
  LabelRegister,
  InputRegister,
  ButtonRegister,
  LoginContainer,
  LoginText,
  LoginLink,
};
