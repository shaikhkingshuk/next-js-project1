"use client"

import { motion } from "framer-motion"

export function ProgressIndicator() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-64 h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-accent to-primary rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: "75%" }}
          transition={{
            duration: 2,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/20 to-transparent"
          animate={{ x: ["-100%", "100%"] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>
      <motion.p
        className="text-muted-foreground text-sm font-mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Building something amazing...
      </motion.p>
    </div>
  )
}
