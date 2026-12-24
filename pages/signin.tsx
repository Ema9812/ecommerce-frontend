import Head from "next/head";
import styled from "styled-components";
import { SigninForm } from "@/components/signin-form";

const Container = styled.div`
  padding: 40px 20px 80px;

  @media (min-width: 768px) {
    padding: 110px 20px;
  }
`;

export default function SigninPage() {
  return (
    <Container>
      <Head>
        <title>Ingresar | Compralo</title>
      </Head>
      <SigninForm />
    </Container>
  );
}