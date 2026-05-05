"use client";

import { motion } from "framer-motion";
import { Mail, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hello@mktharunsai.com"); // Placeholder email
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-[70vh] flex flex-col justify-center py-32 z-10" id="contact">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-10 rounded-3xl bg-node-bg/80 border border-n8n-orange/30 backdrop-blur-md relative overflow-hidden"
          >
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-n8n-orange/5 blur-[100px] -z-10" />

            <h2 className="text-4xl font-bold text-white mb-6">Initialize Connection</h2>
            <p className="text-gray-400 mb-10 text-lg">
              Ready to automate a workflow, discuss AI agents, or collaborate on a project?
              My inbox is always open.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button 
                onClick={handleCopyEmail}
                className="flex items-center gap-3 px-8 py-4 rounded-xl bg-n8n-orange text-white font-medium hover:bg-orange-600 transition-all shadow-lg shadow-n8n-orange/20 hover:-translate-y-1 w-full sm:w-auto justify-center"
              >
                {copied ? <CheckCircle2 size={20} /> : <Mail size={20} />}
                {copied ? "Email Copied!" : "Execute Mail Node"}
              </button>

              <div className="flex gap-4">
                <a 
                  href="https://github.com/tharunayon" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-black/40 border border-node-border text-gray-300 hover:text-white hover:border-gray-500 transition-all hover:-translate-y-1"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                </a>
                <a 
                  href="https://www.linkedin.com/in/tharun-sai-14a8b12b7/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-black/40 border border-node-border text-gray-300 hover:text-white hover:border-gray-500 transition-all hover:-translate-y-1"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
              </div>
            </div>
            
            {/* Final output node dot */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-4 h-4 rounded-full bg-n8n-orange border-4 border-node-bg shadow-[0_0_15px_rgba(255,109,90,0.8)]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
