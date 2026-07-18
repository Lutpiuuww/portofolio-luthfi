"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '@/lib/data';
import SectionHeading from '@/components/ui/SectionHeading';
import { ProjectCard } from '@/components/projects/ProjectCard';
import PageTransition from '@/components/ui/PageTransition';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <PageTransition>
      <main className="min-h-screen bg-sand">
        {/* Hero Mini-Section */}
        <section className="bg-darkgray py-20 px-6 sm:px-12 md:px-24 rounded-b-[3rem] shadow-2xl relative z-10">
          <div className="max-w-7xl mx-auto flex flex-col items-center">
            <SectionHeading 
              overline="Portfolio" 
              title="My Projects" 
              subtitle="A collection of my recent work, showcasing my skills in full-stack development, creative coding, and modern web design."
              align="center"
              className="mb-0 text-white [&>h2]:text-white [&>p]:text-sand/80" 
            />
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20 px-6 sm:px-12 md:px-24">
          <div className="max-w-7xl mx-auto">
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === category
                      ? 'bg-tiffany text-cyprus shadow-[0_0_15px_rgba(33,241,168,0.4)]'
                      : 'bg-white/50 text-darkgray hover:bg-white/80 border border-darkgray/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Projects Grid */}
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
