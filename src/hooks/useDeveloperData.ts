import { useState, useEffect } from "react";

export interface DeveloperData {
  name: string;
  phone: string;
  whatsapp: string;
  portfolioUrl: string;
  communityName: string;
  communityWebsite: string;
  communityDiscord: string;
  logoUrl: string;
  heroUrl: string;
  isLoading: boolean;
  isOnline: boolean;
}

const DEFAULT_DATA: DeveloperData = {
  name: "RAN DEV",
  phone: "0895602592430",
  whatsapp: "0895602592430",
  portfolioUrl: "https://sfl.gl/x2ic",
  communityName: "RAN DEV COMMUNITY",
  communityWebsite: "https://plutosmp.biz.id",
  communityDiscord: "https://discord.gg/9KUN2byKRM",
  logoUrl: "/logo.jpg",
  heroUrl: "/background.jpg",
  isLoading: true,
  isOnline: true,
};

export function useDeveloperData() {
  const [data, setData] = useState<DeveloperData>(DEFAULT_DATA);

  useEffect(() => {
    let active = true;
    fetch("https://raw.githubusercontent.com/mcpeserver/MyAPI/main/config.json")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((json) => {
        if (!active) return;
        
        // Robust mapping of JSON fields with deep nested safe paths
        const name = json.name || DEFAULT_DATA.name;
        
        // Handle contact
        const phone = json.contact?.phone || json.phone || DEFAULT_DATA.phone;
        const whatsapp = json.contact?.whatsapp || json.contact?.phone || json.phone || DEFAULT_DATA.whatsapp;
        
        // Handle portfolio website
        const portfolioUrl = json.website?.portfolio || json.links?.portfolio || json.website || DEFAULT_DATA.portfolioUrl;
        
        // Handle community info
        const communityName = json.community?.name || DEFAULT_DATA.communityName;
        const communityWebsite = json.community?.website || DEFAULT_DATA.communityWebsite;
        const communityDiscord = json.community?.discord || json.links?.discord || DEFAULT_DATA.communityDiscord;
        
        // Handle dynamic images from API if defined, else use local defaults
        const logoUrl = json.logo || json.images?.logo || json.website?.logo || DEFAULT_DATA.logoUrl;
        const heroUrl = json.hero || json.hero_image || json.images?.hero || json.website?.hero || DEFAULT_DATA.heroUrl;

        const isOnline = json.status?.online !== undefined ? json.status.online : DEFAULT_DATA.isOnline;

        setData({
          name,
          phone,
          whatsapp,
          portfolioUrl,
          communityName,
          communityWebsite,
          communityDiscord,
          logoUrl,
          heroUrl,
          isLoading: false,
          isOnline,
        });
      })
      .catch((error) => {
        console.error("Failed to fetch developer community data:", error);
        if (!active) return;
        setData((prev) => ({ ...prev, isLoading: false }));
      });

    return () => {
      active = false;
    };
  }, []);

  // Update DOM Head tags for Dynamic SEO, Open Graph (OG), and Favicons
  useEffect(() => {
    if (data.isLoading) return;

    // 1. Dynamic Favicon Update
    const favIcons = document.querySelectorAll("link[rel='icon']");
    favIcons.forEach((el) => {
      const linkEl = el as HTMLLinkElement;
      if (linkEl.type === "image/png" || linkEl.href.includes("logo.png")) {
        linkEl.href = data.logoUrl;
      } else if (linkEl.type === "image/x-icon" || linkEl.href.includes("favicon.ico")) {
        linkEl.href = data.logoUrl; // Fallback icon using logo image
      }
    });

    const appleIcon = document.querySelector("link[rel='apple-touch-icon']") as HTMLLinkElement;
    if (appleIcon) {
      appleIcon.href = data.logoUrl;
    }

    // 2. Dynamic Author Meta Tag
    const authorMeta = document.querySelector("meta[name='author']");
    if (authorMeta) {
      authorMeta.setAttribute("content", data.name);
    }

    // 3. Dynamic Open Graph Title & Description
    const ogTitle = document.querySelector("meta[property='og:title']");
    if (ogTitle) {
      ogTitle.setAttribute("content", `Pluto SMP | Developed by ${data.name}`);
    }

    const twitterTitle = document.querySelector("meta[property='twitter:title']");
    if (twitterTitle) {
      twitterTitle.setAttribute("content", `Pluto SMP | Developed by ${data.name}`);
    }

    // 4. Dynamic Thumbnail / OG Image Update
    const ogImage = document.querySelector("meta[property='og:image']");
    if (ogImage) {
      ogImage.setAttribute("content", data.heroUrl);
    }

    const twitterImage = document.querySelector("meta[property='twitter:image']");
    if (twitterImage) {
      twitterImage.setAttribute("content", data.heroUrl);
    }
  }, [data]);

  return data;
}
