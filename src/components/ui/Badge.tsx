"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "tiffany" | "cyprus";
}

export default function Badge({ children, className, variant = "default" }: BadgeProps) {
  const variants = {
    default: "bg-white/20 text-darkgray border-white/40",
    tiffany: "bg-tiffany/20 text-tiffany border-tiffany/40",
    cyprus: "bg-cyprus/20 text-cyprus border-cyprus/40 dark:text-sand dark:border-sand/40",
  };

  return (
    <motion.span
      whileHover={{ scale: 1.05, boxShadow: "0 0 10px rgba(33,241,168,0.5)" }}
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium backdrop-blur-md border transition-colors",
        variants[variant],
        className
      )}
    >
      {children}
    </motion.span>
  );
}
