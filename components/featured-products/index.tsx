import styled from "styled-components";
import { ProductCard } from "@/components/product-card";
import { useFeaturedProducts } from "@/lib/hooks";
import { colors } from "@/styles/theme";
import { Body, Subtitle } from "@/ui/typography";

// Rosa en mobile y celeste en desktop, como en el diseño
const Section = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  min-height: 420px;
  padding: 50px 20px 70px;
  text-align: center;
  color: ${colors.white};
  background-color: ${colors.pink};

  @media (min-width: 768px) {
    color: ${colors.black};
    background-color: ${colors.cyan};
  }
`;

const List = styled.div`
  display: grid;
  justify-items: center;
  gap: 24px;
  width: 100%;
  text-align: left;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 300px);
    justify-content: center;
    gap: 70px;
  }
`;

export function FeaturedProducts() {
  const { products, error, isLoading } = useFeaturedProducts();

  return (
    <Section>
      <Subtitle>Productos destacados</Subtitle>
      {isLoading && <Body>Cargando...</Body>}
      {error && <Body>No pudimos cargar los productos</Body>}
      <List>
        {products.map((product) => (
          <ProductCard key={product.objectID} product={product} />
        ))}
      </List>
    </Section>
  );
}