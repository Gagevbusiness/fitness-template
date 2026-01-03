"use client";

import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/animations";
import Image from "next/image";

export default function TransformationSection() {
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
            <span className="text-golden">Real Results</span> From Real People
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            These transformations happened in just 8-12 weeks with our proven
            system
          </p>
        </motion.div>

        {/* Before/After Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Transformation Card 1 */}
          <motion.div
            variants={fadeIn}
            className="bg-dark-card rounded-xl p-6 border border-golden/20"
          >
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-foreground/60 mb-2 text-center">
                  BEFORE
                </p>
                <div className="aspect-[3/4] bg-foreground/10 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-foreground/40">
                    [Before Photo]
                  </div>
                </div>
              </div>
              <div>
                <p className="text-sm text-cyan mb-2 text-center">AFTER</p>
                <div className="aspect-[3/4] bg-foreground/10 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-foreground/40">
                    [After Photo]
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-xl">John D.</h3>
              <p className="text-foreground/70">
                "Lost 25 lbs and gained visible abs in 10 weeks while working
                60-hour weeks"
              </p>
            </div>
          </motion.div>

          {/* Transformation Card 2 */}
          <motion.div
            variants={fadeIn}
            className="bg-dark-card rounded-xl p-6 border border-golden/20"
          >
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-foreground/60 mb-2 text-center">
                  BEFORE
                </p>
                <div className="aspect-[3/4] bg-foreground/10 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-foreground/40">
                    [Before Photo]
                  </div>
                </div>
              </div>
              <div>
                <p className="text-sm text-cyan mb-2 text-center">AFTER</p>
                <div className="aspect-[3/4] bg-foreground/10 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-foreground/40">
                    [After Photo]
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-xl">Mike S.</h3>
              <p className="text-foreground/70">
                "Dropped 3 pant sizes and built lean muscle with just
                dumbbells"
              </p>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          variants={fadeIn}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { number: "1000+", label: "Transformations" },
            { number: "8-12", label: "Week Programs" },
            { number: "95%", label: "Success Rate" },
            { number: "24/7", label: "Support" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-golden mb-2">
                {stat.number}
              </div>
              <div className="text-foreground/70">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
