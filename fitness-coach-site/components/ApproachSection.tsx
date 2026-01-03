"use client";

import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/animations";

const approaches = [
  {
    title: "Personalized Programming",
    description:
      "No cookie-cutter workouts. Every program is tailored to your schedule, equipment, and goals.",
    icon: "📋",
  },
  {
    title: "Minimal Equipment",
    description:
      "Get shredded with just dumbbells and bodyweight. No fancy gym required.",
    icon: "💪",
  },
  {
    title: "Time-Efficient",
    description:
      "45-minute workouts, 4x per week. Designed for busy professionals who can't spend hours in the gym.",
    icon: "⏱️",
  },
  {
    title: "Nutrition Made Simple",
    description:
      "Easy-to-follow meal plans that fit your lifestyle. No extreme diets or meal prep marathons.",
    icon: "🍽️",
  },
  {
    title: "Weekly Check-ins",
    description:
      "Stay on track with regular accountability and coaching adjustments based on your progress.",
    icon: "📊",
  },
  {
    title: "24/7 Support",
    description:
      "Direct access to your coach via messaging. Get answers when you need them.",
    icon: "💬",
  },
];

export default function ApproachSection() {
  return (
    <section className="py-20 px-4">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="max-w-6xl mx-auto"
      >
        {/* Section Header */}
        <motion.div variants={fadeIn} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            How The <span className="text-golden">Culture</span> Works
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            A proven system designed for busy professionals who refuse to settle
            for mediocre results
          </p>
        </motion.div>

        {/* Approach Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {approaches.map((approach, index) => (
            <motion.div
              key={index}
              variants={fadeIn}
              className="bg-dark-card rounded-xl p-6 border border-foreground/10 hover:border-golden/30 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{approach.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-golden">
                {approach.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed">
                {approach.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div variants={fadeIn} className="text-center mt-16">
          <p className="text-xl mb-4">
            Ready to experience the difference?
          </p>
          <a
            href="#book-call"
            className="text-golden hover:text-golden/80 font-bold underline"
          >
            Book your free culture call →
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
