import Link from "next/link";
import styled from "styled-components";
import { useMe } from "@/lib/hooks";
import { colors } from "@/styles/theme";
import { InstagramIcon, TwitterIcon } from "@/ui/icons";

const Container = styled.footer`
  display: grid;
  gap: 60px;
  padding: 50px 28px 30px;
  color: ${colors.white};
  background-color: ${colors.black};

  @media (min-width: 768px) {
    grid-template-columns: 1fr auto;
    padding: 60px 70px;
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
`;

const Social = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export function Footer() {
  const { user } = useMe();

  return (
    <Container>
      <Column>
        {!user && <Link href="/signin">Ingresar</Link>}
        <Link href="/profile">Mi perfil</Link>
        <Link href="/search">Buscar</Link>
        {user && <Link href="/logout">Cerrar sesión</Link>}
      </Column>
      <Column>
        Redes
        <Social>
          <TwitterIcon /> My E-commerce
        </Social>
        <Social>
          <InstagramIcon /> My E-commerce
        </Social>
      </Column>
      <small>©2026 apx</small>
    </Container>
  );
}