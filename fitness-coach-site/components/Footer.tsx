"use client";

import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 border-t border-foreground/10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="max-w-6xl mx-auto"
      >
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-golden">
              West Coast Manny
            </h3>
            <p className="text-foreground/70">
              Transforming busy professionals through proven fitness systems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#book-call"
                  className="text-foreground/70 hover:text-golden transition-colors"
                >
                  Book a Call
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-foreground/70 hover:text-golden transition-colors"
                >
                  Success Stories
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-foreground/70 hover:text-golden transition-colors"
                >
                  Free Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/70 hover:text-golden transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@westcoastmanny.com"
                  className="text-foreground/70 hover:text-golden transition-colors"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-foreground/10 text-center text-foreground/60 text-sm">
          <p>
            © {currentYear} West Coast Manny. All rights reserved.
          </p>
          <div className="mt-2 space-x-4">
            <a href="#" className="hover:text-golden transition-colors">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="#" className="hover:text-golden transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
