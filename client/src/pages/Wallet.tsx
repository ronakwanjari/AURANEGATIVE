import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Wallet, Plus, ArrowUpRight, ArrowDownRight, DollarSign, TrendingUp } from "lucide-react";
import { useWallet } from "@/hooks/use-wallet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const addFundsSchema = z.object({
  crypto: z.string(),
  amount: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, "Amount must be greater than 0"),
});

export default function WalletPage() {
  const { address, balances, totalBalance, addFunds, withdraw } = useWallet();
  const [activeTab, setActiveTab] = useState<"deposit" | "withdraw">("deposit");
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);

  const depositForm = useForm<z.infer<typeof addFundsSchema>>({
    resolver: zodResolver(addFundsSchema),
    defaultValues: {
      crypto: "ETH",
      amount: "",
    },
  });

  const withdrawForm = useForm<z.infer<typeof addFundsSchema>>({
    resolver: zodResolver(addFundsSchema),
    defaultValues: {
      crypto: "ETH",
      amount: "",
    },
  });

  const onDepositSubmit = async (values: z.infer<typeof addFundsSchema>) => {
    await addFunds(values.crypto, parseFloat(values.amount));
    setIsDepositOpen(false);
    depositForm.reset();
  };

  const onWithdrawSubmit = async (values: z.infer<typeof addFundsSchema>) => {
    await withdraw(values.crypto, parseFloat(values.amount));
    setIsWithdrawOpen(false);
    withdrawForm.reset();
  };

  if (!address) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <Wallet className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-4xl font-display font-bold mb-4">Wallet</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Please connect your wallet to manage funds and buy NFTs.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-4xl font-display font-bold bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
            My Wallet
          </h1>
          <Dialog open={isDepositOpen} onOpenChange={setIsDepositOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Funds
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Funds to Wallet</DialogTitle>
              </DialogHeader>
              <form onSubmit={depositForm.handleSubmit(onDepositSubmit)} className="space-y-4 mt-4">
                <div>
                  <Label>Select Cryptocurrency</Label>
                  <Select 
                    value={depositForm.watch("crypto")} 
                    onValueChange={(value) => depositForm.setValue("crypto", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {balances.map((crypto) => (
                        <SelectItem key={crypto.symbol} value={crypto.symbol}>
                          {crypto.name} ({crypto.symbol})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Amount</Label>
                  <Input
                    type="number"
                    step="any"
                    placeholder="0.00"
                    {...depositForm.register("amount")}
                  />
                  {depositForm.formState.errors.amount && (
                    <p className="text-sm text-red-500 mt-1">{depositForm.formState.errors.amount.message}</p>
                  )}
                </div>
                <Button type="submit" className="w-full">
                  Deposit
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Total Balance Card */}
        <Card className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/30 mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="w-5 h-5 text-green-400" />
              <span className="text-sm text-green-300">Total Balance</span>
            </div>
            <div className="text-5xl font-display font-bold text-white mb-2">
              ${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="flex items-center gap-2 text-sm text-green-300">
              <TrendingUp className="w-4 h-4" />
              <span>All cryptocurrencies combined</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Crypto Balances */}
      <Tabs defaultValue="holdings" className="mb-8">
        <TabsList className="grid w-full grid-cols-2 bg-card border border-white/10">
          <TabsTrigger value="holdings">Holdings</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="holdings" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {balances.map((crypto, index) => (
              <motion.div
                key={crypto.symbol}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-card border-white/10 hover:border-white/20 transition-all duration-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-center justify-between">
                      <span>{crypto.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {crypto.symbol}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold mb-1">
                      {crypto.balance.toFixed(4)} {crypto.symbol}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      ${(crypto.balance * crypto.price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                    <div className="text-xs text-muted-foreground mt-2">
                      Price: ${crypto.price.toLocaleString()}
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Dialog open={isDepositOpen} onOpenChange={setIsDepositOpen}>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline" className="flex-1" onClick={() => depositForm.setValue("crypto", crypto.symbol)}>
                            <ArrowDownRight className="w-3 h-3 mr-1" />
                            Buy
                          </Button>
                        </DialogTrigger>
                      </Dialog>
                      <Dialog open={isWithdrawOpen} onOpenChange={setIsWithdrawOpen}>
                        <DialogTrigger asChild>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-1"
                            disabled={crypto.balance === 0}
                            onClick={() => withdrawForm.setValue("crypto", crypto.symbol)}
                          >
                            <ArrowUpRight className="w-3 h-3 mr-1" />
                            Sell
                          </Button>
                        </DialogTrigger>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activity" className="mt-6">
          <Card className="bg-card border-white/10">
            <CardContent className="pt-6">
              <div className="text-center text-muted-foreground py-12">
                <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Transaction history will appear here</p>
                <p className="text-sm mt-2">Buy and sell crypto to see activity</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Withdraw Dialog */}
      <Dialog open={isWithdrawOpen} onOpenChange={setIsWithdrawOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Withdraw Funds</DialogTitle>
          </DialogHeader>
          <form onSubmit={withdrawForm.handleSubmit(onWithdrawSubmit)} className="space-y-4 mt-4">
            <div>
              <Label>Select Cryptocurrency</Label>
              <Select 
                value={withdrawForm.watch("crypto")} 
                onValueChange={(value) => withdrawForm.setValue("crypto", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {balances.map((crypto) => (
                    <SelectItem key={crypto.symbol} value={crypto.symbol}>
                      {crypto.name} ({crypto.symbol}) - {crypto.balance.toFixed(4)} available
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Amount</Label>
              <Input
                type="number"
                step="any"
                placeholder="0.00"
                {...withdrawForm.register("amount")}
              />
              {withdrawForm.formState.errors.amount && (
                <p className="text-sm text-red-500 mt-1">{withdrawForm.formState.errors.amount.message}</p>
              )}
            </div>
            <Button type="submit" variant="destructive" className="w-full">
              Withdraw
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Info Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-8 p-6 bg-blue-500/10 border border-blue-500/20 rounded-xl"
      >
        <h3 className="font-bold mb-2 text-blue-300">💡 How It Works</h3>
        <ul className="space-y-2 text-sm text-blue-200/80">
          <li>• Add funds to your wallet using the "Add Funds" button</li>
          <li>• Choose from multiple cryptocurrencies (ETH, MATIC, SOL, BASE)</li>
          <li>• Use your wallet balance to buy NFTs from the marketplace</li>
          <li>• Withdraw funds anytime by clicking "Sell" on any cryptocurrency</li>
          <li>• All balances are stored securely in your browser</li>
        </ul>
      </motion.div>
    </div>
  );
}
