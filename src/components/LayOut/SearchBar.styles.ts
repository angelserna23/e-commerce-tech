import styled from "styled-components";

export const DivSearch = styled.div`
  display: flex;
  flex-direction: column;
  gap: .5rem;
  align-items: center;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: center;
  }
`;

export const Input = styled.input`
  border: 1px solid black;
  border-radius: 18px;
  padding: .5rem 1rem;
  outline: none;
  text-align: center;

  width: 100%;
  max-width: 400px;

  transition: box-shadow .25s ease;

  &:focus {
    box-shadow: 0 0 5px #6bbcff;
  }
`;

export const Button = styled.button`
  background-color: #2ca0ffff;
  border: none;
  padding: .5rem 2rem;
  border-radius: 7px;
  cursor: pointer;
  color: white;
  font-weight: 600;
  font-size: .9rem;
  transition: all .25s ease-in;

  &:hover {
    background-color: #1a639eff;
  }
`;
