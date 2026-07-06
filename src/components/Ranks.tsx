import React from "react";
import { motion } from "motion/react";
import { Crown, MessageCircle, Info, Sparkles, Star } from "lucide-react";
import { siteConfig } from "../config/site";

// Tailored visual presets for each Minecraft rank to look breathtaking
const rankThemes: Record<
  string,
  {
    glowClass: string;
    badgeClass: string;
    borderClass: string;
    iconColor: string;
    titleGradiant: string;
    backdropGlow: string;
  }
> = {
  Pluto: {
    glowClass: "hover:shadow-[0_0_20px_rgba(156,163,175,0.15)]",
    badgeClass: "bg-gray-500/10 text-gray-300 border-gray-500/20",
    borderClass: "hover:border-gray-500/30",
    iconColor: "text-gray-400",
    titleGradiant: "from-gray-400 via-gray-300 to-gray-500",
    backdropGlow: "bg-gray-500/2",
  },
  "Pluto+": {
    glowClass: "hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]",
    badgeClass: "bg-purple-500/10 text-purple-300 border-purple-500/20",
    borderClass: "hover:border-purple-500/30",
    iconColor: "text-purple-400",
    titleGradiant: "from-purple-400 via-violet-300 to-indigo-500",
    backdropGlow: "bg-purple-500/2",
  },
  Comet: {
    glowClass: "hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]",
    badgeClass: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
    borderClass: "hover:border-brand-cyan/30",
    iconColor: "text-brand-cyan",
    titleGradiant: "from-cyan-400 via-teal-200 to-blue-500",
    backdropGlow: "bg-cyan-500/2",
  },
  Nebula: {
    glowClass: "hover:shadow-[0_0_20px_rgba(236,72,153,0.15)]",
    badgeClass: "bg-pink-500/10 text-pink-300 border-pink-500/20",
    borderClass: "hover:border-pink-500/30",
    iconColor: "text-pink-400",
    titleGradiant: "from-pink-400 via-fuchsia-300 to-purple-500",
    backdropGlow: "bg-pink-500/2",
  },
  Nova: {
    glowClass: "hover:shadow-[0_0_20px_rgba(249,115,22,0.15)]",
    badgeClass: "bg-brand-orange/10 text-brand-orange border-brand-orange/20",
    borderClass: "hover:border-brand-orange/30",
    iconColor: "text-brand-orange",
    titleGradiant: "from-brand-orange via-amber-300 to-red-500",
    backdropGlow: "bg-brand-orange/2",
  },
  Galaxy: {
    glowClass: "hover:shadow-[0_0_25px_rgba(139,92,246,0.25)]",
    badgeClass: "bg-violet-600/25 text-violet-300 border-violet-500/30",
    borderClass: "hover:border-violet-400/40",
    iconColor: "text-violet-400",
    titleGradiant: "from-violet-400 via-pink-400 to-brand-cyan",
    backdropGlow: "bg-violet-500/4",
  },
};

export const Ranks: React.FC = () => {
  const adminWhatsApp = `https://wa.me/62${siteConfig.developer.phone.substring(1)}?text=Halo%20Admin%20Pluto%20SMP,%20saya%20tertarik%20untuk%20mengetahui%20keuntungan%20dan%20pembelian%20Rank%20`;

  return (
    <section id="rank" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#030307] overflow-hidden">
      {/* Background decorations */}
      <div className="absolute right-0 top-1/3 w-[450px] h-[450px] bg-brand-orange/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute left-0 bottom-1/3 w-[450px] h-[450px] bg-brand-cyan/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-black uppercase tracking-widest text-brand-cyan">
              SISTEM PERINGKAT
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-3 tracking-tight text-white">
              Donasi & Rank Server
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-brand-cyan to-brand-orange mx-auto mt-4 rounded-full" />
            <p className="text-gray-400 text-sm sm:text-base mt-4 leading-relaxed font-medium">
              Dukung perkembangan server dengan melakukan donasi rank. Nikmati keuntungan istimewa, status VIP, dan apresiasi eksklusif di dalam game.
            </p>
          </motion.div>
        </div>

        {/* Rank Cards Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {siteConfig.ranks.map((rank, idx) => {
            const theme = rankThemes[rank.name] || rankThemes["Pluto"];
            const isGalaxy = rank.name === "Galaxy";

            return (
              <motion.div
                key={rank.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 border glass-panel border-white/5 ${theme.borderClass} ${theme.glowClass} overflow-hidden`}
              >
                {/* Custom Card Inner Background Glow */}
                <div className={`absolute top-0 right-0 w-32 h-32 ${theme.backdropGlow} blur-2xl rounded-full pointer-events-none`} />

                {/* Sparkling corner effect for premium rank Galaxy */}
                {isGalaxy && (
                  <div className="absolute top-0 right-0 bg-gradient-to-bl from-violet-600 to-transparent w-16 h-16 flex items-start justify-end p-2">
                    <Star className="w-4 h-4 text-white animate-pulse" />
                  </div>
                )}

                <div>
                  {/* Top Row: Icon and Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`inline-flex items-center justify-center p-3 rounded-xl bg-[#030307] border border-white/10 group-hover:scale-115 transition-transform duration-300 ${theme.iconColor}`}>
                      <Crown className="w-6 h-6" />
                    </div>
                    <span className={`text-[10px] font-mono font-bold tracking-widest px-2.5 py-1 rounded-md border uppercase ${theme.badgeClass}`}>
                      Premium Rank
                    </span>
                  </div>

                  {/* Rank Title */}
                  <h3 className={`font-display text-2xl font-black bg-gradient-to-r ${theme.titleGradiant} bg-clip-text text-transparent group-hover:opacity-90 transition-opacity`}>
                    RANK {rank.name.toUpperCase()}
                  </h3>

                  {/* Rank Pricing placeholder */}
                  <div className="my-5 flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-white">{rank.price}</span>
                  </div>

                  {/* Divider */}
                  <div className="h-[1px] bg-white/5 my-4" />

                  {/* Benefits List (adhering strictly to prompt: only contact admin for detail) */}
                  <div className="space-y-3 mb-8">
                    {rank.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-start gap-2.5 text-xs text-gray-400 font-medium leading-relaxed">
                        <Info className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact Admin CTA */}
                <a
                  href={`${adminWhatsApp}${encodeURIComponent(rank.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-white/5 group-hover:bg-brand-orange border border-white/10 group-hover:border-brand-orange text-gray-300 group-hover:text-white font-extrabold text-xs uppercase tracking-widest transition-all duration-300 hover:scale-[1.02] active:scale-95"
                >
                  <MessageCircle className="w-4 h-4" />
                  Hubungi Admin
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
