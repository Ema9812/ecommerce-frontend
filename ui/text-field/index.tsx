import type { InputHTMLAttributes } from "react";
import styled from "styled-components";
import { colors } from "@/styles/theme";

const Label = styled.label`
  display: block;
  width: 100%;
  font-size: 14px;
`;

const Input = styled.input`
  display: block;
  width: 100%;
  margin-top: 4px;
  padding: 10px 12px;
  font-size: 16px;
  color: ${colors.black};
  background-color: ${colors.white};
  border: 2px solid ${colors.black};
  border-radius: 4px;
`;

// Recibe todo lo que recibe un input común, más un label opcional
type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export function TextField({ label, ...inputProps }: TextFieldProps) {
  return (
    <Label>
      {label}
      <Input {...inputProps} />
    </Label>
  );
}