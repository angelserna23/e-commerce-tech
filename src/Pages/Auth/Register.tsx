import React, { useState } from "react";
import {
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
} from "./Register.styles";

import { useAppDispatch } from "../../app/Hooks";
import { register } from "../../store/slices/authSlice";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      alert("Por favor completa todos los campos.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden.");
      return;
    }

    dispatch(
      register({
        name,
        email,
      })
    );
    
    navigate("/login");
  };

  return (
    <MainRegister>
      <ArticleRegister>
        <TitleRegister>Crear cuenta</TitleRegister>

        <FormRegister onSubmit={handleSubmit}>
          <LabelRegister htmlFor="name">Nombre completo</LabelRegister>
          <InputRegister
            id="name"
            type="text"
            placeholder="Tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <LabelRegister htmlFor="email">Correo</LabelRegister>
          <InputRegister
            id="email"
            type="email"
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <LabelRegister htmlFor="password">Contraseña</LabelRegister>
          <InputRegister
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <LabelRegister htmlFor="confirmPassword">
            Confirmar contraseña
          </LabelRegister>
          <InputRegister
            id="confirmPassword"
            type="password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <ButtonRegister type="submit">Crear cuenta</ButtonRegister>

          <LoginContainer>
            <LoginText>¿Ya tienes cuenta?</LoginText>
            <LoginLink to="/login">Iniciar sesión</LoginLink>
          </LoginContainer>
        </FormRegister>
      </ArticleRegister>
    </MainRegister>
  );
};

export default Register;

