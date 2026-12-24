import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Photos are resized and converted (AVIF/WebP) per device by components/Img.tsx through Vercel's optimiser.
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 31, // keep each resized copy a month, so the same photo isn't re-processed
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "i.vimeocdn.com" },
    ],
  },
  // The share-card route reads its font from disk; make sure the file ships with it.
  outputFileTracingIncludes: { "/og/mix": ["./assets/fonts/InterDisplay-Regular.otf"] },
  // Search engines and link-preview bots (WhatsApp, Telegram, Instagram, X…) get each page's title,
  // description and photo in the page head straight away, so shared links always preview properly.
  htmlLimitedBots: /Googlebot|Google-InspectionTool|Storebot-Google|bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|Applebot|facebookexternalhit|Facebot|meta-externalagent|Instagram|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|TelegramBot|Pinterest|redditbot|SkypeUriPreview|Embedly|Iframely|vkShare|Bytespider/i,
  // Old pages point to where their content lives now.
  async redirects() {
    return [
      { source: "/livestreams", destination: "/work#live", permanent: true },
      { source: "/about", destination: "/studio", permanent: true },
      { source: "/contact", destination: "/enquire", permanent: true },
    ];
  },
};

export default nextConfig;
