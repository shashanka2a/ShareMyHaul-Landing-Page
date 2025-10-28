import { motion } from "motion/react";
import { DollarSign, Leaf, Shield } from "lucide-react";

const benefits = [
  {
    icon: DollarSign,
    title: "Save Money",
    description: "Split rental and fuel costs - save up to 70% on your move.",
  },
  {
    icon: Leaf,
    title: "Go Green",
    description: "Maximize truck capacity and reduce empty trips.",
  },
  {
    icon: Shield,
    title: "Stay Safe",
    description: "Only verified .edu students from your campus.",
  },
];

export function WhyItMatters() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Gradient Background */}
      <motion.div 
        className="absolute inset-0 mint-gradient opacity-20"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          backgroundSize: "200% 200%",
        }}
      />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl mb-4" style={{ fontWeight: 700 }}>
            Why It Matters
          </h2>
          <p className="text-lg text-[#121212]/70 max-w-2xl mx-auto">
            Move affordably without harming the planet
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ 
                y: -12,
                scale: 1.05,
                rotateZ: index === 1 ? 2 : -2,
              }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center group cursor-pointer"
            >
              <motion.div
                whileHover={{ 
                  rotate: 360,
                  scale: 1.1,
                }}
                transition={{ duration: 0.6, type: "spring" }}
                className="w-16 h-16 mx-auto bg-gradient-to-br from-[#1DC1A8] to-[#16B39A] rounded-2xl flex items-center justify-center mb-5 shadow-lg group-hover:shadow-xl"
                animate={{
                  boxShadow: [
                    "0 4px 6px rgba(29, 193, 168, 0.1)",
                    "0 8px 12px rgba(29, 193, 168, 0.2)",
                    "0 4px 6px rgba(29, 193, 168, 0.1)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <benefit.icon className="w-8 h-8 text-white" />
              </motion.div>
              
              <h3 className="text-xl mb-3" style={{ fontWeight: 600 }}>
                {benefit.title}
              </h3>
              <motion.p 
                className="text-sm text-[#121212]/60"
                initial={{ opacity: 0.6 }}
                whileHover={{ opacity: 1 }}
              >
                {benefit.description}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
