"use client";

import { motion } from "framer-motion";
import { FolderGit2, ExternalLink, Play } from "lucide-react";

const projects = [
  {
    title: "AI Agent Orchestrator",
    description: "A centralized dashboard to manage and monitor multiple AI agents, built with automated data pipelines in n8n.",
    tags: ["Python", "n8n", "AI Agents", "React"],
    status: "Active",
    color: "var(--n8n-green)"
  },
  {
    title: "Data Processing Pipeline",
    description: "High-throughput machine learning data pipeline that scrapes, cleans, and structures unstructured web data automatically.",
    tags: ["Machine Learning", "Python", "SQL"],
    status: "Completed",
    color: "var(--n8n-blue)"
  },
  {
    title: "Algorithmic Trading Bot",
    description: "An automated trading system utilizing advanced Data Structures and Algorithms to analyze market trends in real-time.",
    tags: ["DSA", "Python", "API"],
    status: "In Development",
    color: "var(--n8n-orange)"
  }
];

export default function ProjectGrid() {
  return (
    <section className="relative min-h-screen py-32 z-10" id="projects">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-12 rounded-xl bg-node-bg border border-node-border flex items-center justify-center text-n8n-green shadow-lg shadow-n8n-green/20">
              <FolderGit2 size={24} />
            </div>
            <h2 className="text-4xl font-bold text-white">Deployed Modules</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-node-border to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.2 }}
                whileHover={{ y: -5 }}
                className="group relative p-6 rounded-2xl bg-node-bg border border-node-border hover:border-gray-500 transition-all overflow-hidden"
              >
                {/* Node Top bar */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: project.color }} />
                    <span className="text-xs font-mono text-gray-400">{project.status}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg bg-black/30 hover:bg-black/50 text-gray-400 hover:text-white transition-colors">
                      <ExternalLink size={16} />
                    </button>
                    <button className="p-2 rounded-lg bg-black/30 hover:bg-black/50 text-gray-400 hover:text-white transition-colors">
                      <Play size={16} fill="currentColor" />
                    </button>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-n8n-green transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-xs px-2 py-1 rounded-md bg-black/40 text-gray-300 border border-node-border">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Execution glow effect on hover */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-n8n-green/30 rounded-2xl transition-colors pointer-events-none" />
                <div className="absolute -inset-1 bg-n8n-green/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none -z-10" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
