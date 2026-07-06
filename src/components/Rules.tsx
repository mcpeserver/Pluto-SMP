import React from "react";
import { motion } from "motion/react";
import { ShieldAlert, MessageSquare, HeartHandshake } from "lucide-react";
import { siteConfig } from "../config/site";

const ruleIcons = [ShieldAlert, MessageSquare, HeartHandshake];

export const Rules: React.FC = () => {
  return (
    <section id="rules" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#030307] overflow-hidden">
      {/* Decorative stars in background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:16px_16px]" />
      
      <div className="absolute left-10 top-1/3 w-96 h-96 bg-brand-orange/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-black uppercase tracking-widest text-brand-cyan">
              PERATURAN SERVER
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-3 tracking-tight text-white">
              Rules Pluto SMP
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-brand-cyan to-brand-orange mx-auto mt-4 rounded-full" />
            <p className="text-gray-400 text-sm sm:text-base mt-4 leading-relaxed font-medium">
              Demi kenyamanan bermain seluruh komunitas, setiap player wajib mematuhi seluruh peraturan resmi di bawah ini. Pelanggaran terhadap rules akan dikenakan sanksi tegas.
            </p>
          </motion.div>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-white/10 ml-4 sm:ml-8 md:ml-12 pl-6 sm:pl-10 space-y-12">
          {siteConfig.rules.map((rule, idx) => {
            const IconComponent = ruleIcons[idx] || ShieldAlert;
            const stepNum = `0${idx + 1}`;

            return (
              <motion.div
                key={rule.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative group"
              >
                {/* Timeline dot / Node indicator */}
                <span className="absolute -left-[39px] sm:-left-[55px] md:-left-[63px] top-1.5 flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#030307] border-2 border-white/15 group-hover:border-brand-cyan text-gray-400 group-hover:text-brand-cyan shadow-xl group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300">
                  <IconComponent className="w-4.5 h-4.5 sm:w-5 h-5" />
                </span>

                {/* Rule Card */}
                <div className="glass-panel hover:glass-panel-cyan rounded-2xl p-6 sm:p-8 border border-white/5 group-hover:border-brand-cyan/25 transition-all duration-300 relative overflow-hidden">
                  {/* Subtle background glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/2 blur-2xl rounded-full pointer-events-none" />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-mono font-bold text-brand-cyan tracking-widest bg-brand-cyan/10 px-2.5 py-1 rounded-lg border border-brand-cyan/20">
                        RULE {stepNum}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-brand-cyan transition-colors duration-300">
                        {rule.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-medium">
                    {rule.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
