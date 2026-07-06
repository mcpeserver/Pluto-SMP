import { useState, useEffect } from "react";

export interface DeveloperData {
  name: string;
  phone: string;
  whatsapp: string;
  portfolioUrl: string;
  communityName: string;
  communityWebsite: string;
  communityDiscord: string;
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
        
        const isOnline = json.status?.online !== undefined ? json.status.online : DEFAULT_DATA.isOnline;

        setData({
          name,
          phone,
          whatsapp,
          portfolioUrl,
          communityName,
          communityWebsite,
          communityDiscord,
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

  return data;
}
