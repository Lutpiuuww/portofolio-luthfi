"use client";

import { motion } from "framer-motion";

const technologies = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "PHP", 
  "Laravel", "MySQL", "MongoDB", "PostgreSQL", "Git", "Docker", 
  "Figma", "Tailwind CSS", "Vue.js", "Express.js"
];

export default function TechStack() {
  return (
    <section className="py-20 overflow-hidden">
      <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
        {technologies.map((tech, index) => (
          <motion.div
            key={tech}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.4, 
              delay: index * 0.05,
              type: "spring",
              stiffness: 100
            }}
            whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(33, 241, 168, 0.4)" }}
            className="px-6 py-3 rounded-full bg-white/50 dark:bg-darkgray/20 backdrop-blur-md border border-darkgray/10 shadow-sm font-medium text-darkgray dark:text-sand cursor-default"
          >
            {tech}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
