import useSWR from "swr";
import { fetchAPI, getSavedToken } from "@/lib/api";

export function useMe() {
  // si no hay token le paso null y SWR no hace el request
  const { data, error, isLoading } = useSWR(
    getSavedToken() ? "/me" : null,
    fetchAPI,
    { shouldRetryOnError: false }
  );
  return { user: data, error, isLoading };
}