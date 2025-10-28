"use client";
import { motion } from "motion/react";
import { Upload, Search, DollarSign, Star } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Post Your Haul",
    description: "List your route, date, and available truck space.",
    color: "#1DC1A8",
  },
  {
    icon: Search,
    title: "Find a Match",
    description: "Search by location and connect instantly.",
    color: "#10B981",
  },
  {
    icon: DollarSign,
    title: "Split Costs",
    description: "Share rental and fuel - save up to 70%.",
    color: "#14B8A6",
  },
  {
    icon: Star,
    title: "Rate & Review",
    description: "Build trust within your campus.",
    color: "#06B6D4",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl mb-4" style={{ fontWeight: 700 }}>
            How It Works
          </h2>
          <p className="text-lg text-[#121212]/70 max-w-2xl mx-auto">
            Four steps to move smarter and save money
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -12, 
                scale: 1.03,
                rotateY: 5,
              }}
              className="bg-white rounded-3xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer"
              style={{ transformStyle: "preserve-3d" }}
            >
              <motion.div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                style={{ backgroundColor: `${step.color}15` }}
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <step.icon className="w-7 h-7" style={{ color: step.color }} />
              </motion.div>
              
              <div className="space-y-2">
                <motion.div 
                  className="text-xs opacity-50" 
                  style={{ fontWeight: 600 }}
                  initial={{ x: -10, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 0.5 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  STEP {index + 1}
                </motion.div>
                <h3 className="text-xl" style={{ fontWeight: 600 }}>
                  {step.title}
                </h3>
                <p className="text-sm text-[#121212]/60">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
