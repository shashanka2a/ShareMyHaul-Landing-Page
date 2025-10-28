"use client";
import { motion } from "motion/react";

export function VisionQuote() {
  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-[#121212] leading-tight"
            style={{ fontWeight: 700 }}
          >
            Every move should be{" "}
            <motion.span 
              className="text-[#1DC1A8]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.1, display: "inline-block" }}
            >
              shared
            </motion.span>
            ,{" "}
            <motion.span 
              className="text-[#1DC1A8]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.1, display: "inline-block" }}
            >
              smart
            </motion.span>
            , and{" "}
            <motion.span 
              className="text-[#1DC1A8]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.1, display: "inline-block" }}
            >
              sustainable
            </motion.span>
            .
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
