import { useState, type FormEvent } from "react";
import { useSWRConfig } from "swr";
import styled from "styled-components";
import { updateMe } from "@/lib/api";
import { useRequiredMe } from "@/lib/hooks";
import { YellowButton } from "@/ui/buttons";
import { TextField } from "@/ui/text-field";
import { Body, Subtitle } from "@/ui/typography";

const Form = styled.form`
  display: grid;
  gap: 16px;
  width: 100%;
  max-width: 420px;
  margin: 0 auto;
`;

export function ProfileForm() {
  const { user, error } = useRequiredMe();
  const { mutate } = useSWRConfig();
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    setMessage("");
    setIsSaving(true);
    try {
      const newUser = await updateMe({
        name: String(formData.get("name")).trim(),
        address: String(formData.get("address")).trim(),
        phone: String(formData.get("phone")).trim(),
      });
      // Actualizo la caché con lo que respondió la API
      await mutate("/me", newUser, { revalidate: false });
      setMessage("¡Datos guardados!");
    } catch {
      setMessage("No pudimos guardar los datos, probá de nuevo");
    }
    setIsSaving(false);
  }

  if (!user) {
    return (
      <Body>{error ? "No pudimos cargar tu perfil" : "Cargando..."}</Body>
    );
  }

  // Si quedó guardada una dirección con el formato viejo (objeto), la ignoro
  const address = typeof user.address === "string" ? user.address : "";

  return (
    <Form onSubmit={handleSubmit}>
      <Subtitle as="h1">Perfil</Subtitle>
      <TextField
        label="Nombre completo"
        name="name"
        defaultValue={user.name}
        autoComplete="name"
        required
      />
      <TextField
        label="Dirección"
        name="address"
        defaultValue={address}
        autoComplete="street-address"
      />
      <TextField
        label="Teléfono"
        name="phone"
        type="tel"
        defaultValue={user.phone}
        autoComplete="tel"
      />
      {message && <Body role="status">{message}</Body>}
      <YellowButton disabled={isSaving}>
        {isSaving ? "Guardando..." : "Guardar"}
      </YellowButton>
    </Form>
  );
}