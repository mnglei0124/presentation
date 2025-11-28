"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Code, ArrowRight } from 'lucide-react';

const CurrentProject = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative glass rounded-2xl p-8 md:p-12 overflow-hidden border border-accent/20"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex items-center mb-6">
              <span className="relative flex h-3 w-3 mr-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium text-green-400 tracking-wider uppercase">Active Development</span>
            </div>
            
            <h2 className="text-3xl font-bold mb-6">Current Project</h2>
            
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-3 flex items-center">
                  <Code className="w-5 h-5 mr-2 text-accent" />
                  DDAMOP_00657
                </h3>
                <p className="text-lg text-foreground mb-2">
                  日本マクドナルド（株）_商品訴求_DV360_日次レポート
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  A Level 3 template-creation automation using Python + PowerAutomate + ChatGPT API.
                  Features dynamic template generation, data extraction, and adaptive logic for complex reporting needs.
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {['Python', 'PowerAutomate', 'ChatGPT API', 'Dynamic Templates'].map((tag, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium border border-accent/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="w-full md:w-auto flex flex-col gap-4">
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Progress</span>
                    <span className="text-sm font-bold text-accent">75%</span>
                  </div>
                  <div className="w-full md:w-48 h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '75%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-accent"
                    />
                  </div>
                </div>
                
                <div className="p-4 rounded-lg bg-background/50 border border-border">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Activity className="w-4 h-4 mr-2 text-secondary" />
                    <span>On Track</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CurrentProject;
