"use client";

import { BlogPost } from "@/lib/data";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

export default function BlogCard({ post, index }: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Link href={"/blog/" + post.slug} className="block h-full group">
        <div className="h-full flex flex-col p-6 rounded-3xl bg-white/40 dark:bg-darkgray/10 backdrop-blur-xl border border-darkgray/10 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-tiffany/10 relative overflow-hidden">
          
          {/* Cover Image Area */}
          <div className="w-full h-48 rounded-2xl mb-6 overflow-hidden relative bg-gradient-to-br from-cyprus/80 to-darkgray flex items-center justify-center">
            {/* If you have real images, use next/image here */}
            <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-bold bg-tiffany text-darkgray">
              {post.category}
            </div>
            
            <div className="absolute inset-0 bg-darkgray/20 group-hover:bg-transparent transition-colors duration-300"></div>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-darkgray/60 dark:text-sand/60 mb-4">
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              {post.readTime}
            </span>
          </div>

          <h3 className="text-xl font-bold text-darkgray dark:text-sand mb-3 group-hover:text-cyprus transition-colors line-clamp-2">
            {post.title}
          </h3>

          <p className="text-sm text-darkgray/70 dark:text-sand/70 mb-6 line-clamp-3 flex-grow">
            {post.excerpt}
          </p>

          <div className="mt-auto pt-4 border-t border-darkgray/10 flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {post.tags.slice(0, 2).map(tag => (
                <span key={tag} className="px-2 py-1 rounded-md text-[10px] font-medium bg-darkgray/5 dark:bg-white/5 text-darkgray/80 dark:text-sand/80">
                  {tag}
                </span>
              ))}
              {post.tags.length > 2 && (
                <span className="px-2 py-1 rounded-md text-[10px] font-medium bg-darkgray/5 dark:bg-white/5 text-darkgray/80 dark:text-sand/80">
                  +{post.tags.length - 2}
                </span>
              )}
            </div>
            
            <div className="w-8 h-8 rounded-full bg-cyprus/10 flex items-center justify-center text-cyprus group-hover:bg-tiffany group-hover:text-darkgray transition-colors">
              <ArrowRight size={16} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
