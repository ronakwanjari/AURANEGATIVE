import { useState } from "react";
import { useWallet } from "@/hooks/use-wallet";
import { useNfts } from "@/hooks/use-nfts";
import { NftCard } from "@/components/nft/NftCard";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Wallet, UserCircle, Settings, Heart, Clock, Grid, ExternalLink, ShoppingBag, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

type NetworkType = "ethereum" | "polygon" | "solana" | "base";
type TabType = "collected" | "created" | "favorites" | "activity";

interface ActivityItem {
  id: number;
  type: "minted" | "bought" | "sold" | "listed" | "favorited";
  nftTitle: string;
  price?: string;
  timestamp: Date;
}

export default function Profile() {
  const { address, connect } = useWallet();
  const { data: allNfts, isLoading } = useNfts(address ? {} : undefined);
  const [activeTab, setActiveTab] = useState<TabType>("collected");
  const [selectedNetwork, setSelectedNetwork] = useState<NetworkType>("ethereum");
  const { toast } = useToast();

  // Sample favorites (in real app, this would be from backend)
  const [favoriteIds, setFavoriteIds] = useState<number[]>([1, 5]);
  
  // Sample activity history
  const activityHistory: ActivityItem[] = [
    { id: 1, type: "bought", nftTitle: "Cosmic Dreams", price: "0.5", timestamp: new Date("2024-01-15") },
    { id: 2, type: "minted", nftTitle: "Digital Horizon", timestamp: new Date("2024-01-14") },
    { id: 3, type: "sold", nftTitle: "Neon Nights", price: "1.2", timestamp: new Date("2024-01-13") },
    { id: 4, type: "listed", nftTitle: "Abstract Emotions", price: "2.5", timestamp: new Date("2024-01-12") },
    { id: 5, type: "favorited", nftTitle: "Cyber Punk City", timestamp: new Date("2024-01-11") },
  ];

  const toggleFavorite = (nftId: number) => {
    setFavoriteIds(prev => 
      prev.includes(nftId) 
        ? prev.filter(id => id !== nftId)
        : [...prev, nftId]
    );
  };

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

  // Filter NFTs based on active tab
  const nftsArray = (allNfts as any[]) || [];
  const collectedNfts = nftsArray.filter((nft: any) => nft.ownerAddress.toLowerCase() === address.toLowerCase());
  const createdNfts = nftsArray.filter((nft: any) => nft.creatorAddress.toLowerCase() === address.toLowerCase());
  const favoriteNfts = nftsArray.filter((nft: any) => favoriteIds.includes(nft.id));

  const getDisplayNfts = () => {
    switch (activeTab) {
      case "collected": return collectedNfts;
      case "created": return createdNfts;
      case "favorites": return favoriteNfts;
      default: return collectedNfts;
    }
  };

  const displayNfts = getDisplayNfts();

  const networks = [
    { id: "ethereum", name: "Ethereum", icon: "⟠", color: "from-blue-500 to-purple-500" },
    { id: "polygon", name: "Polygon", icon: "⬡", color: "from-purple-500 to-indigo-500" },
    { id: "base", name: "Base", icon: "🔵", color: "from-blue-400 to-blue-600" },
    { id: "solana", name: "Solana", icon: "◎", color: "from-green-400 to-teal-500" },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "minted": return <span className="text-lg">✨</span>;
      case "bought": return <ShoppingBag className="w-5 h-5 text-green-400" />;
      case "sold": return <TrendingUp className="w-5 h-5 text-blue-400" />;
      case "listed": return <Grid className="w-5 h-5 text-orange-400" />;
      case "favorited": return <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Multi-chain Network Selector */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Select Network</h2>
          <span className="text-sm text-muted-foreground">Trade across multiple blockchains</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {networks.map((network) => (
            <button
              key={network.id}
              onClick={() => setSelectedNetwork(network.id as NetworkType)}
              className={`p-4 rounded-xl border transition-all ${
                selectedNetwork === network.id
                  ? `bg-gradient-to-r ${network.color} border-transparent text-white shadow-lg`
                  : "bg-card border-white/10 hover:border-white/20"
              }`}
            >
              <div className="text-2xl mb-2">{network.icon}</div>
              <div className="font-medium text-sm">{network.name}</div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Profile Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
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
                {`${address.substring(0, 6)}...${address.substring(address.length - 4)}`}
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(address);
                  toast({ title: "Copied!", description: "Address copied to clipboard" });
                }}
                className="p-1 hover:bg-white/10 rounded transition-colors"
                title="Copy address"
              >
                <Grid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-4 right-8 flex gap-2">
          <button className="p-3 bg-card border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
            <Settings className="w-5 h-5 text-foreground" />
          </button>
          <a
            href={`https://etherscan.io/address/${address}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-card border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
          >
            <ExternalLink className="w-5 h-5 text-foreground" />
          </a>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
      >
        <div className="bg-card p-6 rounded-2xl border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <Grid className="w-5 h-5 text-primary" />
            <span className="text-muted-foreground">Total NFTs</span>
          </div>
          <div className="text-3xl font-bold">{collectedNfts.length}</div>
        </div>
        <div className="bg-card p-6 rounded-2xl border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="w-5 h-5 text-pink-400" />
            <span className="text-muted-foreground">Favorites</span>
          </div>
          <div className="text-3xl font-bold">{favoriteIds.length}</div>
        </div>
        <div className="bg-card p-6 rounded-2xl border border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-5 h-5 text-blue-400" />
            <span className="text-muted-foreground">Activities</span>
          </div>
          <div className="text-3xl font-bold">{activityHistory.length}</div>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex gap-8 border-b border-white/10 mb-8 overflow-x-auto">
          {[
            { id: "collected", label: "Collected", count: collectedNfts.length, icon: Grid },
            { id: "created", label: "Created", count: createdNfts.length, icon: ShoppingBag },
            { id: "favorites", label: "Favorites", count: favoriteIds.length, icon: Heart },
            { id: "activity", label: "Activity", count: activityHistory.length, icon: Clock },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`flex items-center gap-2 pb-4 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-primary text-primary font-semibold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        {/* Content */}
        {activeTab === "activity" ? (
          <div className="space-y-4">
            {activityHistory.map((activity, idx) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-card p-4 rounded-xl border border-white/10 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center flex-shrink-0">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold capitalize">{activity.type}</span>
                    <span className="text-muted-foreground">{activity.nftTitle}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                    <span>{activity.timestamp.toLocaleDateString()}</span>
                    {activity.price && (
                      <span className="text-accent font-semibold">{activity.price} ETH</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : isLoading ? (
          <LoadingSpinner />
        ) : displayNfts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayNfts.map((nft: any, idx: number) => (
              <div key={nft.id} className="relative group">
                <NftCard nft={nft} index={idx} />
                {activeTab === "favorites" && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleFavorite(nft.id);
                    }}
                    className="absolute top-3 right-3 z-10 p-2 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-3xl border border-dashed border-white/10">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              {activeTab === "collected" && <Grid className="w-10 h-10 text-muted-foreground" />}
              {activeTab === "created" && <ShoppingBag className="w-10 h-10 text-muted-foreground" />}
              {activeTab === "favorites" && <Heart className="w-10 h-10 text-muted-foreground" />}
            </div>
            <h3 className="text-xl font-bold mb-3">
              {activeTab === "collected" && "No NFTs collected yet"}
              {activeTab === "created" && "No NFTs created yet"}
              {activeTab === "favorites" && "No favorites yet"}
            </h3>
            <p className="text-muted-foreground mb-6">
              {activeTab === "collected" && "Start collecting amazing NFTs!"}
              {activeTab === "created" && "Create your first NFT to get started!"}
              {activeTab === "favorites" && "Save NFTs you're interested in!"}
            </p>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
            >
              Explore Marketplace
            </Link>
          </div>
        )}
      </motion.div>
    </div>
  );
}
