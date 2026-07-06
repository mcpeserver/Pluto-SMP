import React from "react";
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
  return (
    <ToastProvider>
      <div className="min-h-screen bg-space-black text-gray-200 selection:bg-brand-orange/30 selection:text-white overflow-x-hidden">
        {/* Animated header including developer bar */}
        <Header />

        {/* Core page segments */}
        <main>
          <Hero />
          <Features />
          <Rules />
          <ServerInfo />
          <Ranks />
          <Tutorial />
          <CtaClose />
        </main>

        {/* Footer with copyright and social links */}
        <Footer />
      </div>
    </ToastProvider>
  );
}
