import React from "react";
import { ExternalLink, Heart, MessageSquare } from "lucide-react";
import { siteConfig } from "../config/site";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#030307] border-t border-white/5 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Left Side: Logo and Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-3.5">
          <img
            src={siteConfig.logo}
            alt="Pluto SMP logo footer"
            referrerPolicy="no-referrer"
            className="w-8 h-8 object-contain"
          />
          <div className="text-xs text-gray-500 font-medium">
            <p className="font-bold text-gray-300">{siteConfig.name}</p>
            <p className="mt-0.5">{siteConfig.copyright}</p>
          </div>
        </div>

        {/* Right Side: Developer Credits & Link */}
        <div className="flex flex-col items-center md:items-end gap-1.5 text-xs text-gray-500 font-medium">
          <p className="flex items-center gap-1.5 justify-center md:justify-end">
            Website dibuat oleh{" "}
            <span className="font-bold text-white hover:text-brand-orange transition-colors">
              {siteConfig.developer.name}
            </span>{" "}
            • WhatsApp{" "}
            <a
              href={`https://wa.me/62${siteConfig.developer.phone.substring(1)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-orange font-bold hover:underline inline-flex items-center gap-0.5"
            >
              {siteConfig.developer.phone}
            </a>
          </p>
          <a
            href={siteConfig.developer.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#f97316] font-semibold hover:text-white hover:underline transition-colors mt-0.5"
          >
            Lihat Website Lain
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
};
