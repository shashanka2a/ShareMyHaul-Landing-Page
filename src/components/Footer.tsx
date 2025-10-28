"use client";
import { motion } from "motion/react";
import { Shield, Mail, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#121212] text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Logo & Tagline */}
          <div className="space-y-4">
            <h3 className="text-2xl" style={{ fontWeight: 700 }}>
              ShareMyHaul
            </h3>
            <p className="text-white/60">
              Carpool for Cargo - Made for Students
            </p>
            <div className="flex items-center gap-2 bg-[#1DC1A8]/20 border border-[#1DC1A8]/40 rounded-xl px-4 py-2 inline-flex">
              <Shield className="w-4 h-4 text-[#1DC1A8]" />
              <span className="text-sm text-[#1DC1A8]">.edu verified platform</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg" style={{ fontWeight: 600 }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#how-it-works" className="text-white/60 hover:text-[#1DC1A8] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-[#1DC1A8] transition-colors">
                  Safety Guidelines
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-[#1DC1A8] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-white/60 hover:text-[#1DC1A8] transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div className="space-y-4">
            <h4 className="text-lg" style={{ fontWeight: 600 }}>
              Connect With Us
            </h4>
            <div className="flex gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, y: -4, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-[#1DC1A8] transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, y: -4, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-[#1DC1A8] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, y: -4, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-[#1DC1A8] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="mailto:hello@sharemyhaul.com"
                whileHover={{ scale: 1.2, y: -4, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-[#1DC1A8] transition-colors"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>&copy; 2025 ShareMyHaul. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#1DC1A8] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#1DC1A8] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
