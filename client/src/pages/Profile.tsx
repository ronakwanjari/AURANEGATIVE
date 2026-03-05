import { useWallet } from "@/hooks/use-wallet";
import { useNfts } from "@/hooks/use-nfts";
import { NftCard } from "@/components/nft/NftCard";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Wallet, UserCircle, Settings } from "lucide-react";
import { motion } from "framer-motion";

export default function Profile() {
  const { address, connect } = useWallet();
  const { data: myNfts, isLoading } = useNfts(address ? { owner: address } : undefined);

  if (!address) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card p-12 rounded-3xl border border-white/5 max-w-lg w-full"
        >
          <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
            <UserCircle className="w-12 h-12 text-muted-foreground" />
          </div>
          <h2 className="text-3xl font-display font-bold mb-4">Your Profile</h2>
          <p className="text-muted-foreground mb-8 text-lg">Connect your wallet to view your NFT collection and activity.</p>
          <button
            onClick={connect}
            className="w-full py-4 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
          >
            <Wallet className="w-5 h-5" /> Connect Wallet
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Profile Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mb-16"
      >
        <div className="h-48 md:h-64 rounded-3xl bg-gradient-to-r from-primary/40 via-accent/30 to-blue-500/20 w-full overflow-hidden border border-white/10" />
        
        <div className="absolute -bottom-12 left-8 md:left-12 flex items-end gap-6">
          <div className="w-32 h-32 rounded-2xl bg-card border-4 border-background overflow-hidden flex items-center justify-center shadow-2xl">
            <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-5xl">
              👾
            </div>
          </div>
          <div className="pb-2">
            <h1 className="text-3xl font-display font-bold">Unnamed User</h1>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-3 py-1 bg-secondary rounded-lg text-sm font-mono text-muted-foreground border border-white/5">
                {address}
              </span>
            </div>
          </div>
        </div>
        
        <button className="absolute bottom-4 right-8 p-3 bg-card border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
          <Settings className="w-5 h-5 text-foreground" />
        </button>
      </motion.div>

      {/* Tabs / Content */}
      <div className="mt-20">
        <div className="flex gap-8 border-b border-white/10 mb-8">
          <button className="pb-4 border-b-2 border-primary font-semibold text-foreground">
            Collected ({myNfts?.length || 0})
          </button>
          <button className="pb-4 border-b-2 border-transparent text-muted-foreground hover:text-foreground transition-colors">
            Created
          </button>
          <button className="pb-4 border-b-2 border-transparent text-muted-foreground hover:text-foreground transition-colors">
            Activity
          </button>
        </div>

        {isLoading ? (
          <LoadingSpinner />
        ) : myNfts && myNfts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {myNfts.map((nft, idx) => (
              <NftCard key={nft.id} nft={nft} index={idx} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-3xl border border-dashed border-white/10">
            <p className="text-lg text-muted-foreground mb-4">Nothing here yet.</p>
            <p className="text-sm text-muted-foreground/70">Start minting or collecting to build your portfolio!</p>
          </div>
        )}
      </div>
    </div>
  );
}
