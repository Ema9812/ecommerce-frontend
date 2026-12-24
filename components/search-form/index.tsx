import type { FormEvent } from "react";
import { useRouter } from "next/router";
import styled from "styled-components";
import { colors } from "@/styles/theme";
import { Button, YellowButton } from "@/ui/buttons";
import { TextField } from "@/ui/text-field";

// En la home va uno abajo del otro
const HomeForm = styled.form`
  display: grid;
  gap: 10px;
  width: 100%;
  max-width: 320px;

  input {
    margin-top: 0;
    text-align: center;
  }
`;

// En el header va sobre fondo negro, y en desktop en una sola fila
const HeaderForm = styled.form`
  display: grid;
  gap: 10px;
  width: 100%;

  input {
    margin-top: 0;
    color: ${colors.white};
    background-color: ${colors.black};
    border-color: ${colors.white};
  }

  @media (min-width: 768px) {
    grid-template-columns: 1fr 130px;
    align-items: center;
  }
`;

type SearchFormProps = {
  variant: "home" | "header";
};

export function SearchForm({ variant }: SearchFormProps) {
  const router = useRouter();
  const query = (router.query.q as string) || "";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const q = String(formData.get("q")).trim();
    router.push({ pathname: "/search", query: { q } });
  }

  // El key hace que el input se actualice cuando cambia la búsqueda de la URL
  const input = (
    <TextField
      key={query}
      name="q"
      defaultValue={query}
      placeholder="Encontrá tu producto ideal"
      aria-label="Buscar productos"
    />
  );

  if (variant === "home") {
    return (
      <HomeForm onSubmit={handleSubmit}>
        {input}
        <Button>Buscar</Button>
      </HomeForm>
    );
  }

  return (
    <HeaderForm onSubmit={handleSubmit}>
      {input}
      <YellowButton>Buscar</YellowButton>
    </HeaderForm>
  );
}