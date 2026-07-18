"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-b from-cyprus to-cyprus-dark relative overflow-hidden">
      {/* Glow Orbs */}
      <motion.div 
        className="absolute top-0 right-0 w-96 h-96 bg-tiffany/20 rounded-full blur-[100px] pointer-events-none"
        animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-96 h-96 bg-tiffany/10 rounded-full blur-[100px] pointer-events-none"
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass max-w-4xl mx-auto rounded-3xl p-12 md:p-20 text-center border border-white/10 shadow-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-sand mb-6">
            Let&apos;s Work Together
          </h2>
          <p className="text-xl text-sand/80 mb-10 max-w-2xl mx-auto font-light">
            Have a project in mind or want to discuss opportunities? I&apos;m always open to talking about product design, new web projects, or creative tech solutions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href="/contact">
              <Button variant="primary" size="lg">
                Start a Project
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="secondary" size="lg">
                View Services
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
