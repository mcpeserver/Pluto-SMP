import React from "react";
import { motion } from "motion/react";
import { Coins, Box, ShoppingBag, Crown, Sparkles } from "lucide-react";
import { siteConfig } from "../config/site";

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  ShieldAlert: Coins, // Survival + Economy
  Box: Box, // Crates
  ShoppingBag: ShoppingBag, // Shop & Trading
  Crown: Crown, // Rank System
  Sparkles: Sparkles, // Event Aktif
};

export const Features: React.FC = () => {
  return (
    <section id="fitur" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-space-black overflow-hidden">
      {/* Background decoration blur */}
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-brand-cyan/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-80 h-80 bg-brand-orange/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-black uppercase tracking-widest text-brand-orange">
              SISTEM PERMAINAN
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-3 tracking-tight text-white">
              Eksplorasi Fitur Server
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-brand-orange to-brand-cyan mx-auto mt-4 rounded-full" />
            <p className="text-gray-400 text-sm sm:text-base mt-4 leading-relaxed font-medium">
              Dirancang dengan teliti untuk menghadirkan pengalaman Minecraft terbaik. Nikmati berbagai aktivitas yang menguji ketahanan, ekonomi, dan kerja sama tim.
            </p>
          </motion.div>
        </div>

        {/* Bento Grid Features Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {siteConfig.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon] || Sparkles;
            
            // Adjust spans for grid to make it organic (not monotonous)
            const isWide = idx === 0 || idx === 4;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group relative rounded-2xl glass-panel p-8 flex flex-col justify-between transition-all duration-300 border border-white/5 hover:border-brand-orange/30 shadow-lg ${
                  isWide ? "md:col-span-2 lg:col-span-1" : ""
                } overflow-hidden`}
              >
                {/* Background Card glow hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/0 via-brand-orange/0 to-[#f97316]/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                {/* Visual Top Bar Glow */}
                <div className="absolute top-0 left-10 right-10 h-[1.5px] bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                <div>
                  {/* Icon Area */}
                  <div className="inline-flex items-center justify-center p-3.5 rounded-xl bg-[#030307] border border-white/10 group-hover:border-brand-orange/50 text-brand-orange shadow-inner group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.2)] transition-all duration-300 mb-6">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-brand-orange transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed font-medium">
                    {feature.description}
                  </p>
                </div>

                {/* Decorative Minecraft Corner Bracket */}
                <div className="w-2 h-2 border-r border-b border-white/10 absolute bottom-3 right-3 group-hover:border-brand-orange/40 transition-colors" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
