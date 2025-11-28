"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Brain, Code2, Layers } from 'lucide-react';

const FurtherGoals = () => {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-background via-accent/5 to-background pointer-events-none" />
      <div className="absolute -right-20 top-40 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Future Goals & Roadmap</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Expanding capabilities in automation engineering and complex system architecture.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass p-8 rounded-2xl border border-border/50 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Brain className="w-32 h-32" />
            </div>
            
            <div className="relative z-10">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                <Rocket className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Advanced Automation</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                My primary objective is to master advanced automation techniques and technologies. 
                I aim to move beyond standard scripting to build intelligent, adaptive systems that can handle 
                high-complexity tasks and dynamic reporting requirements.
              </p>
              <ul className="space-y-3">
                {['Machine Learning Integration', 'Complex Workflow Orchestration', 'Scalable Architecture'].map((item, i) => (
                  <li key={i} className="flex items-center text-sm text-foreground/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass p-8 rounded-2xl border border-border/50 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Layers className="w-32 h-32" />
            </div>

            <div className="relative z-10">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-6">
                <Code2 className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Technical Mastery</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I am dedicated to deepening my understanding of the underlying technologies that power modern automation.
                This involves exploring new frameworks, optimizing performance, and implementing robust error handling patterns.
              </p>
              <ul className="space-y-3">
                {['Python & Node.js Advanced Patterns', 'API Development & Integration', 'Cloud Infrastructure (AWS/GCP)'].map((item, i) => (
                  <li key={i} className="flex items-center text-sm text-foreground/80">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FurtherGoals;
