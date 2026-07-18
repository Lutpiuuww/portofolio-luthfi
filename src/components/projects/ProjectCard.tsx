"use client";

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import GithubIcon from '@/components/ui/GithubIcon';
import Link from 'next/link';
import type { Project } from '@/lib/data';
import Badge from '@/components/ui/Badge';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Link href={`/projects/${project.id}`} className="block h-full" style={{ perspective: 1000 }}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative h-full flex flex-col overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/20 transition-all duration-300 hover:border-tiffany hover:shadow-[0_0_30px_rgba(33,241,168,0.2)] bg-cyprus/20"
        whileHover={{ y: -8 }}
      >
        {/* Image Area */}
        <div style={{ transform: "translateZ(30px)" }} className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-cyprus to-tiffany opacity-80 mix-blend-overlay">
          <div className="absolute top-4 right-4 z-10">
            <Badge variant="tiffany">{project.category}</Badge>
          </div>
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-cyprus/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
            <span className="px-6 py-2 rounded-full bg-tiffany text-cyprus font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              View Details
            </span>
          </div>
        </div>

        {/* Content Area */}
        <div style={{ transform: "translateZ(20px)" }} className="p-6 flex flex-col flex-grow bg-darkgray/90">
          <h3 className="text-xl font-bold text-sand mb-2">{project.title}</h3>
          <p className="text-sand/70 text-sm line-clamp-2 mb-4 flex-grow">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="default" className="text-xs py-0.5 px-2">
                {tag}
              </Badge>
            ))}
            {project.tags.length > 3 && (
              <Badge variant="default" className="text-xs py-0.5 px-2">
                +{project.tags.length - 3}
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/10">
            {project.github && (
              <div className="flex items-center gap-2 text-sand/60 hover:text-tiffany transition-colors">
                <GithubIcon size={18} />
                <span className="text-sm font-medium">Code</span>
              </div>
            )}
            {project.liveUrl && project.liveUrl !== '#' && (
              <div className="flex items-center gap-2 text-sand/60 hover:text-tiffany transition-colors ml-auto">
                <ExternalLink size={18} />
                <span className="text-sm font-medium">Demo</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
