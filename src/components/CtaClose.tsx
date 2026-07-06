import React from "react";
import { motion } from "motion/react";
import { Copy, ChevronUp, Gamepad2, Compass } from "lucide-react";
import { siteConfig } from "../config/site";
import { useToast } from "./ToastContext";

export const CtaClose: React.FC = () => {
  const { showToast } = useToast();

  const handleCopyIp = () => {
    navigator.clipboard.writeText(siteConfig.server.java.ip);
    showToast(`IP Server ${siteConfig.server.java.ip} berhasil disalin!`, "success");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#030307] overflow-hidden">
      {/* Background radial gradient glow representing the planet Pluto's atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-25 bg-[radial-gradient(ellipse_at_bottom,rgba(249,115,22,0.1),transparent_60%)]" />

      {/* Decorative stars */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.02] bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
        {/* Decorative Server Logo Aura */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <img
            src={siteConfig.logo}
            alt="Pluto SMP logo miniature"
            referrerPolicy="no-referrer"
            className="w-20 h-20 object-contain mx-auto filter drop-shadow-[0_5px_15px_rgba(249,115,22,0.3)] hover:rotate-12 transition-transform duration-300"
          />
        </motion.div>

        {/* Closing Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight max-w-3xl mb-8 tracking-tight"
        >
          Ayo join sekarang dan mulai petualangan kamu di Pluto SMP.
        </motion.h2>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4 mb-12"
        >
          {/* Copy IP CTA */}
          <button
            onClick={handleCopyIp}
            className="group relative flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-orange text-white font-extrabold text-xs uppercase tracking-widest transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_10px_20px_-10px_rgba(249,115,22,0.5)] cursor-pointer"
          >
            <Copy className="w-4 h-4" />
            <span>Copy IP Server</span>
          </button>

          {/* Back to Top button */}
          <button
            onClick={scrollToTop}
            className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-gray-300 hover:text-white font-extrabold text-xs uppercase tracking-widest transition-all cursor-pointer"
          >
            <ChevronUp className="w-4 h-4" />
            <span>Kembali ke Atas</span>
          </button>
        </motion.div>

        {/* Small subtitle indicator */}
        <span className="text-[10px] text-gray-600 font-mono font-bold uppercase tracking-widest inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
          IP: {siteConfig.server.java.ip} • PORT: {siteConfig.server.java.port}
        </span>
      </div>
    </section>
  );
};
