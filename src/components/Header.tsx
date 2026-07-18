import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Copy, ExternalLink, ShieldCheck, MessageSquare, Users, MessageCircle } from "lucide-react";
import { siteConfig } from "../config/site";
import { useToast } from "./ToastContext";
import { useDeveloperData } from "../hooks/useDeveloperData";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("beranda");
  const { showToast } = useToast();
  const devData = useDeveloperData();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "").toLowerCase() || "beranda";
      setActiveSection(hash);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("hashchange", handleHashChange);
    
    // Initial calls
    handleScroll();
    handleHashChange();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const handleCopyIp = () => {
    navigator.clipboard.writeText(siteConfig.server.java.ip);
    showToast(`IP Server ${siteConfig.server.java.ip} berhasil disalin!`, "success");
  };

  const menuItems = [
    { name: "Beranda", href: "#beranda" },
    { name: "Fitur", href: "#fitur" },
    { name: "Rules", href: "#rules" },
    { name: "Rank", href: "#rank" },
    { name: "Server", href: "#server" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300">
      {/* 1. Developer Bar (Sticky and Integrated with dynamic API data) */}
      <div className="hidden md:block w-full bg-[#f97316]/10 border-b border-[#f97316]/20 backdrop-blur-md py-1.5 px-4 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4 text-xs font-medium">
          <div className="flex items-center gap-1.5 text-orange-200">
            <span className="inline-block w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            Developed by <span className="font-bold text-white">{devData.name}</span> • WA: <a href={`https://wa.me/62${devData.whatsapp.substring(1)}`} target="_blank" rel="noopener noreferrer" className="hover:underline text-white font-bold">{devData.whatsapp}</a>
          </div>
          <div className="flex items-center gap-3">
            {/* Dynamic Community Link */}
            <a
              href={devData.communityDiscord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#5865F2]/20 text-[#5865F2] hover:bg-[#5865F2]/30 hover:text-white transition-all text-[11px] font-semibold border border-[#5865F2]/30"
              title={devData.communityName}
            >
              <Users className="w-3 h-3" />
              {devData.communityName}
            </a>
            {/* Dynamic Portfolio / Website Server Lain */}
            <a
              href={devData.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-orange text-white hover:bg-brand-orange-dark hover:scale-105 active:scale-95 transition-all text-[11px] font-semibold"
            >
              Website Server Lain
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#030307]/90 backdrop-blur-xl border-b border-white/5 py-3 shadow-xl"
            : "bg-transparent py-5 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Server Name */}
          <a href="#beranda" className="flex items-center gap-3 group">
            <img
              src={siteConfig.logo}
              alt={`${siteConfig.name} Logo`}
              referrerPolicy="no-referrer"
              className="w-10 h-10 object-contain group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
            />
            <span className="font-display text-xl font-bold tracking-wider bg-gradient-to-r from-brand-orange to-brand-cyan bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
              {siteConfig.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 font-medium">
            <div className="flex items-center gap-6">
              {menuItems.map((item) => {
                const isActive = item.href === `#${activeSection}`;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`text-sm tracking-wide transition-colors duration-200 relative py-1 group ${
                      isActive ? "text-brand-orange font-bold" : "text-gray-300 hover:text-brand-orange"
                    }`}
                  >
                    {item.name}
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-brand-orange transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`} />
                  </a>
                );
              })}
            </div>

            {/* Copy IP CTA Button */}
            <button
              onClick={handleCopyIp}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-orange/15 hover:bg-brand-orange border border-brand-orange/30 hover:border-brand-orange hover:shadow-[0_0_15px_rgba(249,115,22,0.3)] text-brand-orange hover:text-white text-xs font-bold uppercase tracking-wider transition-all duration-300"
            >
              <Copy className="w-3.5 h-3.5" />
              Copy IP
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={handleCopyIp}
              className="flex items-center justify-center p-2 rounded-xl bg-brand-orange/10 border border-brand-orange/30 text-brand-orange active:scale-95 transition-all"
              aria-label="Copy IP Address"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden w-full bg-[#030307]/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {menuItems.map((item) => {
                const isActive = item.href === `#${activeSection}`;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-base font-semibold py-2 px-4 rounded-xl transition-colors ${
                      isActive 
                        ? "bg-brand-orange/15 text-brand-orange" 
                        : "text-gray-300 hover:text-brand-orange hover:bg-white/5"
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
              
              <div className="h-[1px] bg-white/10 my-2" />
              
              <button
                onClick={() => {
                  handleCopyIp();
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-brand-orange text-white font-bold text-sm tracking-wide shadow-lg active:scale-95 transition-all"
              >
                <Copy className="w-4 h-4" />
                Copy IP Server
              </button>

              {/* Developer & Community Hub inside Drawer on Mobile */}
              <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-orange">
                  DEVELOPER & COMMUNITY
                </span>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <img
                      src={devData.logoUrl}
                      alt={devData.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-white/15"
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-[#030307]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white leading-tight">{devData.name}</h4>
                    <p className="text-[10px] text-gray-400">Developer Resmi Pluto SMP</p>
                  </div>
                </div>

                {/* Direct WA Chat & Links */}
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <a
                    href={`https://wa.me/62${devData.whatsapp.substring(1)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-400 text-[11px] font-bold transition-all text-center"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Chat WA
                  </a>
                  <a
                    href={devData.communityDiscord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#5865F2]/10 hover:bg-[#5865F2]/20 border border-[#5865F2]/20 text-[#5865F2] text-[11px] font-bold transition-all text-center"
                  >
                    <Users className="w-3.5 h-3.5" />
                    Discord Dev
                  </a>
                </div>

                <a
                  href={devData.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-brand-orange/10 hover:bg-brand-orange/20 border border-brand-orange/20 text-brand-orange text-[11px] font-bold transition-all text-center"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Website Server Lain
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
