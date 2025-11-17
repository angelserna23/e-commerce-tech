import React, { useState } from "react";
import {
  MainLogin,
  ArticleLogin,
  TitleLogin,
  FormLogin,
  LabelLogin,
  InputLogin,
  RememberContainer,
  CheckboxRemember,
  RememberText,
  ButtonLogin,
  ForgotPassword,
  RegisterContainer,
  RegisterText,
  RegisterLink,
} from "./Login.styles";

import { useAppDispatch } from "../../app/Hooks";
import { login } from "../../store/slices/authSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Por favor ingresa tu correo y contraseña.");
      return;
    }

    // nombre "dummy": puedes mejorarlo luego
    const nameFromEmail: string = email.split("@")[0] ?? "";

    dispatch(
      login({
        name: nameFromEmail,
        email,
      })
    );
    
    navigate("/");
  };

  return (
    <MainLogin>
      <ArticleLogin>
        <TitleLogin>Iniciar sesión</TitleLogin>

        <FormLogin onSubmit={handleSubmit}>
          <LabelLogin htmlFor="email">Correo</LabelLogin>
          <InputLogin
            id="email"
            type="email"
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <LabelLogin htmlFor="password">Contraseña</LabelLogin>
          <InputLogin
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <RememberContainer>
            <CheckboxRemember id="remember" type="checkbox" />
            <RememberText htmlFor="remember">
              Mantenerme conectado
            </RememberText>
          </RememberContainer>

          <ButtonLogin type="submit">Iniciar sesión</ButtonLogin>

          <ForgotPassword type="button">
            ¿Olvidaste tu contraseña?
          </ForgotPassword>

          <RegisterContainer>
            <RegisterText>¿Aún no tienes cuenta?</RegisterText>
            <RegisterLink to="/register">Crear cuenta</RegisterLink>
          </RegisterContainer>
        </FormLogin>
      </ArticleLogin>
    </MainLogin>
  );
};

export default Login;
