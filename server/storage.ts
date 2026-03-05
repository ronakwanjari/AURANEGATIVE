import { db } from "./db";
import { nfts, type Nft, type InsertNft } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getNfts(): Promise<Nft[]>;
  getNft(id: number): Promise<Nft | undefined>;
  createNft(nft: InsertNft): Promise<Nft>;
  buyNft(id: number, newOwnerAddress: string): Promise<Nft | undefined>;
  listNft(id: number, price: string): Promise<Nft | undefined>;
  delistNft(id: number): Promise<Nft | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getNfts(): Promise<Nft[]> {
    return await db.select().from(nfts).orderBy(desc(nfts.createdAt));
  }

  async getNft(id: number): Promise<Nft | undefined> {
    const [nft] = await db.select().from(nfts).where(eq(nfts.id, id));
    return nft;
  }

  async createNft(insertNft: InsertNft): Promise<Nft> {
    const [nft] = await db.insert(nfts).values(insertNft).returning();
    return nft;
  }

  async buyNft(id: number, newOwnerAddress: string): Promise<Nft | undefined> {
    const [updatedNft] = await db
      .update(nfts)
      .set({ ownerAddress: newOwnerAddress, isListed: false })
      .where(eq(nfts.id, id))
      .returning();
    return updatedNft;
  }

  async listNft(id: number, price: string): Promise<Nft | undefined> {
    const [updatedNft] = await db
      .update(nfts)
      .set({ price, isListed: true })
      .where(eq(nfts.id, id))
      .returning();
    return updatedNft;
  }

  async delistNft(id: number): Promise<Nft | undefined> {
    const [updatedNft] = await db
      .update(nfts)
      .set({ isListed: false })
      .where(eq(nfts.id, id))
      .returning();
    return updatedNft;
  }
}

export const storage = new DatabaseStorage();
