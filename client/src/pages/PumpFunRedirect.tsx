import { motion } from "framer-motion";
import { ExternalLink, TrendingUp, Zap, Shield, ArrowRight } from "lucide-react";
import { useWallet } from "@/hooks/use-wallet";

export default function PumpFunRedirect() {
  const { address, connect } = useWallet();

  const handleRedirect = () => {
    // In a real implementation, you could pass wallet address or other params
    window.open("https://pump.fun", "_blank");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 text-green-400 text-sm font-semibold mb-6">
          <Zap className="w-4 h-4" />
          Powered by pump.fun
        </div>
        
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
          Trade on pump.fun
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Discover and trade trending tokens on Solana's most popular launchpad platform
        </p>

        {!address && (
          <button
            onClick={connect}
            className="px-8 py-4 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
          >
            Connect Wallet First
          </button>
        )}
      </motion.div>

      {/* Features Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
      >
        <div className="bg-card p-8 rounded-2xl border border-white/10">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center mb-6 border border-green-500/30">
            <TrendingUp className="w-7 h-7 text-green-400" />
          </div>
          <h3 className="text-xl font-bold mb-3">Trending Tokens</h3>
          <p className="text-muted-foreground">Access the hottest new tokens on Solana with real-time price updates and charts.</p>
        </div>

        <div className="bg-card p-8 rounded-2xl border border-white/10">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-6 border border-blue-500/30">
            <Zap className="w-7 h-7 text-blue-400" />
          </div>
          <h3 className="text-xl font-bold mb-3">Instant Trading</h3>
          <p className="text-muted-foreground">Lightning-fast transactions with minimal fees on the Solana blockchain.</p>
        </div>

        <div className="bg-card p-8 rounded-2xl border border-white/10">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-6 border border-purple-500/30">
            <Shield className="w-7 h-7 text-purple-400" />
          </div>
          <h3 className="text-xl font-bold mb-3">Secure & Verified</h3>
          <p className="text-muted-foreground">Trade with confidence on a trusted platform with verified contracts.</p>
        </div>
      </motion.div>

      {/* How It Works */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-br from-card to-card/50 rounded-3xl border border-white/10 p-8 md:p-12 mb-16"
      >
        <h2 className="text-3xl font-bold mb-8 text-center">How It Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center text-2xl font-bold text-primary mx-auto mb-4">
              1
            </div>
            <h3 className="font-semibold mb-2">Connect Your Wallet</h3>
            <p className="text-muted-foreground">Use your Solana-compatible wallet (Phantom, Solflare)</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center text-2xl font-bold text-primary mx-auto mb-4">
              2
            </div>
            <h3 className="font-semibold mb-2">Browse Tokens</h3>
            <p className="text-muted-foreground">Explore trending and newly launched tokens</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center text-2xl font-bold text-primary mx-auto mb-4">
              3
            </div>
            <h3 className="font-semibold mb-2">Start Trading</h3>
            <p className="text-muted-foreground">Buy and sell tokens instantly with low fees</p>
          </div>
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-r from-green-500/10 via-emerald-500/10 to-teal-500/10 rounded-3xl border border-green-500/20 p-12 text-center"
      >
        <h2 className="text-3xl font-bold mb-4">Ready to Start Trading?</h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          You'll be redirected to pump.fun where you can connect your Solana wallet and start trading tokens instantly.
        </p>
        
        <button
          onClick={handleRedirect}
          disabled={!address}
          className="group px-10 py-5 rounded-xl font-bold text-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-3"
        >
          Launch pump.fun
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          <ExternalLink className="w-5 h-5" />
        </button>

        <p className="text-sm text-muted-foreground mt-6">
          Note: pump.fun operates on the Solana blockchain. Make sure you have SOL for gas fees.
        </p>
      </motion.div>

      {/* Supported Wallets */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-16 text-center"
      >
        <p className="text-muted-foreground mb-6">Supported Wallets on pump.fun</p>
        <div className="flex flex-wrap justify-center gap-6">
          {["Phantom", "Solflare", "Backpack", "Glow"].map((wallet) => (
            <div key={wallet} className="px-6 py-3 bg-card rounded-xl border border-white/10 text-sm font-medium">
              {wallet}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
