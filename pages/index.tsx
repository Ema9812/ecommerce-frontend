import Head from "next/head";
import styled from "styled-components";
import { FeaturedProducts } from "@/components/featured-products";
import { SearchForm } from "@/components/search-form";
import { Title } from "@/ui/typography";

const Hero = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 90px 20px 130px;
  text-align: center;
`;

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Compralo | El mejor e-commerce</title>
        <meta
          name="description"
          content="Encontrá ropa, tecnología, accesorios y cosas para tu casa en Compralo."
        />
      </Head>
      <Hero>
        <Title>
          El mejor
          <br />
          e-commerce
        </Title>
        <SearchForm variant="home" />
      </Hero>
      <FeaturedProducts />
    </>
  );
}