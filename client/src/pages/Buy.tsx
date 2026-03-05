import { useState } from "react";
import { useNfts } from "@/hooks/use-nfts";
import { NftCard } from "@/components/nft/NftCard";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Search, ShoppingCart, Hexagon } from "lucide-react";
import { motion } from "framer-motion";

export default function Buy() {
  const [searchQuery, setSearchQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const { data: nfts, isLoading } = useNfts({ isListed: "true" });

  const filteredNfts = (nfts as any[] | undefined)?.filter((nft: any) => {
    const matchesSearch = nft.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = maxPrice ? parseFloat(nft.price) <= parseFloat(maxPrice) : true;
    return matchesSearch && matchesPrice;
  }) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <div className="flex items-center gap-3 mb-4">
          <ShoppingCart className="w-10 h-10 text-primary" />
          <h1 className="text-4xl md:text-5xl font-display font-bold">Buy NFTs</h1>
        </div>
        <p className="text-muted-foreground text-lg">Discover and purchase unique digital assets from creators worldwide.</p>
      </motion.div>

      {/* Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card p-6 rounded-2xl border border-white/10 mb-8 flex flex-col md:flex-row gap-4"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-background border border-white/10 rounded-xl focus:outline-none focus:border-primary transition-colors"
          />
        </div>
        
        <div className="md:w-64">
          <div className="flex items-center gap-2 mb-2">
            <Hexagon className="w-4 h-4 text-accent" />
            <label className="text-sm font-medium">Max Price (ETH)</label>
          </div>
          <input
            type="number"
            placeholder="Any price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            step="0.01"
            min="0"
            className="w-full px-4 py-3 bg-background border border-white/10 rounded-xl focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </motion.div>

      {isLoading ? (
        <LoadingSpinner />
      ) : filteredNfts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredNfts.map((nft, idx) => (
            <NftCard key={nft.id} nft={nft} index={idx} />
          ))}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-32 bg-card rounded-3xl border border-dashed border-white/10"
        >
          <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-primary/30">
            <ShoppingCart className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-2xl font-bold mb-3">No NFTs Found</h3>
          <p className="text-muted-foreground mb-6">Try adjusting your search or price filter</p>
          <button
            onClick={() => {
              setSearchQuery("");
              setMaxPrice("");
            }}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
          >
            Clear Filters
          </button>
        </motion.div>
      )}
    </div>
  );
}
