"use client";

import { motion } from "framer-motion";
import Button from "./Button";
import { fadeIn, staggerContainer } from "@/lib/animations";

export default function PricingSection() {
  return (
    <section className="py-20 px-4" id="book-call">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="max-w-4xl mx-auto"
      >
        {/* Section Header */}
        <motion.div variants={fadeIn} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-golden">Start Your</span> Transformation
            Today
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Book your culture call now to see if you're a fit for the program
          </p>
        </motion.div>

        {/* Pricing Card */}
        <motion.div
          variants={fadeIn}
          className="bg-dark-card rounded-2xl p-8 md:p-12 border-2 border-golden/30 relative overflow-hidden"
        >
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-golden/5 to-transparent pointer-events-none" />

          {/* Content */}
          <div className="relative z-10">
            {/* Badge */}
            <div className="inline-block bg-golden text-black font-bold px-4 py-2 rounded-full mb-6 text-sm">
              PHASE 1: CLEAR BLUEPRINT
            </div>

            {/* Phase Details */}
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              The Culture Call
            </h3>
            <p className="text-foreground/80 mb-8 text-lg">
              A 30-minute strategy session where we'll:
            </p>

            {/* Benefits List */}
            <ul className="space-y-4 mb-10">
              {[
                "Analyze your current situation and goals",
                "Identify the exact blockers holding you back",
                "Create a personalized roadmap for your transformation",
                "Determine if you're a good fit for the program",
              ].map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-golden flex-shrink-0 mt-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-foreground/90">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Price */}
            <div className="mb-8 text-center">
              <div className="text-5xl md:text-6xl font-bold mb-2">
                <span className="text-golden">FREE</span>
              </div>
              <p className="text-foreground/60">
                Limited slots available each week
              </p>
            </div>

            {/* CTA */}
            <Button
              variant="golden"
              size="lg"
              fullWidth
              className="uppercase tracking-wide"
            >
              Book Your Culture Call Now
            </Button>

            {/* Guarantee */}
            <p className="text-center mt-6 text-sm text-foreground/60">
              ✓ No commitment required • ✓ 100% free consultation
            </p>
          </div>
        </motion.div>

        {/* Secondary CTA */}
        <motion.div variants={fadeIn} className="text-center mt-12">
          <p className="text-foreground/70 mb-4">
            Not ready to book? Learn more about the approach
          </p>
          <Button variant="cyan" size="md">
            Download Free Guide
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
