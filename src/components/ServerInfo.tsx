import React from "react";
import { motion } from "motion/react";
import { Server, Copy, Monitor, Smartphone, Terminal, ShieldCheck } from "lucide-react";
import { siteConfig } from "../config/site";
import { useToast } from "./ToastContext";

export const ServerInfo: React.FC = () => {
  const { showToast } = useToast();

  const handleCopyIp = (platform: "Java" | "Bedrock", ip: string, port?: string) => {
    navigator.clipboard.writeText(ip);
    const suffix = port ? ` (Port: ${port})` : "";
    showToast(`IP ${platform} ${ip}${suffix} berhasil disalin ke clipboard!`, "success");
  };

  return (
    <section id="server" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-space-black overflow-hidden">
      {/* Background background.webp loaded optionally or customized radial gradient */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15"
          style={{ backgroundImage: `url(${siteConfig.bgSection})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030307] via-transparent to-[#030307]" />
      </div>

      {/* Glow decorations */}
      <div className="absolute left-1/2 -translate-x-1/2 top-1/4 w-[500px] h-[500px] bg-brand-cyan/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-black uppercase tracking-widest text-brand-orange">
              KONEKSI SERVER
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-3 tracking-tight text-white">
              Informasi Akses Server
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-brand-orange to-brand-cyan mx-auto mt-4 rounded-full" />
            <p className="text-gray-400 text-sm sm:text-base mt-4 leading-relaxed font-medium">
              Pluto SMP mendukung permainan lintas platform (Crossplay). Anda dapat terhubung dari Minecraft Java (PC) maupun Bedrock Edition (HP / Console).
            </p>
          </motion.div>
        </div>

        {/* Server Cards Platform Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Java Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="group relative rounded-3xl glass-panel p-8 sm:p-10 border border-white/5 hover:border-brand-orange/30 shadow-2xl overflow-hidden flex flex-col justify-between"
          >
            {/* Top Bar Accent */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-orange to-amber-500" />
            <div className="absolute right-4 top-4 text-[10px] font-mono font-bold tracking-widest text-brand-orange bg-brand-orange/10 px-2.5 py-1 rounded-full border border-brand-orange/20">
              JAVA EDITION
            </div>

            <div>
              {/* Card Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-brand-orange/15 flex items-center justify-center text-brand-orange shadow-inner">
                  <Monitor className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-extrabold text-white">Minecraft Java</h3>
                  <p className="text-xs text-gray-500 font-medium">Bermain di PC / Laptop</p>
                </div>
              </div>

              {/* Server Details Table */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between p-4 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">IP Address</span>
                  <span className="text-sm font-mono font-bold text-white tracking-wide">{siteConfig.server.java.ip}</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Default Port</span>
                  <span className="text-sm font-mono font-bold text-white tracking-wide">{siteConfig.server.java.port}</span>
                </div>
              </div>
            </div>

            {/* CTA Copy IP */}
            <button
              onClick={() => handleCopyIp("Java", siteConfig.server.java.ip)}
              className="flex items-center justify-center gap-2.5 w-full py-4 rounded-xl bg-brand-orange hover:bg-brand-orange-dark text-white font-extrabold text-xs uppercase tracking-widest transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-lg hover:shadow-brand-orange/25"
            >
              <Copy className="w-4 h-4" />
              Copy IP Java
            </button>
          </motion.div>

          {/* Bedrock Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative rounded-3xl glass-panel p-8 sm:p-10 border border-white/5 hover:border-brand-cyan/30 shadow-2xl overflow-hidden flex flex-col justify-between"
          >
            {/* Top Bar Accent */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-cyan to-blue-500" />
            <div className="absolute right-4 top-4 text-[10px] font-mono font-bold tracking-widest text-brand-cyan bg-brand-cyan/10 px-2.5 py-1 rounded-full border border-brand-cyan/20">
              BEDROCK EDITION
            </div>

            <div>
              {/* Card Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-brand-cyan/15 flex items-center justify-center text-brand-cyan shadow-inner">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-extrabold text-white">Minecraft Bedrock</h3>
                  <p className="text-xs text-gray-500 font-medium">Bermain di HP / Tablet / Console</p>
                </div>
              </div>

              {/* Server Details Table */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between p-4 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">IP Address</span>
                  <span className="text-sm font-mono font-bold text-white tracking-wide">{siteConfig.server.bedrock.ip}</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Server Port</span>
                  <span className="text-sm font-mono font-bold text-white tracking-wide">{siteConfig.server.bedrock.port}</span>
                </div>
              </div>
            </div>

            {/* CTA Copy IP */}
            <button
              onClick={() => handleCopyIp("Bedrock", siteConfig.server.bedrock.ip, siteConfig.server.bedrock.port)}
              className="flex items-center justify-center gap-2.5 w-full py-4 rounded-xl bg-brand-cyan hover:bg-brand-cyan-dark text-white font-extrabold text-xs uppercase tracking-widest transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-lg hover:shadow-brand-cyan/25"
            >
              <Copy className="w-4 h-4" />
              Copy IP Bedrock
            </button>
          </motion.div>
        </div>

        {/* Server Live Status Command Decorator */}
        <div className="mt-12 p-5 rounded-2xl glass-panel border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-brand-orange animate-pulse" />
            <span className="text-xs sm:text-sm text-gray-400 font-medium text-center sm:text-left">
              Status koneksi aman, diproteksi dengan DDoS Protection 24/7.
            </span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-black uppercase tracking-wider border border-emerald-500/20">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping absolute" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 relative" />
            Server Online
          </div>
        </div>
      </div>
    </section>
  );
};
