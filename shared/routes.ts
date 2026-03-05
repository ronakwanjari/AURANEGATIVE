import { z } from "zod";
import { insertNftSchema, nfts } from "./schema";

export const errorSchemas = {
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  nfts: {
    list: {
      method: "GET" as const,
      path: "/api/nfts" as const,
      input: z.object({
        owner: z.string().optional(),
        isListed: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof nfts.$inferSelect>()),
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/nfts/:id" as const,
      responses: {
        200: z.custom<typeof nfts.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: "POST" as const,
      path: "/api/nfts" as const,
      input: insertNftSchema,
      responses: {
        201: z.custom<typeof nfts.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    buy: {
      method: "POST" as const,
      path: "/api/nfts/:id/buy" as const,
      input: z.object({ newOwnerAddress: z.string() }),
      responses: {
        200: z.custom<typeof nfts.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      },
    },
    listForSale: {
      method: "POST" as const,
      path: "/api/nfts/:id/list" as const,
      input: z.object({ price: z.string() }),
      responses: {
        200: z.custom<typeof nfts.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      },
    },
    delist: {
      method: "POST" as const,
      path: "/api/nfts/:id/delist" as const,
      responses: {
        200: z.custom<typeof nfts.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type NftInput = z.infer<typeof api.nfts.create.input>;
export type NftResponse = z.infer<typeof api.nfts.create.responses[201]>;
export type NftListResponse = z.infer<typeof api.nfts.list.responses[200]>;
export type BuyNftInput = z.infer<typeof api.nfts.buy.input>;
