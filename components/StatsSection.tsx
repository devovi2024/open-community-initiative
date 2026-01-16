"use client";

import { motion } from 'framer-motion';
import { Users, GitBranch, TrendingUp, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StatItem {
  id: number;
  icon: any;
  label: string;
  value: number;
  suffix: string;
  color: string;
}

export default function StatsSection() {
  const [stats, setStats] = useState<StatItem[]>([
    { id: 1, icon: Users, label: "Active Supporters", value: 0, suffix: "+", color: "text-blue-400" },
    { id: 2, icon: GitBranch, label: "Contributors", value: 0, suffix: "+", color: "text-green-400" },
    { id: 3, icon: TrendingUp, label: "Projects Live", value: 0, suffix: "", color: "text-purple-400" },
    { id: 4, icon: Clock, label: "Years Active", value: 0, suffix: "+", color: "text-orange-400" }
  ]);

  useEffect(() => {
    const finalValues = [24, 150, 12, 4];
    const intervals = stats.map((stat, index) => {
      const increment = finalValues[index] / 60;
      let current = 0;
      
      return setInterval(() => {
        current += increment;
        if (current >= finalValues[index]) {
          current = finalValues[index];
          clearInterval(intervals[index]);
        }
        
        setStats(prev => prev.map(s => 
          s.id === stat.id ? { ...s, value: Math.floor(current) } : s
        ));
      }, 16);
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  return (
    <section className="py-32 relative bg-gradient-to-b from-black to-gray-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
              Currently Active
            </span>
          </h2>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 border border-green-500/30">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-300">Ongoing Status</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: stat.id * 0.1 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-3xl p-8 border border-gray-800 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10">
                <div className="flex flex-col items-center text-center">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 mb-6 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  
                  <motion.div
                    className={`text-5xl font-bold ${stat.color} mb-2`}
                  >
                    {stat.value}
                    <span className="text-2xl">{stat.suffix}</span>
                  </motion.div>
                  
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {stat.label}
                  </h3>
                  
                  <p className="text-gray-400 text-sm">
                    Actively contributing to our mission
                  </p>
                </div>
                
                {/* Progress ring */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Impact visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-gray-900/50 backdrop-blur-sm rounded-3xl p-8 border border-gray-800"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Real-time Impact Dashboard
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['Open Source', 'Education', 'Sustainability', 'Community'].map((area, i) => (
              <div key={area} className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-gray-800 to-gray-900">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-gray-300">{area}</span>
                <span className="text-cyan-300 font-semibold">
                  +{Math.floor(Math.random() * 100)}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}