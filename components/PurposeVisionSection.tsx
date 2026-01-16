"use client";

import { motion } from 'framer-motion';
import { Target, Eye, Heart, Brain } from 'lucide-react';

export default function PurposeVisionSection() {
  const cards = [
    {
      icon: Target,
      title: "Our Purpose",
      description: "To create long-term value through ethical software development, knowledge sharing and people-first community growth.",
      gradient: "from-purple-500 to-pink-500",
      delay: 0.1
    },
    {
      icon: Eye,
      title: "Our Vision",
      description: "A world where technology serves humanity transparently, empowering every individual through open collaboration.",
      gradient: "from-cyan-500 to-blue-500",
      delay: 0.2
    },
    {
      icon: Heart,
      title: "Core Value",
      description: "Every contribution strengthens learning, collaboration, and creates real-world measurable impact.",
      gradient: "from-orange-500 to-red-500",
      delay: 0.3
    },
    {
      icon: Brain,
      title: "Innovation",
      description: "Pushing boundaries in ethical AI, decentralized systems, and sustainable tech solutions.",
      gradient: "from-green-500 to-emerald-500",
      delay: 0.4
    }
  ];

  return (
    <section className="py-32 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
              Purpose & Vision
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We exist to redefine how communities collaborate and create value in the digital age
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: card.delay }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl"
                   style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }}
                   aria-hidden="true"
              />
              <div className="relative bg-gray-900/80 backdrop-blur-sm rounded-3xl p-8 border border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${card.gradient} mb-6`}>
                  <card.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{card.title}</h3>
                <p className="text-gray-400 leading-relaxed">{card.description}</p>
                
                {/* Animated line */}
                <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-30 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 relative"
        >
          <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />
          <div className="flex justify-between mt-8">
            {['2019', '2020', '2021', '2022', '2023', '2024'].map((year, i) => (
              <div key={year} className="text-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mx-auto mb-2" />
                <span className="text-gray-500 text-sm">{year}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}