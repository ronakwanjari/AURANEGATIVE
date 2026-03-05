import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type NftInput, type BuyNftInput } from "@shared/routes";

// Utility to parse with logging
function parseWithLogging<T>(schema: any, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data as T;
}

export function useNfts(filters?: { owner?: string; isListed?: string }) {
  return useQuery({
    queryKey: [api.nfts.list.path, filters],
    queryFn: async () => {
      const url = new URL(api.nfts.list.path, window.location.origin);
      if (filters?.owner) url.searchParams.append("owner", filters.owner);
      if (filters?.isListed) url.searchParams.append("isListed", filters.isListed);

      const res = await fetch(url.toString(), { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch NFTs");
      const data = await res.json();
      
      return parseWithLogging(api.nfts.list.responses[200], data, "nfts.list");
    },
  });
}

export function useNft(id: number) {
  return useQuery({
    queryKey: [api.nfts.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.nfts.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch NFT");
      const data = await res.json();
      return parseWithLogging(api.nfts.get.responses[200], data, "nfts.get");
    },
    enabled: !!id && !isNaN(id),
  });
}

export function useMintNft() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: NftInput) => {
      const validated = api.nfts.create.input.parse(data);
      const res = await fetch(api.nfts.create.path, {
        method: api.nfts.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message || "Validation failed");
        }
        throw new Error("Failed to mint NFT");
      }
      return parseWithLogging(api.nfts.create.responses[201], await res.json(), "nfts.create");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.nfts.list.path] });
    },
  });
}

export function useBuyNft(id: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: BuyNftInput) => {
      const validated = api.nfts.buy.input.parse(data);
      const url = buildUrl(api.nfts.buy.path, { id });
      const res = await fetch(url, {
        method: api.nfts.buy.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 400) throw new Error("Validation failed");
        if (res.status === 404) throw new Error("NFT not found");
        throw new Error("Failed to process transaction");
      }
      return parseWithLogging(api.nfts.buy.responses[200], await res.json(), "nfts.buy");
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [api.nfts.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.nfts.get.path, variables.id] });
    },
  });
}

export function useListNft(id: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: ListNftInput) => {
      const url = buildUrl(api.nfts.listForSale.path, { id });
      const res = await fetch(url, {
        method: api.nfts.listForSale.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to list NFT");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.nfts.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.nfts.get.path, id] });
    },
  });
}

export function useDelistNft(id: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const url = buildUrl(api.nfts.delist.path, { id });
      const res = await fetch(url, {
        method: api.nfts.delist.method,
      });
      if (!res.ok) throw new Error("Failed to delist NFT");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.nfts.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.nfts.get.path, id] });
    },
  });
}
