/**
 * Animation utilities for Framer Motion
 * Recreates animations from Framer overrides
 */

import { Variants, Transition } from "framer-motion";

/**
 * GlowLoopSmooth - Smooth golden glow animation for primary CTAs
 * Creates a pulsating shadow effect that loops infinitely
 */
export const glowLoopSmooth = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(227, 185, 45, 0.3), 0 0 40px rgba(227, 185, 45, 0.2)",
      "0 0 40px rgba(227, 185, 45, 0.6), 0 0 80px rgba(227, 185, 45, 0.4)",
      "0 0 20px rgba(227, 185, 45, 0.3), 0 0 40px rgba(227, 185, 45, 0.2)",
    ],
  },
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut" as const,
  } as Transition,
};

/**
 * CyanButtonGlow - Breathing glow effect for cyan accent buttons
 * Subtle pulsing animation for secondary CTAs
 */
export const cyanButtonGlow = {
  animate: {
    boxShadow: [
      "0 0 15px rgba(0, 217, 255, 0.3), 0 0 30px rgba(0, 217, 255, 0.2)",
      "0 0 30px rgba(0, 217, 255, 0.5), 0 0 60px rgba(0, 217, 255, 0.3)",
      "0 0 15px rgba(0, 217, 255, 0.3), 0 0 30px rgba(0, 217, 255, 0.2)",
    ],
  },
  transition: {
    duration: 2.5,
    repeat: Infinity,
    ease: "easeInOut" as const,
  } as Transition,
};

/**
 * FadePulse - Gentle opacity pulse for subtle elements
 * Used for decorative elements and backgrounds
 */
export const fadePulse = {
  animate: {
    opacity: [0.4, 0.7, 0.4],
  },
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut" as const,
  } as Transition,
};

/**
 * PulsatingGlow - Icon glow animation for dumbbell and other icons
 * Creates a more pronounced pulsating effect
 */
export const pulsatingGlow = {
  animate: {
    filter: [
      "drop-shadow(0 0 8px rgba(227, 185, 45, 0.4))",
      "drop-shadow(0 0 20px rgba(227, 185, 45, 0.8))",
      "drop-shadow(0 0 8px rgba(227, 185, 45, 0.4))",
    ],
    scale: [1, 1.05, 1],
  },
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut" as const,
  } as Transition,
};

/**
 * Fade in animation for page content
 */
export const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

/**
 * Stagger children animation
 */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

/**
 * Scale on hover for interactive elements
 */
export const scaleOnHover = {
  whileHover: {
    scale: 1.02,
    transition: {
      duration: 0.2,
      ease: "easeInOut" as const,
    },
  },
  whileTap: {
    scale: 0.98,
  },
};
