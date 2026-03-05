import { useParams, Link } from "wouter";
import { useNft, useBuyNft, useListNft, useDelistNft } from "@/hooks/use-nfts";
import { useWallet } from "@/hooks/use-wallet";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { ArrowLeft, Clock, Activity, Tag, Hexagon, ShieldCheck, ShoppingCart, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function NftDetail() {
  const { id } = useParams();
  const nftId = parseInt(id || "0", 10);
  const { data: nft, isLoading, error } = useNft(nftId);
  const buyMutation = useBuyNft(nftId);
  const listMutation = useListNft(nftId);
  const delistMutation = useDelistNft(nftId);
  const { address, connect } = useWallet();
  const { toast } = useToast();
  const [isListing, setIsListing] = useState(false);
  const [listPrice, setListPrice] = useState("");

  if (isLoading) return <LoadingSpinner />;
  
  if (error || !nft) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h2 className="text-3xl font-bold mb-4">NFT Not Found</h2>
        <p className="text-muted-foreground mb-8">The asset you are looking for doesn't exist or has been removed.</p>
        <Link href="/explore" className="text-primary hover:underline">Back to Explore</Link>
      </div>
    );
  }

  const isOwner = address?.toLowerCase() === nft.ownerAddress.toLowerCase();

  const handleBuy = async () => {
    if (!address) {
      connect();
      return;
    }
    
    try {
      await buyMutation.mutateAsync({ newOwnerAddress: address });
      toast({
        title: "Purchase Successful!",
        description: `You are now the proud owner of ${nft.title}`,
      });
    } catch (err: any) {
      toast({
        title: "Transaction Failed",
        description: err.message,
        variant: "destructive"
      });
    }
  };

  const handleList = async () => {
    if (!listPrice) return;
    try {
      await listMutation.mutateAsync({ price: listPrice });
      setIsListing(false);
      toast({ title: "Listed!", description: "NFT is now for sale." });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  const handleDelist = async () => {
    try {
      await delistMutation.mutateAsync();
      toast({ title: "Delisted", description: "NFT removed from sale." });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Link href="/explore" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to explore
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">
        {/* Left Column: Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl overflow-hidden border border-white/10 bg-card shadow-2xl relative group"
        >
          <img 
            src={nft.imageUrl} 
            alt={nft.title}
            className="w-full h-auto object-contain min-h-[400px] max-h-[700px]"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?q=80&w=1000&auto=format&fit=crop";
            }}
          />
          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-green-400" />
            <span className="text-xs font-medium">Authentic</span>
          </div>
        </motion.div>

        {/* Right Column: Info & Actions */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col"
        >
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">{nft.title}</h1>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex flex-col">
                <span className="text-muted-foreground mb-1">Creator</span>
                <span className="font-mono text-primary font-medium bg-primary/10 px-3 py-1 rounded-lg">
                  {nft.creatorAddress.substring(0, 6)}...{nft.creatorAddress.substring(nft.creatorAddress.length - 4)}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground mb-1">Current Owner</span>
                <span className="font-mono text-foreground font-medium bg-secondary px-3 py-1 rounded-lg">
                  {isOwner ? "You" : `${nft.ownerAddress.substring(0, 6)}...${nft.ownerAddress.substring(nft.ownerAddress.length - 4)}`}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-white/10 p-6 mb-8 shadow-xl">
            <div className="text-muted-foreground mb-2 text-sm flex items-center gap-2">
              <Clock className="w-4 h-4" /> Current Price
            </div>
            <div className="flex items-end gap-3 mb-6">
              <div className="text-4xl font-display font-bold flex items-center gap-2">
                <Hexagon className="w-8 h-8 fill-accent text-accent" />
                {nft.price}
              </div>
              <span className="text-muted-foreground pb-1">$ {(parseFloat(nft.price) * 2000).toLocaleString()} (est)</span>
            </div>

            {isOwner ? (
              <div className="space-y-4">
                {nft.isListed ? (
                  <button
                    onClick={handleDelist}
                    disabled={delistMutation.isPending}
                    className="w-full py-4 rounded-xl font-bold bg-destructive text-destructive-foreground flex justify-center items-center gap-2"
                  >
                    <XCircle className="w-5 h-5" /> Stop Selling
                  </button>
                ) : (
                  <div className="space-y-4">
                    {isListing ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={listPrice}
                          onChange={(e) => setListPrice(e.target.value)}
                          placeholder="Price in ETH"
                          className="w-full px-4 py-3 bg-background border border-white/10 rounded-xl"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={handleList}
                            className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl font-bold"
                          >
                            Confirm Listing
                          </button>
                          <button
                            onClick={() => setIsListing(false)}
                            className="px-4 py-3 bg-secondary rounded-xl"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setIsListing(true)}
                        className="w-full py-4 rounded-xl font-bold bg-primary text-primary-foreground flex justify-center items-center gap-2"
                      >
                        <Tag className="w-5 h-5" /> Sell NFT
                      </button>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={handleBuy}
                disabled={buyMutation.isPending || !nft.isListed}
                className="w-full py-4 rounded-xl font-bold text-lg bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-50 flex justify-center items-center gap-2"
              >
                {buyMutation.isPending ? "Processing Transaction..." : (
                  <>
                    <ShoppingCart className="w-5 h-5" /> {nft.isListed ? "Buy Now" : "Not for Sale"}
                  </>
                )}
              </button>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-card rounded-2xl border border-white/10 overflow-hidden">
              <div className="bg-secondary/50 px-6 py-4 border-b border-white/10 flex items-center gap-2 font-semibold">
                <Activity className="w-5 h-5" /> Description
              </div>
              <div className="p-6 text-muted-foreground leading-relaxed">
                {nft.description || "No description provided for this NFT."}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
