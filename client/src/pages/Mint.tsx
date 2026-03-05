import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { useWallet } from "@/hooks/use-wallet";
import { useMintNft } from "@/hooks/use-nfts";
import { useToast } from "@/hooks/use-toast";
import { Upload, Wallet, Image as ImageIcon } from "lucide-react";
import { useLocation } from "wouter";

// Extended form schema matching backend requirements but keeping it user-friendly
const mintFormSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(50),
  description: z.string().optional(),
  price: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: "Price must be a valid positive number",
  }),
  imageUrl: z.string().url("Must be a valid image URL"),
});

type MintFormValues = z.infer<typeof mintFormSchema>;

export default function Mint() {
  const { address, connect } = useWallet();
  const mintMutation = useMintNft();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const { register, handleSubmit, formState: { errors, isSubmitting }, watch, setValue } = useForm<MintFormValues>({
    resolver: zodResolver(mintFormSchema),
  });

  const watchImageUrl = watch("imageUrl");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setValue("imageUrl", reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: MintFormValues) => {
    if (!address) {
      toast({ title: "Wallet Required", description: "Please connect your wallet to mint.", variant: "destructive" });
      return;
    }

    try {
      await mintMutation.mutateAsync({
        ...data,
        ownerAddress: address,
        creatorAddress: address,
        isListed: true,
      });
      
      toast({ title: "Success!", description: "Your NFT has been minted successfully." });
      setLocation("/profile");
    } catch (err: any) {
      toast({ title: "Minting Failed", description: err.message, variant: "destructive" });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Create New NFT</h1>
        <p className="text-muted-foreground text-lg">Turn your digital art into a unique verifiable asset.</p>
      </motion.div>

      {!address ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card p-10 rounded-3xl border border-white/5 text-center flex flex-col items-center max-w-lg mx-auto shadow-2xl"
        >
          <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6 border border-primary/30">
            <Wallet className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Connect Wallet to Mint</h2>
          <p className="text-muted-foreground mb-8">You need an active Web3 wallet connection to authorize the minting transaction and establish ownership.</p>
          <button
            onClick={connect}
            className="px-8 py-4 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors w-full sm:w-auto"
          >
            Connect Wallet Now
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card p-8 rounded-3xl border border-white/5 shadow-xl"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Item Name <span className="text-red-500">*</span></label>
                <input
                  {...register("title")}
                  className="w-full px-4 py-3 bg-background border border-white/10 rounded-xl focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
                  placeholder="e.g. Cyberpunk Ape #001"
                />
                {errors.title && <p className="text-red-400 text-xs mt-2">{errors.title.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Upload File <span className="text-red-500">*</span></label>
                <div className="relative group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="w-full px-4 py-8 bg-background border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center gap-2 group-hover:border-primary/50 transition-colors">
                    <ImageIcon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="text-sm text-muted-foreground">Click to upload or drag and drop</span>
                    <span className="text-xs text-muted-foreground/60">PNG, JPG, GIF up to 10MB</span>
                  </div>
                </div>
                <input type="hidden" {...register("imageUrl")} />
                {errors.imageUrl && <p className="text-red-400 text-xs mt-2">{errors.imageUrl.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Price (ETH) <span className="text-red-500">*</span></label>
                <input
                  {...register("price")}
                  type="text"
                  className="w-full px-4 py-3 bg-background border border-white/10 rounded-xl focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
                  placeholder="0.05"
                />
                {errors.price && <p className="text-red-400 text-xs mt-2">{errors.price.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                <textarea
                  {...register("description")}
                  rows={4}
                  className="w-full px-4 py-3 bg-background border border-white/10 rounded-xl focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground resize-none"
                  placeholder="Provide a detailed description of your item."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || mintMutation.isPending}
                className="w-full py-4 rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              >
                {isSubmitting || mintMutation.isPending ? "Minting on Blockchain..." : (
                  <>
                    <Upload className="w-5 h-5" /> Mint NFT
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Live Preview */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center lg:items-start"
          >
            <h3 className="text-lg font-semibold mb-6 text-muted-foreground">Live Preview</h3>
            <div className="w-full max-w-sm bg-card rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
              <div className="aspect-square bg-secondary/30 flex items-center justify-center overflow-hidden">
                {watchImageUrl ? (
                  <img 
                    src={watchImageUrl} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop";
                    }}
                  />
                ) : (
                  <ImageIcon className="w-20 h-20 text-white/10" />
                )}
              </div>
              <div className="p-5">
                <h4 className="font-display font-bold text-lg truncate">
                  {watch("title") || "Untitled NFT"}
                </h4>
                <div className="mt-3 flex items-center justify-between">
                  <div className="text-accent font-semibold text-sm">
                    {watch("price") || "0.00"} ETH
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Owner: {address ? `${address.substring(0,6)}...` : "Not connected"}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
