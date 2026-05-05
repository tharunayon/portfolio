"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Network, Database, Brain } from "lucide-react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen py-32 overflow-hidden z-10" id="about">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div style={{ opacity }} className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-xl bg-node-bg border border-node-border flex items-center justify-center text-n8n-blue shadow-lg shadow-n8n-blue/20">
              <Brain size={24} />
            </div>
            <h2 className="text-4xl font-bold text-white">System Profile</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-node-border to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div style={{ y: y1 }} className="space-y-6">
              <div className="p-8 rounded-2xl bg-node-bg/80 border border-node-border backdrop-blur-sm relative group hover:border-n8n-blue/50 transition-colors">
                <div className="absolute top-0 left-0 w-2 h-full bg-n8n-blue rounded-l-2xl" />
                <h3 className="text-2xl font-semibold text-white mb-4">The Architect</h3>
                <p className="text-gray-400 leading-relaxed text-lg">
                  I am a Computer Science student with a profound passion for designing intelligent systems and automating complex workflows. My professional journey involves deep work with n8n, creating agentic flows that connect discrete APIs into seamless, highly functional software ecosystems.
                </p>
                <br />
                <p className="text-gray-400 leading-relaxed text-lg">
                  Beyond automation, I thrive in exploring the realms of Data Structures, Algorithms, and Machine Learning. I believe in writing code that is not only functional but architecturally sound, scalable, and beautifully designed.
                </p>
              </div>
            </motion.div>

            <motion.div style={{ y: y2 }} className="grid grid-cols-1 gap-6">
              <div className="flex items-center gap-6 p-6 rounded-2xl bg-node-bg/50 border border-node-border">
                <div className="p-4 rounded-xl bg-black/50 text-n8n-green border border-node-border">
                  <Network size={24} />
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg">Agentic Systems</h4>
                  <p className="text-gray-500">Connecting models to real-world actions.</p>
                </div>
              </div>
              <div className="flex items-center gap-6 p-6 rounded-2xl bg-node-bg/50 border border-node-border">
                <div className="p-4 rounded-xl bg-black/50 text-n8n-purple border border-node-border">
                  <Database size={24} />
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg">Data Engineering</h4>
                  <p className="text-gray-500">Building scalable ML and backend architectures.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
