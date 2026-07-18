"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import GithubIcon from "@/components/ui/GithubIcon";

export default function BioSection() {
  return (
    <section className="w-full bg-darkgray text-sand py-20 px-6 rounded-3xl overflow-hidden relative mb-20">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="w-full max-w-sm aspect-[4/5] rounded-3xl bg-gradient-to-br from-cyprus/30 to-tiffany/30 backdrop-blur-xl border border-white/10 flex items-center justify-center shadow-2xl relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-darkgray/80 to-transparent z-10"></div>
            <span className="text-8xl font-bold bg-gradient-to-br from-white to-white/50 bg-clip-text text-transparent drop-shadow-lg z-20">
              {personalInfo.initials}
            </span>
            <div className="absolute bottom-6 left-6 z-20 flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                {personalInfo.available && (
                  <>
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tiffany opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-tiffany"></span>
                  </>
                )}
              </span>
              <span className="text-sm font-medium text-white/90">Available for work</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-7 space-y-6"
        >
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-2 tracking-tight">
              {personalInfo.name}
            </h1>
            <h2 className="text-2xl text-tiffany font-medium">
              {personalInfo.role}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-sand/60">
            <MapPin size={18} />
            <span>{personalInfo.location}</span>
          </div>

          <div className="text-lg text-sand/80 leading-relaxed space-y-4">
            <p>{personalInfo.bio}</p>
            <p>{personalInfo.longBio}</p>
          </div>

          <div className="flex flex-wrap gap-4 pt-6">
            <Link 
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 transition-all backdrop-blur-md border border-white/10 text-sand hover:text-tiffany"
            >
              <GithubIcon size={20} />
              <span>GitHub</span>
            </Link>
            <Link 
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-tiffany text-darkgray hover:bg-tiffany/80 transition-all font-medium"
            >
              <Mail size={20} />
              <span>Contact Me</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
