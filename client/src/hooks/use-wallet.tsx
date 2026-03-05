import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";

interface WalletContextType {
  address: string | null;
  isConnecting: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const { toast } = useToast();

  // Try to load existing session on mount
  useEffect(() => {
    const saved = localStorage.getItem("mock_wallet_address");
    if (saved) setAddress(saved);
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
    localStorage.removeItem("mock_wallet_address");
    toast({
      title: "Wallet Disconnected",
      description: "You have been disconnected.",
    });
  };

  return (
    <WalletContext.Provider value={{ address, isConnecting, connect, disconnect }}>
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
