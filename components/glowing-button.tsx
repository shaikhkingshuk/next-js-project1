"use client"

import { motion } from "framer-motion"

export function GlowingButton() {
  return (
    <motion.button
      className="relative group px-8 py-4 rounded-full font-medium text-lg overflow-hidden"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary rounded-full opacity-75 blur-xl"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ backgroundSize: "200% 200%" }}
      />
      
      {/* Button background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full" />
      
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/20 to-transparent"
        animate={{ x: ["-100%", "100%"] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 1,
        }}
      />
      
      {/* Text */}
      <span className="relative z-10 text-primary-foreground font-semibold tracking-wide">
        Coming Soon
      </span>
    </motion.button>
  )
}
