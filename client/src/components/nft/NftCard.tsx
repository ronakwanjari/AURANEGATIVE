import { motion } from "framer-motion";
import { Link } from "wouter";
import { Hexagon } from "lucide-react";

interface NftCardProps {
  nft: {
    id: number;
    title: string;
    price: string;
    imageUrl: string;
    ownerAddress: string;
  };
  index?: number;
}

export function NftCard({ nft, index = 0 }: NftCardProps) {
  const formatAddress = (addr: string) => `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
    >
      <Link href={`/nft/${nft.id}`} className="block group">
        <div className="bg-card rounded-2xl border border-white/5 overflow-hidden hover-elevate">
          <div className="relative aspect-square overflow-hidden bg-secondary/50">
            {/* Fallback pattern if image fails to load via CSS, but using img tag */}
            <img 
              src={nft.imageUrl} 
              alt={nft.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={(e) => {
                // Fallback to a nice abstract stock image if link is broken
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
            
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white/90">
                {formatAddress(nft.ownerAddress)}
              </span>
            </div>
          </div>
          
          <div className="p-5">
            <h3 className="font-display font-bold text-lg text-foreground truncate group-hover:text-primary transition-colors">
              {nft.title}
            </h3>
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-accent font-semibold">
                <Hexagon className="w-4 h-4 fill-accent/20" />
                <span>{nft.price} ETH</span>
              </div>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Current Bid
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
