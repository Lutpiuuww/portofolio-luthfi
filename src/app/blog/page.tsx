"use client";

import { useState, useEffect } from "react";
import { blogPosts } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import PageTransition from "@/components/ui/PageTransition";
import BlogCard from "@/components/blog/BlogCard";
import { AnimatePresence, motion } from "framer-motion";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  useEffect(() => {
    document.title = "Blog | Luthfi Fadil";
  }, []);

  const categories = ["All", ...Array.from(new Set(blogPosts.map(post => post.category)))];

  const filteredPosts = activeCategory === "All"
    ? blogPosts
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <main className="min-h-screen pt-32 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
      <PageTransition>
        <SectionHeading overline="Blog" title="Thoughts & Insights" />

        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-cyprus text-white shadow-lg"
                  : "bg-white/50 dark:bg-darkgray/10 text-darkgray/70 hover:bg-white dark:hover:bg-darkgray/30 border border-darkgray/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <BlogCard post={post} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </PageTransition>
    </main>
  );
}
