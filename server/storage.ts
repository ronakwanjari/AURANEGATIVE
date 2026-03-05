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

// In-memory storage for development (no database required)
export class InMemoryStorage implements IStorage {
  private nfts: Map<number, Nft>;
  private nextId: number;

  constructor() {
    this.nfts = new Map();
    this.nextId = 1;
    
    // Add some sample data
    this.createSampleData();
  }

  private createSampleData() {
    const samples: InsertNft[] = [
      {
        title: "Cosmic Dreams",
        description: "A journey through the cosmos",
        imageUrl: "https://picsum.photos/seed/cosmic/400/600",
        creatorAddress: "0x1234567890abcdef1234567890abcdef12345678",
        ownerAddress: "0x1234567890abcdef1234567890abcdef12345678",
        price: "0.5",
        isListed: true,
      },
      {
        title: "Digital Horizon",
        description: "Where reality meets imagination",
        imageUrl: "https://picsum.photos/seed/digital/400/600",
        creatorAddress: "0xabcdef1234567890abcdef1234567890abcdef12",
        ownerAddress: "0xabcdef1234567890abcdef1234567890abcdef12",
        price: "1.2",
        isListed: true,
      },
      {
        title: "Neon Nights",
        description: "City lights and digital nights",
        imageUrl: "https://picsum.photos/seed/neon/400/600",
        creatorAddress: "0x9876543210fedcba9876543210fedcba98765432",
        ownerAddress: "0x9876543210fedcba9876543210fedcba98765432",
        price: "0.8",
        isListed: false,
      },
      {
        title: "Abstract Emotions",
        description: "Expressing feelings through abstract art",
        imageUrl: "https://picsum.photos/seed/emotions/400/600",
        creatorAddress: "0x5555666677778888999900001111222233334444",
        ownerAddress: "0x5555666677778888999900001111222233334444",
        price: "2.5",
        isListed: true,
      },
      {
        title: "Cyber Punk City",
        description: "A futuristic cityscape with neon aesthetics",
        imageUrl: "https://picsum.photos/seed/cyber/400/600",
        creatorAddress: "0xaaabbbcccdddeeefff000111222333444555666",
        ownerAddress: "0xaaabbbcccdddeeefff000111222333444555666",
        price: "3.0",
        isListed: true,
      },
      {
        title: "Ocean Depths",
        description: "Mysterious creatures from the deep sea",
        imageUrl: "https://picsum.photos/seed/ocean/400/600",
        creatorAddress: "0x7777888899990000111122223333444455556666",
        ownerAddress: "0x7777888899990000111122223333444455556666",
        price: "1.8",
        isListed: true,
      },
      {
        title: "Mountain Majesty",
        description: "Snow-capped peaks touching the sky",
        imageUrl: "https://picsum.photos/seed/mountain/400/600",
        creatorAddress: "0x1111222233334444555566667777888899990000",
        ownerAddress: "0x1111222233334444555566667777888899990000",
        price: "0.9",
        isListed: false,
      },
      {
        title: "Forest Whispers",
        description: "Ancient trees holding secrets of the past",
        imageUrl: "https://picsum.photos/seed/forest/400/600",
        creatorAddress: "0x2222333344445555666677778888999900001111",
        ownerAddress: "0x2222333344445555666677778888999900001111",
        price: "1.5",
        isListed: true,
      },
      {
        title: "Desert Mirage",
        description: "Illusions in the endless sands",
        imageUrl: "https://picsum.photos/seed/desert/400/600",
        creatorAddress: "0x3333444455556666777788889999000011112222",
        ownerAddress: "0x3333444455556666777788889999000011112222",
        price: "2.2",
        isListed: true,
      },
      {
        title: "Space Odyssey",
        description: "Journey to the edge of the universe",
        imageUrl: "https://picsum.photos/seed/space/400/600",
        creatorAddress: "0x4444555566667777888899990000111122223333",
        ownerAddress: "0x4444555566667777888899990000111122223333",
        price: "4.5",
        isListed: true,
      },
      {
        title: "Urban Decay",
        description: "Beauty found in abandoned places",
        imageUrl: "https://picsum.photos/seed/urban/400/600",
        creatorAddress: "0x6666777788889999000011112222333344445555",
        ownerAddress: "0x6666777788889999000011112222333344445555",
        price: "1.1",
        isListed: false,
      },
      {
        title: "Crystal Caverns",
        description: "Glowing crystals in underground chambers",
        imageUrl: "https://picsum.photos/seed/crystal/400/600",
        creatorAddress: "0x8888999900001111222233334444555566667777",
        ownerAddress: "0x8888999900001111222233334444555566667777",
        price: "3.3",
        isListed: true,
      },
    ];

    samples.forEach((sample) => {
      const id = this.nextId++;
      const nft: Nft = {
        id,
        title: sample.title,
        description: sample.description || null,
        price: sample.price,
        imageUrl: sample.imageUrl,
        ownerAddress: sample.ownerAddress,
        creatorAddress: sample.creatorAddress,
        isListed: sample.isListed !== undefined ? sample.isListed : false,
        createdAt: new Date(),
      };
      this.nfts.set(id, nft);
    });
  }

  async getNfts(): Promise<Nft[]> {
    return Array.from(this.nfts.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getNft(id: number): Promise<Nft | undefined> {
    return this.nfts.get(id);
  }

  async createNft(insertNft: InsertNft): Promise<Nft> {
    const id = this.nextId++;
    const nft: Nft = {
      id,
      title: insertNft.title,
      description: insertNft.description || null,
      price: insertNft.price,
      imageUrl: insertNft.imageUrl,
      ownerAddress: insertNft.ownerAddress,
      creatorAddress: insertNft.creatorAddress,
      isListed: insertNft.isListed !== undefined ? insertNft.isListed : false,
      createdAt: new Date(),
    };
    this.nfts.set(id, nft);
    return nft;
  }

  async buyNft(id: number, newOwnerAddress: string): Promise<Nft | undefined> {
    const nft = this.nfts.get(id);
    if (!nft) return undefined;
    
    const updated: Nft = {
      ...nft,
      ownerAddress: newOwnerAddress,
      isListed: false,
    };
    this.nfts.set(id, updated);
    return updated;
  }

  async listNft(id: number, price: string): Promise<Nft | undefined> {
    const nft = this.nfts.get(id);
    if (!nft) return undefined;
    
    const updated: Nft = {
      ...nft,
      price,
      isListed: true,
    };
    this.nfts.set(id, updated);
    return updated;
  }

  async delistNft(id: number): Promise<Nft | undefined> {
    const nft = this.nfts.get(id);
    if (!nft) return undefined;
    
    const updated: Nft = {
      ...nft,
      isListed: false,
    };
    this.nfts.set(id, updated);
    return updated;
  }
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

// Use in-memory storage by default for development
// Switch to DatabaseStorage when you have PostgreSQL configured
export const storage = process.env.DATABASE_URL 
  ? new DatabaseStorage() 
  : new InMemoryStorage();
