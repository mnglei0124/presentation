"use client";

import React from 'react';
import { motion } from 'framer-motion';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const scheduleData = [
  { day: 'Mon', blocks: [{ start: 7, end: 9, label: 'Monitoring' }] },
  { day: 'Tue', blocks: [{ start: 7, end: 9, label: 'Monitoring' }] },
  { day: 'Wed', blocks: [{ start: 7, end: 12, label: 'Monitoring and Automation' }, { start: 16, end: 20, label: 'Automation' }] },
  { day: 'Thu', blocks: [{ start: 7, end: 15, label: 'Monitoring and Automation' }, { start: 18, end: 20, label: 'Automation' }] },
  { day: 'Fri', blocks: [{ start: 7, end: 16, label: 'Course, Automation, Monitoring, Meetings' }] },
  { day: 'Sat', blocks: [{ start: 7, end: 16, label: 'Automation' }] },
  { day: 'Sun', blocks: [{ start: 7, end: 16, label: 'Automation' }] },
];

const WeeklySchedule = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Weekly Schedule</h2>
          <p className="text-muted-foreground">Visualizing availability and focus blocks</p>
        </motion.div>
        
        <div className="glass rounded-2xl p-6 md:p-8 overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Header */}
            <div className="grid grid-cols-7 gap-4 mb-6">
              {days.map((day) => (
                <div key={day} className="text-center font-semibold text-muted-foreground uppercase tracking-wider text-sm">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-4 h-[400px] relative">
              {/* Time Grid Lines (Optional visual aid) */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-full h-px bg-foreground" />
                ))}
              </div>

              {scheduleData.map((dayData, index) => (
                <div key={index} className="relative h-full bg-muted/10 rounded-lg overflow-hidden">
                  {dayData.blocks.map((block, i) => {
                    // Simple calculation for height/position based on 7am-10pm range (15 hours)
                    // 7am = 0%, 22pm = 100%
                    const startPercent = ((block.start - 7) / 15) * 100;
                    const duration = block.end - block.start;
                    const heightPercent = (duration / 15) * 100;
                    
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scaleY: 0 }}
                        whileInView={{ opacity: 1, scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + i * 0.05, duration: 0.5 }}
                        className="absolute w-full px-1"
                        style={{ 
                          top: `${Math.max(0, startPercent)}%`, 
                          height: `${Math.min(100, heightPercent)}%` 
                        }}
                      >
                        <div className="w-full h-full bg-primary/20 border border-primary/50 rounded-md flex flex-col items-center justify-center text-xs text-center hover:bg-primary/30 transition-colors cursor-default group">
                          <span className="font-bold text-primary group-hover:text-white transition-colors">{block.label}</span>
                          <span className="text-[10px] text-muted-foreground group-hover:text-white/80 transition-colors">
                            {block.start}:00 - {block.end}:00
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeeklySchedule;
