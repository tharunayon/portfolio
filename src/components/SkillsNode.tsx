"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, Workflow, Bot, BrainCircuit, LineChart } from "lucide-react";

const skills = [
  { name: "Python", icon: <Code2 size={24} />, color: "text-blue-400", borderColor: "border-blue-400/50", bgColor: "bg-blue-400/10" },
  { name: "Data Structures & Algorithms", icon: <BrainCircuit size={24} />, color: "text-purple-400", borderColor: "border-purple-400/50", bgColor: "bg-purple-400/10" },
  { name: "Machine Learning", icon: <LineChart size={24} />, color: "text-green-400", borderColor: "border-green-400/50", bgColor: "bg-green-400/10" },
  { name: "AI Agents", icon: <Bot size={24} />, color: "text-pink-400", borderColor: "border-pink-400/50", bgColor: "bg-pink-400/10" },
  { name: "n8n Automation", icon: <Workflow size={24} />, color: "text-n8n-orange", borderColor: "border-n8n-orange/50", bgColor: "bg-n8n-orange/10" },
  { name: "SQL", icon: <Database size={24} />, color: "text-indigo-400", borderColor: "border-indigo-400/50", bgColor: "bg-indigo-400/10" },
];

export default function SkillsNode() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 120 } }
  };

  return (
    <section className="relative min-h-screen py-32 overflow-hidden z-10" id="skills">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-16 justify-end">
            <div className="flex-1 h-px bg-gradient-to-l from-node-border to-transparent" />
            <h2 className="text-4xl font-bold text-white">Execution Capabilities</h2>
            <div className="w-12 h-12 rounded-xl bg-node-bg border border-node-border flex items-center justify-center text-n8n-purple shadow-lg shadow-n8n-purple/20">
              <Workflow size={24} />
            </div>
          </div>

          <motion.div 
            ref={ref}
            variants={container}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="grid grid-cols-2 md:grid-cols-3 gap-6 relative"
          >
            {/* SVG Lines connecting nodes (simulated behind) */}
            <svg className="absolute inset-0 w-full h-full -z-10 opacity-20 pointer-events-none">
               <path d="M 200 100 Q 400 200 600 100" stroke="var(--n8n-purple)" strokeWidth="2" fill="none" className="animate-pulse" />
            </svg>

            {skills.map((skill, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.5)" }}
                className={`p-6 rounded-2xl bg-node-bg/90 border ${skill.borderColor} backdrop-blur-md flex flex-col items-center justify-center gap-4 cursor-pointer group transition-all`}
              >
                <div className={`p-4 rounded-full ${skill.bgColor} ${skill.color} group-hover:scale-110 transition-transform duration-300`}>
                  {skill.icon}
                </div>
                <h3 className="text-white font-medium text-center">{skill.name}</h3>
                
                {/* Node connection points */}
                <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-node-bg border-2 border-gray-600" />
                <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-node-bg border-2 border-gray-600" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
