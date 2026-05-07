// Vul hier je eigen affiliate IDs in na registratie
export const affiliateConfig = {
  jasper: {
    name: "Jasper AI",
    baseUrl: "https://www.jasper.ai",
    affiliateParam: "?via=JOUW_JASPER_ID", // Vervang JOUW_JASPER_ID
    commission: "30% recurring",
    category: "ai-schrijftools",
  },
  writesonic: {
    name: "Writesonic",
    baseUrl: "https://writesonic.com",
    affiliateParam: "?via=JOUW_WRITESONIC_ID", // Vervang JOUW_WRITESONIC_ID
    commission: "30% recurring",
    category: "ai-schrijftools",
  },
  semrush: {
    name: "Semrush",
    baseUrl: "https://www.semrush.com",
    affiliateParam: "?ref=JOUW_SEMRUSH_ID", // Vervang JOUW_SEMRUSH_ID
    commission: "$200 per sale",
    category: "seo-tools",
  },
  midjourney: {
    name: "Midjourney",
    baseUrl: "https://www.midjourney.com",
    affiliateParam: "", // Geen affiliate programma, directe link
    commission: "n.v.t.",
    category: "ai-beeldgenerators",
  },
  chatgpt: {
    name: "ChatGPT Plus",
    baseUrl: "https://chat.openai.com",
    affiliateParam: "",
    commission: "n.v.t.",
    category: "ai-chatbots",
  },
  notion: {
    name: "Notion",
    baseUrl: "https://www.notion.so",
    affiliateParam: "?r=JOUW_NOTION_ID", // Vervang JOUW_NOTION_ID
    commission: "$10 per signup",
    category: "productiviteit",
  },
};

export type AffiliateKey = keyof typeof affiliateConfig;

export function getAffiliateLink(key: AffiliateKey): string {
  const config = affiliateConfig[key];
  return `${config.baseUrl}${config.affiliateParam}`;
}
