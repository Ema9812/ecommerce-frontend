import { useState, type FormEvent } from "react";
import { useRouter } from "next/router";
import { useSWRConfig } from "swr";
import styled from "styled-components";
import { getToken, sendCode } from "@/lib/api";
import { YellowButton } from "@/ui/buttons";
import { TextField } from "@/ui/text-field";
import { Body, Subtitle } from "@/ui/typography";

const Form = styled.form`
  display: grid;
  gap: 16px;
  width: 100%;
  max-width: 340px;
  margin: 0 auto;

  @media (min-width: 768px) {
    text-align: center;

    label {
      text-align: left;
    }
  }
`;

export function SigninForm() {
  const router = useRouter();
  const { mutate } = useSWRConfig();
  // Mientras no hay email muestro el primer paso, después el del código
  const [email, setEmail] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  async function handleEmailSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newEmail = String(formData.get("email")).trim();

    setError("");
    setIsSending(true);
    try {
      await sendCode(newEmail);
      setEmail(newEmail);
    } catch {
      setError("No pudimos enviar el código, probá de nuevo");
    }
    setIsSending(false);
  }

  async function handleCodeSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const code = String(formData.get("code")).trim();

    setError("");
    setIsSending(true);
    try {
      await getToken(email, code);
      // Ahora que hay token, SWR vuelve a pedir el /me
      await mutate("/me");

      // Solo acepto volver a páginas de este mismo sitio
      const redirect = String(router.query.redirect || "/");
      const isSafe = redirect.startsWith("/") && !redirect.startsWith("//");
      router.push(isSafe ? redirect : "/");
    } catch {
      setError("El código es incorrecto o está vencido");
      setIsSending(false);
    }
  }

  if (!email) {
    return (
      <Form key="email" onSubmit={handleEmailSubmit}>
        <Subtitle as="h1">Ingresar</Subtitle>
        <TextField label="Email" type="email" name="email" required />
        {error && <Body role="alert">{error}</Body>}
        <YellowButton disabled={isSending}>
          {isSending ? "Enviando..." : "Continuar"}
        </YellowButton>
      </Form>
    );
  }

  return (
    <Form key="code" onSubmit={handleCodeSubmit}>
      <Subtitle as="h1">Código</Subtitle>
      <TextField
        name="code"
        placeholder="12345"
        aria-label="Código"
        inputMode="numeric"
        autoComplete="one-time-code"
        required
      />
      <Body>Te enviamos un código a {email}. Fijate también en Spam.</Body>
      {error && <Body role="alert">{error}</Body>}
      <YellowButton disabled={isSending}>
        {isSending ? "Ingresando..." : "Ingresar"}
      </YellowButton>
    </Form>
  );
}