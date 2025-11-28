"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap } from 'lucide-react';

const highComplexityReports = [
  'DDAMOP_00324｜グルコサミン',
  'DDAMOP_00325｜ロコモア',
  'DDAMOP_00326｜ボディサポ',
  'DDAMOP_00328｜DHA・セサミン',
  'DDAMOP_00329｜セサミンバイタル',
  'DDAMOP_00330｜オメガエイド',
  'DDAMOP_00751｜セサミンEX',
  'DDAMOP_01248｜ピントW',
];

const HighComplexityAutomation = () => {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background pointer-events-none" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-6">
            <Zap className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">High-Complexity Automation</h2>
          <p className="text-xl text-primary font-medium">The "Unsolvable 8"</p>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            These eight reports required advanced algorithmic logic and custom Python workflows to solve complex business requirements.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highComplexityReports.map((report, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-xl border border-primary/20 hover:border-primary/60 hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.3)] transition-all duration-300 group"
            >
              <Cpu className="w-8 h-8 text-muted-foreground group-hover:text-primary mb-4 transition-colors" />
              <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {report.split('｜')[1] || report}
              </p>
              <p className="text-xs text-muted-foreground mt-2 font-mono opacity-60">
                {report.split('｜')[0]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HighComplexityAutomation;
