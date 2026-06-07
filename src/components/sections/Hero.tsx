"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { STATS, TARGET_CLIENTS } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden ai-grid"
    >
      <div className="glow-orb w-[500px] h-[500px] bg-violet-600/20 -top-32 -left-32 animate-pulse-glow" />
      <div className="glow-orb w-[400px] h-[400px] bg-cyan-500/15 top-1/2 -right-32 animate-pulse-glow" style={{ animationDelay: "2s" }} />
      <div className="glow-orb w-[300px] h-[300px] bg-violet-500/10 bottom-0 left-1/3 animate-pulse-glow" style={{ animationDelay: "1s" }} />

      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium mb-8"
          >
            <Sparkles className="w-4 h-4 text-violet-500" />
            <span>Digital Marketing · AI Automation · Web Development</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.5 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
          >
            Helping Businesses Grow with{" "}
            <span className="gradient-text">AI, Automation</span> &{" "}
            <span className="gradient-text">Performance Marketing</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.7 }}
            className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            I build websites, create high-converting marketing campaigns, automate
            business processes, and help brands acquire more customers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button href="#contact" size="lg">
              Book a Consultation
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button href="#portfolio" variant="outline" size="lg">
              View My Work
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 3.1 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto mb-12"
          >
            {STATS.map((stat, i) => (
              <div key={stat.label} className="glass-card rounded-2xl p-4 sm:p-6 text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} duration={2 + i * 0.3} />
                </div>
                <p className="text-xs sm:text-sm text-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.3 }}
            className="flex flex-wrap justify-center gap-2"
          >
            {TARGET_CLIENTS.map((client) => (
              <span
                key={client}
                className="px-3 py-1 text-xs font-medium rounded-full glass-card text-muted"
              >
                {client}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted hover:text-foreground transition-colors"
        >
          <span className="text-xs">Scroll to explore</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
