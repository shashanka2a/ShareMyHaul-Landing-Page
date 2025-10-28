"use client";
import { motion } from "motion/react";
import { Shield, Mail } from "lucide-react";

export function SafetyBlock() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#1DC1A8]/5 to-[#1DC1A8]/10 rounded-3xl p-12 border-2 border-[#1DC1A8]/20 text-center"
        >
          <div className="flex justify-center gap-6 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.2, rotate: 5 }}
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{ 
                y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                hover: { type: "spring", stiffness: 300 }
              }}
            >
              <Shield className="w-16 h-16 text-[#1DC1A8]" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.2, rotate: -5 }}
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{ 
                y: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                hover: { type: "spring", stiffness: 300 }
              }}
            >
              <Mail className="w-16 h-16 text-[#1DC1A8]" />
            </motion.div>
          </div>
          
          <h2 className="text-3xl lg:text-4xl mb-4" style={{ fontWeight: 700 }}>
            Safe, Smart, Student-Verified
          </h2>
          
          <p className="text-lg text-[#121212]/70 max-w-2xl mx-auto">
            Only verified .edu students. No strangers, just campus community.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
