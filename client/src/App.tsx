import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { WalletProvider } from "@/hooks/use-wallet";

// Layout
import { Navbar } from "@/components/layout/Navbar";

// Pages
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Explore from "@/pages/Explore";
import Mint from "@/pages/Mint";
import Profile from "@/pages/Profile";
import NftDetail from "@/pages/NftDetail";

function Router() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/explore" component={Explore} />
          <Route path="/mint" component={Mint} />
          <Route path="/profile" component={Profile} />
          <Route path="/nft/:id" component={NftDetail} />
          <Route component={NotFound} />
        </Switch>
      </main>
      
      {/* Simple Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} AuraMarket. All rights reserved.</p>
        <p className="mt-2 text-xs opacity-50">This is a mock Web3 environment. No real funds are transferred.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WalletProvider>
          <Toaster />
          <Router />
        </WalletProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
