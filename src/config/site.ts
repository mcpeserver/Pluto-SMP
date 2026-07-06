export interface RankInfo {
  name: string;
  price: string;
  benefits: string[];
}

export interface FeatureInfo {
  title: string;
  description: string;
  icon: string;
}

export interface RuleInfo {
  title: string;
  description: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  domain: string;
  logo: string;
  heroBg: string;
  bgSection: string;
  tutorialUrl: string;
  
  server: {
    java: {
      ip: string;
      port: string;
    };
    bedrock: {
      ip: string;
      port: string;
    };
  };

  features: FeatureInfo[];
  rules: RuleInfo[];
  ranks: RankInfo[];

  developer: {
    name: string;
    phone: string;
    portfolioUrl: string;
  };
  
  copyright: string;
}

export const siteConfig: SiteConfig = {
  name: "Pluto SMP",
  tagline: "Space Fantasy Survival",
  description: "Website resmi Pluto SMP - Server Minecraft Space Fantasy Survival dengan petualangan luar angkasa yang menakjubkan, pulau melayang, dan komunitas yang hangat.",
  domain: "plutosmp.biz.id",
  logo: "/logo.png",
  heroBg: "/hero-bg.webp",
  bgSection: "/background.webp",
  tutorialUrl: "https://youtu.be/LEeK9tQC4S0?si=lwYvKb0lrzBSHfqo",

  server: {
    java: {
      ip: "plutosmp.biz.id",
      port: "25558",
    },
    bedrock: {
      ip: "plutosmp.biz.id",
      port: "25558",
    },
  },

  features: [
    {
      title: "Survival + Economy",
      description: "Bertahan hidup di dunia luar angkasa dengan sistem ekonomi yang seimbang. Kumpulkan sumber daya, berdagang, dan bangun imperium kamu sendiri.",
      icon: "ShieldAlert",
    },
    {
      title: "Crates",
      description: "Dapatkan hadiah legendaris dari peti misterius menggunakan kunci peti yang bisa kamu peroleh melalui gameplay maupun event.",
      icon: "Box",
    },
    {
      title: "Shop & Trading",
      description: "Beli kebutuhan server dengan mudah di Toko Resmi atau lakukan perdagangan aman antar sesama pemain menggunakan sistem trading.",
      icon: "ShoppingBag",
    },
    {
      title: "Rank System",
      description: "Tingkatkan peringkat kamu di server untuk membuka berbagai fitur eksklusif, kosmetik keren, dan keuntungan istimewa lainnya.",
      icon: "Crown",
    },
    {
      title: "Event Aktif",
      description: "Ikuti berbagai event seru dan menantang yang diselenggarakan secara berkala dengan hadiah melimpah untuk semua pemain.",
      icon: "Sparkles",
    },
  ],

  rules: [
    {
      title: "No Cheating / Hack",
      description: "Dilarang keras menggunakan client curang, modifikasi ilegal, xray, atau eksploitasi bug yang merugikan gameplay murni server.",
    },
    {
      title: "No Toxic / Spam",
      description: "Jagalah kenyamanan chat dengan tidak berkata kasar, sara, spamming, menyebarkan link berbahaya, atau melakukan provokasi negatif.",
    },
    {
      title: "Respect Sesama Player",
      description: "Hormatilah sesama pemain dan jajaran staff. Bangun komunitas yang ramah, hangat, dan suportif untuk berpetualang bersama.",
    },
  ],

  ranks: [
    {
      name: "Pluto",
      price: "Hubungi Admin",
      benefits: ["Contact Admin untuk detail keuntungan"],
    },
    {
      name: "Pluto+",
      price: "Hubungi Admin",
      benefits: ["Contact Admin untuk detail keuntungan"],
    },
    {
      name: "Comet",
      price: "Hubungi Admin",
      benefits: ["Contact Admin untuk detail keuntungan"],
    },
    {
      name: "Nebula",
      price: "Hubungi Admin",
      benefits: ["Contact Admin untuk detail keuntungan"],
    },
    {
      name: "Nova",
      price: "Hubungi Admin",
      benefits: ["Contact Admin untuk detail keuntungan"],
    },
    {
      name: "Galaxy",
      price: "Hubungi Admin",
      benefits: ["Contact Admin untuk detail keuntungan"],
    },
  ],

  developer: {
    name: "RAN DEV",
    phone: "0895602592430",
    portfolioUrl: "https://sfl.gl/x2ic",
  },

  copyright: "Copyright © 2026 Pluto SMP. All rights reserved.",
};
