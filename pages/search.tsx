import Head from "next/head";
import { useRouter } from "next/router";
import styled from "styled-components";
import { ProductCard } from "@/components/product-card";
import { useSearch } from "@/lib/hooks";
import { colors } from "@/styles/theme";
import { Body } from "@/ui/typography";

const Container = styled.div`
  max-width: 1140px;
  margin: 0 auto;
  padding: 30px 20px 60px;
`;

const List = styled.div`
  display: grid;
  justify-items: center;
  gap: 40px;
  margin-top: 24px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  }
`;

const MoreButton = styled.button`
  display: block;
  margin: 40px auto 0;
  padding: 8px;
  font-size: 18px;
  color: ${colors.blue};
  text-decoration: underline;
  background: none;
  border: none;
  cursor: pointer;
`;

export default function SearchPage() {
  const router = useRouter();
  // Recién cuando el router está listo puedo leer el ?q= de la URL
  const query = router.isReady ? String(router.query.q || "") : null;
  const { products, total, error, isLoading, isValidating, hasMore, loadMore } =
    useSearch(query);

  function getMessage() {
    if (error) return "No pudimos hacer la búsqueda, probá de nuevo";
    if (query === null || isLoading) return "Buscando...";
    if (!total) return `No encontramos resultados para "${query}"`;
    return `${products.length} resultados de ${total}`;
  }

  return (
    <Container>
      <Head>
        <title>{query ? `${query} | Compralo` : "Buscar | Compralo"}</title>
        <meta name="description" content="Buscá productos en Compralo." />
      </Head>
      <Body>{getMessage()}</Body>
      <List>
        {products.map((product) => (
          <ProductCard key={product.objectID} product={product} />
        ))}
      </List>
      {hasMore && (
        <MoreButton onClick={loadMore} disabled={isValidating}>
          {isValidating ? "Cargando..." : "ver más >"}
        </MoreButton>
      )}
    </Container>
  );
}