"use client";

import { motion } from "framer-motion";
import { Terminal, Code, Cpu } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden z-10">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto flex flex-col items-center text-center"
        >
          {/* Node-like Badge */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-node-bg border border-node-border mb-8 shadow-lg shadow-n8n-orange/10"
          >
            <div className="w-2 h-2 rounded-full bg-n8n-orange animate-pulse" />
            <span className="text-sm font-mono text-gray-300">System Ready :: Node Active</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500"
          >
            M K Tharun Sai
          </motion.h1>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-2xl md:text-3xl text-n8n-orange font-medium mb-8"
          >
            Computer Science Student & AI Agent Developer
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12"
          >
            Building intelligent workflows, designing agentic systems, and crafting modern software experiences. Specialized in n8n automations and AI integration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-n8n-orange text-white font-medium hover:bg-orange-600 transition-colors shadow-lg shadow-n8n-orange/20">
              <Terminal size={20} />
              Execute Workflow
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-node-bg border border-node-border text-white font-medium hover:bg-gray-800 transition-colors">
              <Code size={20} />
              View Source
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Connection dots for background flow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-n8n-orange border-4 border-background z-20" id="hero-output-node" />
    </section>
  );
}
