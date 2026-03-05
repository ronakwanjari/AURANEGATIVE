import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { useNfts } from "@/hooks/use-nfts";
import { NftCard } from "@/components/nft/NftCard";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function Home() {
  const { data: nfts, isLoading } = useNfts({ isListed: "true" });
  
  // Take top 4 for featured
  const featuredNfts = nfts?.slice(0, 4) || [];

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Decorative background blur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary mb-8"
          >
            <Sparkles className="w-4 h-4" />
            <span>The New Era of Digital Art</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-display font-extrabold tracking-tight mb-6"
          >
            Discover, Collect, & Sell <br className="hidden md:block" />
            <span className="text-gradient">Extraordinary NFTs</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Enter the premier marketplace for digital assets. Trade with confidence on the most secure and vibrant platform.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              href="/explore" 
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Compass className="w-5 h-5" />
              Explore Marketplace
            </Link>
            <Link 
              href="/mint" 
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold bg-white/5 border border-white/10 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
            >
              Create NFT
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 bg-secondary/30 border-t border-white/5 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold">Featured Collections</h2>
              <p className="text-muted-foreground mt-2">Handpicked digital art from trending creators.</p>
            </div>
            <Link href="/explore" className="hidden md:flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {isLoading ? (
            <LoadingSpinner />
          ) : featuredNfts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredNfts.map((nft, idx) => (
                <NftCard key={nft.id} nft={nft} index={idx} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-card/50 rounded-2xl border border-dashed border-white/10">
              <p className="text-muted-foreground">No NFTs found. Be the first to mint one!</p>
            </div>
          )}
          
          <div className="mt-8 md:hidden text-center">
            <Link href="/explore" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
              View all NFTs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
