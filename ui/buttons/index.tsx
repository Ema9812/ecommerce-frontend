import styled from "styled-components";
import { colors } from "@/styles/theme";

// Botón base: el azul del buscador de la home
export const Button = styled.button`
  display: block;
  width: 100%;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 700;
  text-align: center;
  color: ${colors.white};
  background-color: ${colors.blue};
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

// Buscar (en el header), Continuar, Ingresar y Guardar
export const YellowButton = styled(Button)`
  color: ${colors.black};
  background-color: ${colors.yellow};
`;

// Ingresar del header
export const PinkButton = styled(Button)`
  background-color: ${colors.pink};
`;

// Comprar
export const CyanButton = styled(Button)`
  font-size: 22px;
  color: ${colors.black};
  background-color: ${colors.cyan};
`;