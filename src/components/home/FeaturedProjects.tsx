"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function FeaturedProjects() {
  const featuredProjects = projects.filter(p => p.featured);

  return (
    <section className="py-24 bg-darkgray">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading 
          title="Featured Projects" 
          overline="Portfolio"
          align="left"
        />
        
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16"
        >
          {featuredProjects.map((project) => (
            <motion.div 
              key={project.id}
              variants={item}
              className="group glass-card rounded-2xl overflow-hidden flex flex-col border border-white/5"
            >
              <div className="relative h-64 w-full bg-gradient-to-br from-cyprus to-tiffany/20 overflow-hidden">
                {/* Project Image Placeholder / Container */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-darkgray/80 z-10 backdrop-blur-sm">
                  <Link href={`/projects/${project.id}`}>
                    <span className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-tiffany text-darkgray font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      View Project
                    </span>
                  </Link>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-sand mb-3 group-hover:text-tiffany transition-colors">
                  {project.title}
                </h3>
                <p className="text-sand/70 mb-6 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.slice(0, 4).map((tech, idx) => (
                    <Badge key={idx} variant="tiffany">
                      {tech}
                    </Badge>
                  ))}
                  {project.tags.length > 4 && (
                    <Badge variant="tiffany">
                      +{project.tags.length - 4}
                    </Badge>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <Link href="/projects">
            <Button variant="secondary" size="lg">
              View All Projects
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
