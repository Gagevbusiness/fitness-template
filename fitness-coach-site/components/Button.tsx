"use client";

import { motion } from "framer-motion";
import { glowLoopSmooth, cyanButtonGlow, scaleOnHover } from "@/lib/animations";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "golden" | "cyan";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  href?: string;
  className?: string;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "golden",
  size = "md",
  onClick,
  href,
  className = "",
  fullWidth = false,
}: ButtonProps) {
  const baseClasses =
    "font-bold rounded-lg transition-all duration-300 cursor-pointer inline-block text-center";

  const sizeClasses = {
    sm: "px-6 py-2 text-sm",
    md: "px-8 py-3 text-base",
    lg: "px-10 py-4 text-lg",
  };

  const variantClasses = {
    golden: "bg-golden text-black hover:bg-golden/90",
    cyan: "bg-cyan text-black hover:bg-cyan/90",
  };

  const widthClass = fullWidth ? "w-full" : "";

  const animation = variant === "golden" ? glowLoopSmooth : cyanButtonGlow;

  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${widthClass} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClasses}
        animate={animation.animate}
        transition={animation.transition}
        {...scaleOnHover}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={combinedClasses}
      animate={animation.animate}
      transition={animation.transition}
      {...scaleOnHover}
    >
      {children}
    </motion.button>
  );
}
