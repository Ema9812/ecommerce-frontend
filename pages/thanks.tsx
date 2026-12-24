import type { GetServerSideProps } from "next";
import Head from "next/head";
import Link from "next/link";
import styled from "styled-components";
import { YellowButton } from "@/ui/buttons";
import { Body, Subtitle } from "@/ui/typography";

const Container = styled.div`
  display: grid;
  gap: 20px;
  max-width: 420px;
  margin: 0 auto;
  padding: 60px 20px 100px;
  text-align: center;

  @media (min-width: 768px) {
    padding: 110px 20px;
  }
`;

function getContent(status: string) {
  if (status === "approved") {
    return {
      title: "¡Gracias por tu compra!",
      text: "Tu pago fue aprobado. Te mandamos un mail con la confirmación.",
    };
  }
  if (status === "pending" || status === "in_process") {
    return {
      title: "Tu pago está pendiente",
      text: "Cuando se apruebe te avisamos por mail.",
    };
  }
  return {
    title: "El pago no se completó",
    text: "No se registró ningún pago aprobado. Podés intentarlo de nuevo.",
  };
}

export default function ThanksPage({ status }: { status: string }) {
  const { title, text } = getContent(status);

  return (
    <Container>
      <Head>
        <title>Tu compra | Compralo</title>
      </Head>
      <Subtitle as="h1">{title}</Subtitle>
      <Body>{text}</Body>
      <YellowButton as={Link} href="/search">
        Seguir mirando productos
      </YellowButton>
    </Container>
  );
}

// Mercado Pago agrega ?status= a la URL cuando vuelve a mi sitio.
// La leo en el servidor, así la página ya llega con el mensaje correcto
export const getServerSideProps: GetServerSideProps = async ({ query }) => {
  return { props: { status: String(query.status || "") } };
};