import { motion } from "framer-motion";

export function LoadingSpinner() {
  return (
    <div className="w-full h-64 flex flex-col items-center justify-center gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary"
      />
      <p className="text-muted-foreground font-medium animate-pulse">Loading data...</p>
    </div>
  );
}
