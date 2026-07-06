import React from "react";
import { motion } from "motion/react";
import { Youtube, Play, ShieldAlert, BookOpen, Compass } from "lucide-react";
import { siteConfig } from "../config/site";

export const Tutorial: React.FC = () => {
  return (
    <section id="tutorial" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-space-black overflow-hidden">
      {/* Background decorations */}
      <div className="absolute right-10 bottom-10 w-96 h-96 bg-brand-cyan/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-black uppercase tracking-widest text-brand-orange">
              PANDUAN PEMAIN
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-3 tracking-tight text-white">
              Tutorial Claim Land
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-brand-orange to-brand-cyan mx-auto mt-4 rounded-full" />
            <p className="text-gray-400 text-sm sm:text-base mt-4 leading-relaxed font-medium">
              Lindungi bangunan berharga Anda dari griefing dengan mempelajari cara melakukan proteksi wilayah (Claim Land) secara lengkap dan mudah melalui panduan di bawah ini.
            </p>
          </motion.div>
        </div>

        {/* Video Card Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="group relative rounded-3xl glass-panel border border-white/5 hover:border-brand-orange/20 overflow-hidden shadow-2xl"
        >
          {/* Aesthetic Video Aspect Ratio Wrapper with Background Cover */}
          <div className="relative aspect-video w-full bg-black/60 overflow-hidden flex items-center justify-center">
            {/* Embedded custom Minecraft space backdrop representation */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-40 filter blur-[1px]"
              style={{ backgroundImage: `url(${siteConfig.heroBg})` }}
            />
            {/* Radial dark vignette */}
            <div className="absolute inset-0 bg-radial-gradient-vignette" />

            {/* Glowing Icon overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />

            {/* Tutorial Overlay Details */}
            <div className="absolute top-6 left-6 z-10 flex items-center gap-3">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <span className="text-xs font-black uppercase tracking-wider text-red-400 font-mono">
                Panduan Resmi YouTube
              </span>
            </div>

            {/* Simulated Play Trigger Visual */}
            <div className="relative z-10 flex flex-col items-center gap-4 text-center px-4">
              <a
                href={siteConfig.tutorialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-20 h-20 rounded-full bg-brand-orange/90 hover:bg-red-600 text-white flex items-center justify-center shadow-[0_0_30px_rgba(249,115,22,0.4)] hover:shadow-[0_0_40px_rgba(220,38,38,0.5)] transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
                aria-label="Tonton video tutorial"
              >
                <Play className="w-8 h-8 fill-white ml-1" />
              </a>
              <div>
                <h4 className="text-lg sm:text-2xl font-black font-display text-white mt-2">
                  Cara Klaim Wilayah di Pluto SMP
                </h4>
                <p className="text-xs sm:text-sm text-gray-300 font-medium mt-1">
                  Durasi Singkat • Langkah Demi Langkah Sederhana
                </p>
              </div>
            </div>
          </div>

          {/* Card Bottom Description & Link CTA */}
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-black/40 border-t border-white/5">
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
              <div className="text-left">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-0.5">
                  Proteksi Wilayah Aman
                </span>
                <p className="text-sm text-gray-300 font-semibold leading-relaxed">
                  Gunakan stik emas untuk mengklaim tanah, atur hak akses teman, dan kelola wilayah terlindungi milik Anda sepenuhnya.
                </p>
              </div>
            </div>

            <a
              href={siteConfig.tutorialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-widest transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-lg shadow-red-600/20 shrink-0"
            >
              <Youtube className="w-4 h-4" />
              Tonton Tutorial
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
