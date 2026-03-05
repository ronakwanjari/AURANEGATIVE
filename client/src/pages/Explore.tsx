import { useState } from "react";
import { useNfts } from "@/hooks/use-nfts";
import { NftCard } from "@/components/nft/NftCard";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Search, Filter, Grid, List } from "lucide-react";
import { motion } from "framer-motion";

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  
  // Fetch all NFTs when showAll is true, otherwise only listed ones
  const { data: nfts, isLoading } = useNfts(showAll ? {} : { isListed: "true" });

  const filteredNfts = (nfts as any[] | undefined)?.filter((nft: any) => 
    nft.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    nft.ownerAddress.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-xl"
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Explore NFTs</h1>
          <p className="text-muted-foreground text-lg">Browse the most extensive collection of exclusive digital assets.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name or address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-card border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          
          {/* Toggle filter button */}
          <button 
            onClick={() => setShowAll(!showAll)}
            className={`p-3 border rounded-xl hover:bg-white/5 transition-colors ${showAll ? 'bg-primary border-primary text-primary-foreground' : 'bg-card border-white/10 text-muted-foreground'}`}
            title={showAll ? "Show only for sale" : "Show all NFTs"}
          >
            {showAll ? <List className="w-5 h-5" /> : <Grid className="w-5 h-5" />}
          </button>
          
          <button className="p-3 bg-card border border-white/10 rounded-xl hover:bg-white/5 transition-colors">
            <Filter className="w-5 h-5 text-muted-foreground" />
          </button>
        </motion.div>
      </div>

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
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-bold mb-2">No results found</h3>
          <p className="text-muted-foreground">Try adjusting your search criteria</p>
        </motion.div>
      )}
    </div>
  );
}
