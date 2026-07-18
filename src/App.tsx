import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ToastProvider } from "./components/ToastContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Rules } from "./components/Rules";
import { ServerInfo } from "./components/ServerInfo";
import { Ranks } from "./components/Ranks";
import { Tutorial } from "./components/Tutorial";
import { CtaClose } from "./components/CtaClose";
import { Footer } from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("beranda");

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "").toLowerCase() || "beranda";
      if (["beranda", "fitur", "rules", "rank", "server"].includes(hash)) {
        setActiveSection(hash);
      } else {
        setActiveSection("beranda");
      }
      // Scroll smoothly to top when switching pages/tabs
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange(); // Execute on initial mount

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  // Dynamically render only the active section to prevent lag and rendering overload
  const renderActiveSection = () => {
    switch (activeSection) {
      case "fitur":
        return (
          <div className="pt-24 min-h-[70vh]">
            <Features />
          </div>
        );
      case "rules":
        return (
          <div className="pt-24 min-h-[70vh]">
            <Rules />
          </div>
        );
      case "rank":
        return (
          <div className="pt-24 min-h-[70vh] flex flex-col gap-12">
            <Ranks />
            <CtaClose />
          </div>
        );
      case "server":
        return (
          <div className="pt-24 min-h-[70vh] flex flex-col gap-12">
            <ServerInfo />
            <Tutorial />
          </div>
        );
      case "beranda":
      default:
        return (
          <div className="flex flex-col">
            <Hero />
            <Tutorial />
            <CtaClose />
          </div>
        );
    }
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-space-black text-gray-200 selection:bg-brand-orange/30 selection:text-white overflow-x-hidden flex flex-col justify-between">
        {/* Animated fixed header including developer bar and active section listener */}
        <Header />

        {/* Core dynamic content with page transitions */}
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {renderActiveSection()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer with copyright and social links */}
        <Footer />
      </div>
    </ToastProvider>
  );
}
