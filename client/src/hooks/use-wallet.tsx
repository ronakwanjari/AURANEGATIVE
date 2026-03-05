import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";

interface CryptoBalance {
  symbol: string;
  name: string;
  balance: number;
  price: number; // Price in USD
}

interface WalletContextType {
  address: string | null;
  isConnecting: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
  balances: CryptoBalance[];
  totalBalance: number;
  addFunds: (symbol: string, amount: number) => Promise<void>;
  withdraw: (symbol: string, amount: number) => Promise<void>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [balances, setBalances] = useState<CryptoBalance[]>([
    { symbol: 'ETH', name: 'Ethereum', balance: 0, price: 2000 },
    { symbol: 'MATIC', name: 'Polygon', balance: 0, price: 0.85 },
    { symbol: 'SOL', name: 'Solana', balance: 0, price: 100 },
    { symbol: 'BASE', name: 'Base', balance: 0, price: 95 },
  ]);
  const { toast } = useToast();

  const totalBalance = balances.reduce((sum, crypto) => sum + (crypto.balance * crypto.price), 0);

  // Try to load existing session on mount
  useEffect(() => {
    const savedAddress = localStorage.getItem("mock_wallet_address");
    const savedBalances = localStorage.getItem("mock_wallet_balances");
    
    if (savedAddress) setAddress(savedAddress);
    if (savedBalances) {
      try {
        setBalances(JSON.parse(savedBalances));
      } catch (e) {
        console.error("Failed to load balances");
      }
    }
  }, []);

  const connect = async () => {
    setIsConnecting(true);
    try {
      // Simulate network delay and wallet popup
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      // Mock address generation
      const mockAddress = `0x${Array.from({ length: 40 })
        .map(() => Math.floor(Math.random() * 16).toString(16))
        .join("")}`;
        
      setAddress(mockAddress);
      localStorage.setItem("mock_wallet_address", mockAddress);
      
      toast({
        title: "Wallet Connected",
        description: "Successfully connected to mock Web3 provider.",
      });
    } catch (err) {
      toast({
        title: "Connection Failed",
        description: "Failed to connect to wallet.",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnect = () => {
    setAddress(null);
    setBalances([
      { symbol: 'ETH', name: 'Ethereum', balance: 0, price: 2000 },
      { symbol: 'MATIC', name: 'Polygon', balance: 0, price: 0.85 },
      { symbol: 'SOL', name: 'Solana', balance: 0, price: 100 },
      { symbol: 'BASE', name: 'Base', balance: 0, price: 95 },
    ]);
    localStorage.removeItem("mock_wallet_address");
    localStorage.removeItem("mock_wallet_balances");
    toast({
      title: "Wallet Disconnected",
      description: "You have been disconnected.",
    });
  };

  const addFunds = async (symbol: string, amount: number) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      setBalances(prev => prev.map(crypto => {
        if (crypto.symbol === symbol) {
          const updated = { ...crypto, balance: crypto.balance + amount };
          return updated;
        }
        return crypto;
      }));
      
      // Save to localStorage
      const updatedBalances = balances.map(crypto => 
        crypto.symbol === symbol 
          ? { ...crypto, balance: crypto.balance + amount }
          : crypto
      );
      localStorage.setItem("mock_wallet_balances", JSON.stringify(updatedBalances));
      
      const crypto = balances.find(c => c.symbol === symbol);
      const usdValue = (amount * (crypto?.price || 0)).toFixed(2);
      
      toast({
        title: "Funds Added",
        description: `Added ${amount} ${symbol} ($${usdValue}) to your wallet.`,
      });
    } catch (err) {
      toast({
        title: "Failed to Add Funds",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const withdraw = async (symbol: string, amount: number) => {
    const crypto = balances.find(c => c.symbol === symbol);
    if (!crypto || crypto.balance < amount) {
      toast({
        title: "Insufficient Balance",
        description: `You don't have enough ${symbol}.`,
        variant: "destructive",
      });
      return;
    }
    
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      setBalances(prev => prev.map(c => {
        if (c.symbol === symbol) {
          return { ...c, balance: c.balance - amount };
        }
        return c;
      }));
      
      const updatedBalances = balances.map(c => 
        c.symbol === symbol 
          ? { ...c, balance: c.balance - amount }
          : c
      );
      localStorage.setItem("mock_wallet_balances", JSON.stringify(updatedBalances));
      
      const usdValue = (amount * crypto.price).toFixed(2);
      
      toast({
        title: "Withdrawal Successful",
        description: `Withdrew ${amount} ${symbol} ($${usdValue}).`,
      });
    } catch (err) {
      toast({
        title: "Withdrawal Failed",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <WalletContext.Provider value={{ 
      address, 
      isConnecting, 
      connect, 
      disconnect,
      balances,
      totalBalance,
      addFunds,
      withdraw
    }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
}
