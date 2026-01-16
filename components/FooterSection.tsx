"use client";

import { motion } from 'framer-motion';
import { Globe, Heart, Mail, Twitter, Github, Linkedin, Sparkles } from 'lucide-react';

export default function FooterSection() {
  const socialLinks = [
    { icon: Twitter, label: "Twitter", href: "#", color: "hover:text-blue-400" },
    { icon: Github, label: "GitHub", href: "#", color: "hover:text-gray-300" },
    { icon: Linkedin, label: "LinkedIn", href: "#", color: "hover:text-blue-600" },
    { icon: Mail, label: "Email", href: "#", color: "hover:text-red-400" }
  ];

  const quickLinks = [
    { label: "Projects", href: "#" },
    { label: "Community", href: "#" },
    { label: "Documentation", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Events", href: "#" },
    { label: "Resources", href: "#" }
  ];

  return (
    <footer className="relative bg-gradient-to-b from-black to-gray-900 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
        <div className="absolute top-1/2 left-0 right-0 h-96 bg-gradient-to-t from-blue-500/5 to-transparent" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <Globe className="w-10 h-10 text-cyan-400" />
            <span className="text-4xl font-bold text-white">Open Community</span>
            <Sparkles className="w-8 h-8 text-yellow-400" />
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
              Welfare Collective
            </span>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            A decentralized welfare initiative creating sustainable impact through 
            transparent technology and community empowerment since 2020.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <div className="px-6 py-3 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30">
              <span className="text-green-300">✓ 100% Transparent</span>
            </div>
            <div className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30">
              <span className="text-cyan-300">🌱 Sustainable Impact</span>
            </div>
            <div className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30">
              <span className="text-purple-300">🤝 Community First</span>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Mission Statement */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <Heart className="w-6 h-6 text-red-400" />
              Our Welfare Mission
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Every contribution directly funds community welfare programs, 
              educational initiatives, and sustainable technology development 
              for underserved communities worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Quick Links</h3>
            <div className="grid grid-cols-2 gap-3">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors hover:translate-x-2 duration-300 inline-flex items-center gap-2"
                >
                  <div className="w-1 h-1 bg-blue-500 rounded-full" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Connect With Us</h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-3 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-gray-700 transition-all group"
                >
                  <social.icon className={`w-5 h-5 text-gray-400 ${social.color} transition-colors`} />
                </a>
              ))}
            </div>
          </div>

          {/* Transparency Badge */}
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border border-gray-800">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white">Transparency</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              All contributions and expenditures are publicly verifiable on-chain
            </p>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Funds Allocated</span>
                <span className="text-green-400">94%</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 w-[94%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-gray-800 text-center"
        >
          <p className="text-gray-500 mb-4">
            © {new Date().getFullYear()} Open Community Initiative. All rights reserved.
            <span className="block text-sm mt-2 text-gray-600">
              Building a better future through ethical technology and community collaboration.
            </span>
          </p>
          
          {/* Animated pulse */}
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 text-sm">Live & Active</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}