import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import styled from "styled-components";
import { fetchAPI } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/hooks";
import { CyanButton } from "@/ui/buttons";
import { Body, Subtitle } from "@/ui/typography";

const Container = styled.div`
  display: grid;
  gap: 24px;
  max-width: 1140px;
  margin: 0 auto;
  padding: 30px 20px 70px;

  @media (min-width: 768px) {
    grid-template-columns: 2fr 1fr;
    gap: 40px;
    padding: 80px 20px 120px;
  }
`;

const Picture = styled.img`
  display: block;
  width: 100%;
  height: 260px;
  object-fit: cover;

  @media (min-width: 768px) {
    height: 400px;
  }
`;

// Lo que se ve si el producto no tiene foto cargada
const NoPicture = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 260px;
  background-color: #dadada;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Price = styled.strong`
  font-size: 40px;
`;

export default function ItemPage({ product }: { product: Product }) {
  const hasStock = product.stock > 0;

  return (
    <Container>
      <Head>
        <title>{`${product.name} | Compralo`}</title>
        <meta
          name="description"
          content={product.description || product.name}
        />
      </Head>
      {product.image ? (
        <Picture src={product.image} alt={product.name} />
      ) : (
        <NoPicture>Sin foto</NoPicture>
      )}
      <Info>
        <Subtitle as="h1">{product.name}</Subtitle>
        <Price>{formatPrice(product.price)}</Price>
        {hasStock ? (
          <CyanButton as={Link} href={`/checkout/${product.objectID}`}>
            Comprar
          </CyanButton>
        ) : (
          <CyanButton disabled>Sin stock</CyanButton>
        )}
        {product.description && (
          <Body>Descripción: {product.description}</Body>
        )}
      </Info>
    </Container>
  );
}

// No genero ninguna página en el build: cada una se arma
// la primera vez que alguien la visita
export const getStaticPaths: GetStaticPaths = async () => {
  return { paths: [], fallback: "blocking" };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  try {
    const product = await fetchAPI(`/products/${params?.itemId}`);
    // Se vuelve a generar como mucho una vez por minuto,
    // para que el precio y el stock estén al día
    return { props: { product }, revalidate: 60 };
  } catch (e) {
    const { status } = e as { status?: number };
    if (status === 404) return { notFound: true, revalidate: 60 };
    throw e;
  }
};