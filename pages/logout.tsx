import { useEffect } from "react";
import { useRouter } from "next/router";
import { useSWRConfig } from "swr";
import { removeToken } from "@/lib/api";

// Ruta auxiliar: borra la sesión y manda a la home
export default function LogoutPage() {
  const router = useRouter();
  const { mutate } = useSWRConfig();

  useEffect(() => {
    removeToken();
    // saco al user de la caché de SWR, sin volver a pedirlo
    mutate("/me", undefined, { revalidate: false });
    router.replace("/");
  }, []);

  return null;
}