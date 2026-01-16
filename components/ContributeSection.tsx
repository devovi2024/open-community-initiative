"use client";

import { motion } from 'framer-motion';
import { Gift, Shield, Zap, Heart, TrendingUp } from 'lucide-react';
import * as Progress from '@radix-ui/react-progress';

export default function ContributeSection() {
  const contributionTypes = [
    {
      title: "Financial Support",
      description: "Direct funding for community-driven initiatives",
      icon: Gift,
      progress: 75,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Technical Skills",
      description: "Code contributions & technical mentorship",
      icon: Zap,
      progress: 90,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Community Building",
      description: "Outreach, events & network growth",
      icon: Heart,
      progress: 65,
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Knowledge Sharing",
      description: "Documentation, tutorials & workshops",
      icon: Shield,
      progress: 80,
      color: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <section className="py-32 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Animated particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.1}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-400">
              Contribute to the Mission
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Contributions are used transparently for community-driven initiatives.
            Every bit helps us create lasting impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contribution Cards */}
          <div className="space-y-6">
            {contributionTypes.map((type, index) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${type.color}`}>
                      <type.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{type.title}</h3>
                      <p className="text-gray-400 text-sm">{type.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-2xl font-bold bg-gradient-to-r ${type.color} bg-clip-text text-transparent`}>
                      {type.progress}%
                    </span>
                    <div className="text-xs text-gray-500">Community Need</div>
                  </div>
                </div>
                <Progress.Root
                  className="relative overflow-hidden bg-gray-800 rounded-full w-full h-2"
                  value={type.progress}
                >
                  <Progress.Indicator
                    className={`h-full bg-gradient-to-r ${type.color} transition-all duration-1000`}
                    style={{ width: `${type.progress}%` }}
                  />
                </Progress.Root>
              </motion.div>
            ))}
          </div>

          {/* Contribution Impact Visualizer */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border border-gray-800"
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/20 border border-yellow-500/30 mb-4">
                <TrendingUp className="w-4 h-4 text-yellow-300" />
                <span className="text-yellow-300">Impact Multiplier</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Your Contribution Grows
              </h3>
              <p className="text-gray-400">
                See how your support creates exponential community value
              </p>
            </div>

            {/* Impact Visualization */}
            <div className="space-y-4">
              {[
                { label: "Direct Impact", value: 100, color: "bg-blue-500" },
                { label: "Community Value", value: 300, color: "bg-purple-500" },
                { label: "Knowledge Sharing", value: 500, color: "bg-green-500" },
                { label: "Long-term Growth", value: 800, color: "bg-orange-500" }
              ].map((item, index) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300">{item.label}</span>
                    <span className="text-white font-semibold">×{item.value}%</span>
                  </div>
                  <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.value / 10}%` }}
                      transition={{ delay: index * 0.2, duration: 1 }}
                      className={`h-full ${item.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full mt-8 py-4 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold text-lg shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all"
            >
              Start Contributing Today
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}