import styled from "styled-components";
import { Title, Subtitle, LargeText, Body } from "@/ui/typography";
import { Button, YellowButton, PinkButton, CyanButton } from "@/ui/buttons";
import { TextField } from "@/ui/text-field";

const Container = styled.main`
  display: grid;
  gap: 16px;
  max-width: 360px;
  margin: 40px auto;
  padding: 0 20px;
`;

// Página de prueba para ver la capa ui. Después acá va la home
export default function Home() {
  return (
    <Container>
      <Title>Title</Title>
      <Subtitle>Subtitle</Subtitle>
      <LargeText>Large</LargeText>
      <Body>Texto común de la página</Body>
      <Button>Buscar</Button>
      <YellowButton>Continuar</YellowButton>
      <PinkButton>Ingresar</PinkButton>
      <CyanButton>Comprar</CyanButton>
      <TextField label="Email" type="email" name="email" />
    </Container>
  );
}