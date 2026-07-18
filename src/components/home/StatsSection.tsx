"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function StatsSection() {
  return (
    <section className="py-24 bg-sand-light">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading 
          title="By The Numbers" 
          overline="Stats"
          subtitle="A quick look at my journey and impact."
          align="center"
        />
        
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {stats.map((stat) => (
            <motion.div 
              key={stat.label}
              variants={item}
              className="glass-card-sand p-8 rounded-2xl flex flex-col items-center justify-center text-center h-full"
            >
              <div className="text-4xl md:text-5xl font-bold text-cyprus mb-2">
                <AnimatedCounter value={stat.value} />
                <span className="text-tiffany">{stat.suffix}</span>
              </div>
              <p className="text-darkgray/70 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
