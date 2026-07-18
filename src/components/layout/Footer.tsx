"use client";

import Link from "next/link";
import { personalInfo, navLinks } from "@/lib/data";
import { Mail, Phone, Heart, ArrowUpRight } from "lucide-react";
import GithubIcon from "@/components/ui/GithubIcon";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-darkgray text-sand pt-20 pb-10 relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-tiffany/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-tiffany flex items-center justify-center text-darkgray font-bold text-xl">
                LF
              </div>
              <span className="font-bold text-2xl text-tiffany">Luthfi Fadil</span>
            </Link>
            <p className="text-sand/70 max-w-sm mb-6">
              {personalInfo?.bio || "A passionate frontend developer crafting premium digital experiences with Next.js and Tailwind CSS."}
            </p>
            <div className="flex gap-4">
              <motion.a
                whileHover={{ y: -3, color: "#21F1A8" }}
                href="https://github.com/Lutpiuuww"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-tiffany/50 transition-colors"
              >
                <GithubIcon size={18} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, color: "#21F1A8" }}
                href={`mailto:${personalInfo?.email || "luthfi@example.com"}`}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-tiffany/50 transition-colors"
              >
                <Mail size={18} />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, color: "#21F1A8" }}
                href={`tel:${personalInfo?.phone || "+628123456789"}`}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-tiffany/50 transition-colors"
              >
                <Phone size={18} />
              </motion.a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sand/70 hover:text-tiffany transition-colors flex items-center group"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight size={14} className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="h-px w-full bg-white/10 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-sand/50">
          <p>© {new Date().getFullYear()} Muhammad Luthfi Fadil. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart size={14} className="text-tiffany" /> using Next.js & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
