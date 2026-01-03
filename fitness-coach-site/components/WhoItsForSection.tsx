"use client";

import { motion } from "framer-motion";
import Button from "./Button";
import { fadeIn, staggerContainer } from "@/lib/animations";

export default function WhoItsForSection() {
  return (
    <section className="py-20 px-4 bg-dark-card/30">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="max-w-6xl mx-auto"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Who It's For */}
          <motion.div variants={fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              This Is <span className="text-golden">Perfect</span> For You If...
            </h2>
            <ul className="space-y-4">
              {[
                "You're a busy professional with limited time for the gym",
                "You've tried programs before but couldn't stick with them",
                "You want visible results without sacrificing your career",
                "You're tired of complicated meal plans and impossible routines",
                "You need accountability to stay consistent",
                "You're ready to invest in yourself and your health",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-golden flex-shrink-0 mt-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-foreground/90 text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column - Who It's NOT For */}
          <motion.div variants={fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              This Is <span className="text-cyan">NOT</span> For You If...
            </h2>
            <ul className="space-y-4">
              {[
                "You're looking for a magic pill or quick fix",
                "You're not willing to put in the work",
                "You expect results without following the program",
                "You're not ready to make your health a priority",
                "You want to keep making excuses",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-cyan flex-shrink-0 mt-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-foreground/90 text-lg">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 p-6 bg-cyan/10 border border-cyan/30 rounded-xl">
              <p className="text-foreground/80">
                <strong className="text-cyan">Real talk:</strong> This program
                requires commitment. If you're not ready to show up for
                yourself, save us both the time.
              </p>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div variants={fadeIn} className="text-center mt-16">
          <p className="text-xl mb-6">
            If you're serious about transformation, let's talk.
          </p>
          <Button variant="golden" size="lg" href="#book-call">
            Book Your Free Culture Call
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
