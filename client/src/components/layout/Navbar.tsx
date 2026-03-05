import { Link, useLocation } from "wouter";
import { useWallet } from "@/hooks/use-wallet";
import { Wallet, Diamond, Menu, X, ShoppingCart, Tag, Zap, ExternalLink } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();
  const { address, connect, disconnect, isConnecting } = useWallet();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "Buy", path: "/buy", icon: ShoppingCart },
    { name: "Sell", path: "/sell", icon: Tag },
    { name: "Wallet", path: "/wallet", icon: Wallet },
    { name: "Profile", path: "/profile" },
  ];

  const externalLinks = [
    { name: "Trade on Pump.fun", url: "/pump-fun", icon: Zap, color: "text-green-400" },
  ];

  const formatAddress = (addr: string) => `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b-0 border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-all duration-300">
              <Diamond className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight hidden sm:block">
              Aura<span className="text-primary">Market</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link 
                  key={link.path} 
                  href={link.path}
                  className={`flex items-center gap-1.5 text-sm font-medium transition-all duration-200 hover:text-primary ${
                    location === link.path ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {link.name}
                </Link>
              );
            })}
            
            {/* External Links Dropdown/Menu */}
            <div className="relative group">
              <button className="flex items-center gap-1.5 text-sm font-medium text-green-400 hover:text-green-300 transition-colors">
                <Zap className="w-4 h-4" />
                External
              </button>
              
              {/* Dropdown */}
              <div className="absolute right-0 top-full mt-2 w-56 bg-card border border-white/10 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right z-50">
                <div className="py-2">
                  {externalLinks.map((extLink) => {
                    const ExtIcon = extLink.icon;
                    return (
                      <Link
                        key={extLink.url}
                        href={extLink.url}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors first:rounded-t-xl last:rounded-b-xl"
                      >
                        <ExtIcon className={`w-4 h-4 ${extLink.color}`} />
                        <span className="text-sm font-medium">{extLink.name}</span>
                        <ExternalLink className="w-3 h-3 ml-auto text-muted-foreground" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </nav>

          {/* Wallet Button & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={address ? disconnect : connect}
              disabled={isConnecting}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/50 transition-all duration-300"
            >
              <Wallet className="w-4 h-4 text-primary" />
              {isConnecting ? "Connecting..." : address ? formatAddress(address) : "Connect Wallet"}
            </button>

            <button 
              className="md:hidden p-2 text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-panel border-t border-white/5 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link 
                    key={link.path} 
                    href={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-2 text-lg font-medium p-2 rounded-lg ${
                      location === link.path ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-white/5"
                    }`}
                  >
                    {Icon && <Icon className="w-5 h-5" />}
                    {link.name}
                  </Link>
                );
              })}
              
              {/* External Links - Mobile */}
              <div className="border-t border-white/10 pt-4 mt-2">
                <p className="text-xs font-semibold text-muted-foreground mb-3 px-2">EXTERNAL MARKETPLACES</p>
                {externalLinks.map((extLink) => {
                  const ExtIcon = extLink.icon;
                  return (
                    <Link
                      key={extLink.url}
                      href={extLink.url}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 text-lg font-medium p-2 rounded-lg text-green-400 hover:bg-white/5 transition-colors"
                    >
                      <ExtIcon className="w-5 h-5" />
                      {extLink.name}
                      <ExternalLink className="w-4 h-4 ml-auto" />
                    </Link>
                  );
                })}
              </div>
              
              <button
                onClick={() => {
                  address ? disconnect() : connect();
                  setIsMobileMenuOpen(false);
                }}
                className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold"
              >
                <Wallet className="w-5 h-5" />
                {address ? "Disconnect Wallet" : "Connect Wallet"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
