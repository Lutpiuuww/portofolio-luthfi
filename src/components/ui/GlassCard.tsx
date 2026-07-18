"use client";

import { cn } from "@/lib/utils";
import { HTMLMotionProps, motion } from "framer-motion";
import React from "react";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  variant?: "default" | "dark" | "tiffany";
  hover?: boolean;
}

export function GlassCard({
  children,
  className,
  variant = "default",
  hover = false,
  ...props
}: GlassCardProps) {
  const variants = {
    default: "bg-sand/80 backdrop-blur-xl border border-white/20 shadow-lg text-darkgray",
    dark: "bg-cyprus/20 backdrop-blur-xl border border-white/10 shadow-xl text-sand",
    tiffany: "bg-tiffany/10 backdrop-blur-xl border border-tiffany/30 shadow-xl text-cyprus",
  };

  return (
    <motion.div
      className={cn("rounded-2xl p-6", variants[variant], className)}
      whileHover={hover ? { scale: 1.02, y: -5 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
