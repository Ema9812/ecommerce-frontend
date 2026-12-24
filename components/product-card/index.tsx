import Link from "next/link";
import styled from "styled-components";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/hooks";
import { colors } from "@/styles/theme";

const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 300px;
  overflow: hidden;
  color: ${colors.black};
  background-color: ${colors.pink};
  border: 3px solid ${colors.black};
  border-radius: 4px;
`;

const Picture = styled.img`
  display: block;
  width: 100%;
  height: 210px;
  object-fit: cover;
`;

// Lo que se ve si el producto no tiene foto cargada
const NoPicture = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 210px;
  background-color: #dadada;
`;

const Info = styled.div`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 72px;
  padding: 12px 16px;
`;

const Price = styled.strong`
  font-size: 24px;
`;

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card href={`/item/${product.objectID}`}>
      {product.image ? (
        <Picture src={product.image} alt={product.name} loading="lazy" />
      ) : (
        <NoPicture>Sin foto</NoPicture>
      )}
      <Info>
        <span>{product.name}</span>
        <Price>{formatPrice(product.price)}</Price>
      </Info>
    </Card>
  );
}