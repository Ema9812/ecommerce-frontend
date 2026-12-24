import Head from "next/head";
import styled from "styled-components";
import { ProfileForm } from "@/components/profile-form";

const Container = styled.div`
  padding: 40px 20px 80px;

  @media (min-width: 768px) {
    padding: 80px 20px;
  }
`;

export default function ProfilePage() {
  return (
    <Container>
      <Head>
        <title>Mi perfil | Compralo</title>
      </Head>
      <ProfileForm />
    </Container>
  );
}