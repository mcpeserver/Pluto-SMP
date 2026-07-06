import React from "react";
import { motion } from "motion/react";
import { Copy, ArrowDown, ChevronDown, Gamepad2, Compass } from "lucide-react";
import { siteConfig } from "../config/site";
import { useToast } from "./ToastContext";

export const Hero: React.FC = () => {
  const { showToast } = useToast();

  const handleCopyJava = () => {
    navigator.clipboard.writeText(siteConfig.server.java.ip);
    showToast(`IP Java ${siteConfig.server.java.ip} berhasil disalin!`, "success");
  };

  const handleCopyBedrock = () => {
    // Bedrock usually copies the IP and mentions the port
    navigator.clipboard.writeText(siteConfig.server.bedrock.ip);
    showToast(`IP Bedrock ${siteConfig.server.bedrock.ip} berhasil disalin! (Port: ${siteConfig.server.bedrock.port})`, "success");
  };

  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-4 sm:px-6 overflow-hidden bg-space-black"
    >
      {/* Background with Dark Blur Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 blur-[2px]"
          style={{ backgroundImage: `url(${siteConfig.heroBg})` }}
        />
        {/* Deep dark gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#030307]/80 via-transparent to-[#030307]" />
        <div className="absolute inset-0 bg-[#030307]/50" />
      </div>

      {/* Interactive Twinkling Stars in background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.15),transparent_60%)]" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Floating Server Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -12, 0],
          }}
          transition={{
            opacity: { duration: 0.8 },
            scale: { duration: 0.8 },
            y: {
              repeat: Infinity,
              duration: 5,
              ease: "easeInOut",
            },
          }}
          className="mb-8 relative"
        >
          {/* Subtle Logo Aura Glow */}
          <div className="absolute inset-0 w-44 h-44 bg-brand-orange/25 blur-3xl rounded-full -translate-x-1/2 left-1/2 -translate-y-1/2 top-1/2 pointer-events-none" />
          <img
            src={siteConfig.logo}
            alt="Pluto SMP logo"
            referrerPolicy="no-referrer"
            className="w-40 h-40 sm:w-44 sm:h-44 object-contain filter drop-shadow-[0_10px_30px_rgba(249,115,22,0.5)] cursor-pointer"
          />
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f97316]/10 border border-[#f97316]/30 text-[#f97316] text-[11px] font-extrabold uppercase tracking-widest mb-4">
            <Compass className="w-3 h-3 animate-spin-slow" />
            {siteConfig.tagline}
          </span>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter mb-6 bg-gradient-to-r from-brand-orange via-amber-400 to-brand-cyan bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(3,3,7,0.8)]">
            {siteConfig.name.toUpperCase()}
          </h1>
        </motion.div>

        {/* Subtitle / Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-gray-300 text-sm sm:text-lg max-w-2xl leading-relaxed mb-10 font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
        >
          {siteConfig.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 w-full px-4"
        >
          {/* Copy IP Java Button */}
          <button
            onClick={handleCopyJava}
            className="group relative flex items-center justify-center gap-3 w-full sm:w-auto px-7 py-4 rounded-xl bg-brand-orange text-white font-extrabold text-sm tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95 hover:bg-brand-orange-dark shadow-[0_10px_20px_-10px_rgba(249,115,22,0.6)] cursor-pointer"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Copy IP Java</span>
            <span className="ml-1 px-1.5 py-0.5 rounded bg-white/10 text-[9px] font-bold group-hover:bg-white/20 transition-colors">
              PC
            </span>
          </button>

          {/* Copy IP Bedrock Button */}
          <button
            onClick={handleCopyBedrock}
            className="group relative flex items-center justify-center gap-3 w-full sm:w-auto px-7 py-4 rounded-xl bg-brand-cyan text-white font-extrabold text-sm tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95 hover:bg-brand-cyan-dark shadow-[0_10px_20px_-10px_rgba(6,182,212,0.6)] cursor-pointer"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Copy IP Bedrock</span>
            <span className="ml-1 px-1.5 py-0.5 rounded bg-white/10 text-[9px] font-bold group-hover:bg-white/20 transition-colors">
              PE
            </span>
          </button>

          {/* Scroll to Rank */}
          <a
            href="#rank"
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-gray-300 hover:text-white font-bold text-sm tracking-wide transition-all"
          >
            <span>Scroll ke Rank</span>
            <ArrowDown className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer"
          onClick={() => {
            document.getElementById("fitur")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            Temukan Lebih Banyak
          </span>
          <ChevronDown className="w-5 h-5 text-brand-orange" />
        </motion.div>
      </div>
    </section>
  );
};
