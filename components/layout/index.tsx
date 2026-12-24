import type { ReactNode } from "react";
import styled from "styled-components";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

// El footer queda siempre abajo, aunque la página tenga poco contenido
const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const Main = styled.main`
  flex: 1;
`;

export function Layout({ children }: { children: ReactNode }) {
  return (
    <Container>
      <Header />
      <Main>{children}</Main>
      <Footer />
    </Container>
  );
}