"use client";

import { motion } from "framer-motion";
import Button from "./Button";
import { fadeIn, pulsatingGlow } from "@/lib/animations";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 text-center">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="max-w-4xl mx-auto"
      >
        {/* Dumbbell Icon with Pulsating Glow */}
        <motion.div
          animate={pulsatingGlow.animate}
          transition={pulsatingGlow.transition}
          className="mb-8 inline-block"
        >
          <svg
            width="60"
            height="60"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-golden"
          >
            <path
              d="M20.5 8.5V15.5M3.5 8.5V15.5M6.5 6.5V17.5M17.5 6.5V17.5M3.5 12H6.5M17.5 12H20.5M6.5 12H17.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="3.5" cy="8.5" r="1.5" fill="currentColor" />
            <circle cx="3.5" cy="15.5" r="1.5" fill="currentColor" />
            <circle cx="20.5" cy="8.5" r="1.5" fill="currentColor" />
            <circle cx="20.5" cy="15.5" r="1.5" fill="currentColor" />
          </svg>
        </motion.div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          More Busy People Are{" "}
          <span className="text-golden">Revealing</span> The Proven Blueprint
          For{" "}
          <span className="text-golden">
            Fast, Visible Shredding Without Full Gym Access
          </span>{" "}
          ...And Breaking Free From Stagnant Workouts...
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-3xl mx-auto">
          Discover the exact training system that transforms your physique in
          weeks, not months - even with limited equipment and a packed schedule.
        </p>

        {/* CTA Button */}
        <Button
          variant="golden"
          size="lg"
          href="#book-call"
          className="uppercase tracking-wide"
        >
          Book Your Culture Call Now - Click Here
        </Button>

        {/* Social Proof Badge */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-sm text-foreground/60"
        >
          ✓ Trusted by 1,000+ busy professionals
        </motion.p>
      </motion.div>
    </section>
  );
}
