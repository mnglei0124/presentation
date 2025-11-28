"use client";

import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[60vh] px-4 text-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-4xl"
      >
        <h1 className="text-5xl md:text-5xl font-bold mb-6 tracking-tight">
          Automation <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Portfolio</span> & Work Schedule
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          A showcase of my automated reporting workflow and my ongoing engineering tasks.
        </p>
      </motion.div>
    </section>
  );
};

export default Hero;
