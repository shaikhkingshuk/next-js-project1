"use client"

import { motion } from "framer-motion"
import { AnimatedBackground } from "@/components/animated-background"
import { Particles } from "@/components/particles"
import { AnimatedHeadline } from "@/components/animated-headline"
import { ProgressIndicator } from "@/components/progress-indicator"
import { GlowingButton } from "@/components/glowing-button"
import { Construction, Sparkles } from "lucide-react"

export default function ComingSoonPage() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AnimatedBackground />
      <Particles />
      
      <div className="relative z-10 flex flex-col items-center gap-8 px-4 text-center max-w-4xl mx-auto">
        {/* Construction icons */}
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.div
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Construction className="w-8 h-8 md:w-12 md:h-12 text-primary" />
          </motion.div>
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-accent" />
          </motion.div>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Construction className="w-8 h-8 md:w-12 md:h-12 text-primary" />
          </motion.div>
        </motion.div>

        {/* Main headline */}
        <AnimatedHeadline
          text="Project is Not Done Yet"
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground"
        />

        {/* Subtext */}
        <motion.p
          className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          This project is currently under development. Stay tuned for updates as we craft something extraordinary.
        </motion.p>

        {/* Progress indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          <ProgressIndicator />
        </motion.div>

        {/* Glowing CTA button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          <GlowingButton />
        </motion.div>

        {/* Decorative line */}
        <motion.div
          className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        />

        {/* Footer text */}
        <motion.p
          className="text-sm text-muted-foreground/60 font-mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2 }}
        >
          {"< checking progress... />"}
        </motion.p>
      </div>
    </main>
  )
}
