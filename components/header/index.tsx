import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styled from "styled-components";
import { SearchForm } from "@/components/search-form";
import { useMe } from "@/lib/hooks";
import { colors } from "@/styles/theme";
import { PinkButton } from "@/ui/buttons";
import { CartIcon, CloseIcon, MenuIcon } from "@/ui/icons";

const Container = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
  color: ${colors.white};
  background-color: ${colors.black};

  @media (min-width: 768px) {
    flex-wrap: nowrap;
    min-height: 90px;
    padding: 16px 70px;
  }
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 22px;
  font-weight: 700;
`;

// En mobile el buscador baja a otra línea,
// y solo aparece en las páginas que lo tienen en el diseño
const Search = styled.div<{ $showOnMobile: boolean }>`
  display: ${(props) => (props.$showOnMobile ? "block" : "none")};
  order: 1;
  width: 100%;

  @media (min-width: 768px) {
    display: block;
    order: 0;
    max-width: 400px;
  }
`;

const Session = styled.div`
  display: none;

  @media (min-width: 768px) {
    display: block;
    min-width: 150px;
    text-align: right;
  }
`;

const LogoutLink = styled(Link)`
  display: block;
  margin-top: 4px;
  color: ${colors.pink};
`;

const IconButton = styled.button`
  display: flex;
  padding: 6px;
  color: ${colors.white};
  background: none;
  border: none;
  cursor: pointer;

  @media (min-width: 768px) {
    display: none;
  }
`;

const Menu = styled.nav`
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 36px;
  font-size: 24px;
  font-weight: 700;
  color: ${colors.white};
  background-color: ${colors.black};

  @media (min-width: 768px) {
    display: none;
  }
`;

const CloseButton = styled(IconButton)`
  position: absolute;
  top: 12px;
  right: 20px;
`;

const MenuSession = styled.div`
  margin-top: 40px;
  font-size: 16px;
  font-weight: 400;
  text-align: center;
`;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useRouter();
  const { user } = useMe();

  const isHome = pathname === "/";
  const showSearchOnMobile =
    pathname === "/search" || pathname.startsWith("/item");

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <Container>
      <Logo href="/">
        <CartIcon /> Compralo
      </Logo>

      {/* La home tiene su propio buscador, más grande */}
      {!isHome && (
        <Search $showOnMobile={showSearchOnMobile}>
          <SearchForm variant="header" />
        </Search>
      )}

      <Session>
        {user ? (
          <>
            <Link href="/profile">{user.email}</Link>
            <LogoutLink href="/logout">Cerrar sesión</LogoutLink>
          </>
        ) : (
          <PinkButton as={Link} href="/signin">
            Ingresar
          </PinkButton>
        )}
      </Session>

      <IconButton aria-label="Abrir menú" onClick={() => setIsMenuOpen(true)}>
        <MenuIcon />
      </IconButton>

      {isMenuOpen && (
        <Menu>
          <CloseButton aria-label="Cerrar menú" onClick={closeMenu}>
            <CloseIcon />
          </CloseButton>
          {!user && (
            <Link href="/signin" onClick={closeMenu}>
              Ingresar
            </Link>
          )}
          <Link href="/profile" onClick={closeMenu}>
            Mi perfil
          </Link>
          <Link href="/search" onClick={closeMenu}>
            Buscar
          </Link>
          {user && (
            <MenuSession>
              {user.email}
              <LogoutLink href="/logout" onClick={closeMenu}>
                Cerrar sesión
              </LogoutLink>
            </MenuSession>
          )}
        </Menu>
      )}
    </Container>
  );
}