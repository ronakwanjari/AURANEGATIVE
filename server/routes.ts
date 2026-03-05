import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.nfts.list.path, async (req, res) => {
    let allNfts = await storage.getNfts();
    
    // Simple filtering based on query params
    if (req.query.owner) {
      allNfts = allNfts.filter(n => n.ownerAddress.toLowerCase() === String(req.query.owner).toLowerCase());
    }
    if (req.query.isListed !== undefined) {
      const isListed = req.query.isListed === 'true';
      allNfts = allNfts.filter(n => n.isListed === isListed);
    }
    
    res.json(allNfts);
  });

  app.get(api.nfts.get.path, async (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(404).json({ message: "Invalid ID" });
    }
    const nft = await storage.getNft(id);
    if (!nft) {
      return res.status(404).json({ message: "NFT not found" });
    }
    res.json(nft);
  });

  app.post(api.nfts.create.path, async (req, res) => {
    try {
      const input = api.nfts.create.input.parse(req.body);
      const nft = await storage.createNft(input);
      res.status(201).json(nft);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.post(api.nfts.buy.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id)) {
        return res.status(404).json({ message: "Invalid ID" });
      }
      
      const input = api.nfts.buy.input.parse(req.body);
      const nft = await storage.getNft(id);
      
      if (!nft) {
        return res.status(404).json({ message: "NFT not found" });
      }
      if (!nft.isListed) {
        return res.status(400).json({ message: "NFT is not listed for sale" });
      }
      
      const updatedNft = await storage.buyNft(id, input.newOwnerAddress);
      res.json(updatedNft);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.post(api.nfts.listForSale.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const input = api.nfts.listForSale.input.parse(req.body);
      const updatedNft = await storage.listNft(id, input.price);
      if (!updatedNft) return res.status(404).json({ message: "NFT not found" });
      res.json(updatedNft);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  app.post(api.nfts.delist.path, async (req, res) => {
    const id = Number(req.params.id);
    const updatedNft = await storage.delistNft(id);
    if (!updatedNft) return res.status(404).json({ message: "NFT not found" });
    res.json(updatedNft);
  });

  return httpServer;
}
