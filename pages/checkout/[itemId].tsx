import { useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import styled from "styled-components";
import { createOrder } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { useProduct, useRequiredMe } from "@/lib/hooks";
import { CyanButton } from "@/ui/buttons";
import { Body, LargeText, Subtitle } from "@/ui/typography";

const Container = styled.div`
  display: grid;
  gap: 20px;
  max-width: 420px;
  margin: 0 auto;
  padding: 40px 20px 80px;

  @media (min-width: 768px) {
    padding: 80px 20px;
  }
`;

const Picture = styled.img`
  display: block;
  width: 100%;
  height: 240px;
  object-fit: cover;
`;

export default function CheckoutPage() {
  const router = useRouter();
  const itemId = router.query.itemId as string | undefined;
  // Para comprar hay que tener la sesión iniciada
  const { user, error: userError } = useRequiredMe();
  const { product, error: productError } = useProduct(itemId);
  const [isPaying, setIsPaying] = useState(false);
  const [message, setMessage] = useState("");

  async function handlePay() {
    if (!itemId) return;

    setMessage("");
    setIsPaying(true);
    try {
      const { url } = await createOrder(itemId);
      // Salgo de mi sitio y voy a pagar a Mercado Pago
      window.location.href = url;
    } catch {
      setMessage("No pudimos iniciar el pago, probá de nuevo");
      setIsPaying(false);
    }
  }

  const hasError = userError || productError;

  return (
    <Container>
      <Head>
        <title>Checkout | Compralo</title>
      </Head>
      <Subtitle as="h1">Tu compra</Subtitle>
      {!user || !product ? (
        <Body>{hasError ? "No pudimos cargar tu compra" : "Cargando..."}</Body>
      ) : (
        <>
          {product.image && <Picture src={product.image} alt={product.name} />}
          <Body>{product.name}</Body>
          <LargeText>Total: {formatPrice(product.price)}</LargeText>
          {message && <Body role="alert">{message}</Body>}
          <CyanButton onClick={handlePay} disabled={isPaying}>
            {isPaying ? "Te llevamos a pagar..." : "Ir a pagar"}
          </CyanButton>
          <Body>El pago se hace en Mercado Pago.</Body>
        </>
      )}
    </Container>
  );
}