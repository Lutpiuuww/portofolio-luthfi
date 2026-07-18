"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  icon?: React.ReactNode;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  icon,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-tiffany text-darkgray font-medium shadow-[0_0_15px_rgba(33,241,168,0.4)] hover:shadow-[0_0_25px_rgba(33,241,168,0.7)] transition-all",
    secondary:
      "bg-transparent border-2 border-tiffany text-tiffany hover:bg-tiffany hover:text-darkgray transition-all shadow-[0_0_10px_rgba(33,241,168,0.2)]",
    ghost:
      "bg-transparent text-cyprus hover:text-tiffany hover:underline underline-offset-4 transition-all",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const buttonClasses = cn(
    "inline-flex items-center justify-center gap-2 rounded-full",
    variants[variant],
    sizes[size],
    className
  );

  const inner = (
    <>
      {children}
      {icon && <span>{icon}</span>}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={buttonClasses}>
        {inner}
      </Link>
    );
  }
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      className={buttonClasses}
      {...(props as any)}
    >
      {inner}
    </motion.button>
  );
}
