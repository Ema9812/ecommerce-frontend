import { useEffect } from "react";
import { useRouter } from "next/router";
import useSWR from "swr";
import useSWRInfinite from "swr/infinite";
import { fetchAPI, getSavedToken } from "@/lib/api";

export type Product = {
  objectID: string;
  name: string;
  description?: string;
  price: number;
  category?: string;
  stock: number;
  image?: string | null;
};

type SearchResponse = {
  results: Product[];
  pagination: { offset: number; limit: number; total: number };
};

const PAGE_SIZE = 6;

export function useMe() {
  // si no hay token le paso null y SWR no hace el request
  const { data, error, isLoading } = useSWR(
    getSavedToken() ? "/me" : null,
    fetchAPI,
    { shouldRetryOnError: false }
  );
  return { user: data, error, isLoading };
}

// Para las páginas privadas: si no hay sesión manda al login,
// y le pasa a dónde tiene que volver después
export function useRequiredMe() {
  const router = useRouter();
  const { user, error } = useMe();

  useEffect(() => {
    if (!router.isReady) return;
    if (!getSavedToken() || error?.status === 401) {
      router.replace({
        pathname: "/signin",
        query: { redirect: router.asPath },
      });
    }
  }, [error, router]);

  return { user, error };
}

export function useProduct(productId?: string) {
  const { data, error } = useSWR<Product>(
    productId ? `/products/${productId}` : null,
    fetchAPI
  );
  return { product: data, error };
}

export function useFeaturedProducts() {
  const { data, error, isLoading } = useSWR<SearchResponse>(
    "/search?q=&limit=2",
    fetchAPI
  );
  return { products: data?.results || [], error, isLoading };
}

// Cada "ver más" suma una página de resultados.
// Si query es null (todavía no leí la URL) no hace el request
export function useSearch(query: string | null) {
  const { data, error, isLoading, isValidating, size, setSize } =
    useSWRInfinite<SearchResponse>(
      (pageIndex: number) => {
        if (query === null) return null;
        const offset = pageIndex * PAGE_SIZE;
        const q = encodeURIComponent(query);
        return `/search?q=${q}&offset=${offset}&limit=${PAGE_SIZE}`;
      },
      fetchAPI,
      { revalidateFirstPage: false }
    );

  // Junto los productos de todas las páginas en un solo array
  const products = data ? data.flatMap((page) => page.results) : [];
  const total = data?.[0]?.pagination.total ?? 0;

  return {
    products,
    total,
    error,
    isLoading,
    isValidating,
    hasMore: products.length < total,
    loadMore: () => setSize(size + 1),
  };
}