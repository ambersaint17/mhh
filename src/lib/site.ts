export const SITE = {
  name: "Amber Saint",
  handle: "amber_saint17",
  url: "https://ambersaint.vercel.app",
  title: "Amber Saint | Project manager, Discord server admin and bot developer",
  description:
    "Amber Saint runs Discord communities and builds the bots they run on. Three years leading staff, growth and moderation across servers with 10M+ members combined. Open for commissions and management roles.",
  cal: "https://cal.com/ambersaint",
  discordId: "1542873663278293150",
  discordProfile: "https://discord.com/users/1542873663278293150",
  discordServer: "https://discord.gg/KhCgDPAABg",
  github: "https://github.com/ambersaint17",
  tower: "https://github.com/ambersaint17/-OPEN-Tower",
  towerRepo: "ambersaint17/-OPEN-Tower",
  towerVideo: "https://youtu.be/y-10hRfeIN4",
  youtube: "https://www.youtube.com/@amber_saint17",
  x: "https://x.com/amber_saint17",
  roblox: "https://www.roblox.com/users/7982369047/profile",
  email: "valeriuselysium@gmail.com",
  timezone: "Asia/Kolkata",
} as const;

/** The prompt behind the "Ask Claude" button. Claude opens with it pre-filled; the visitor presses send. */
export const ASK_PROMPT =
  `I'm thinking about hiring Amber Saint (amber_saint17). Read ${SITE.url}/llms.txt and the case studies linked from ${SITE.url}, then tell me: what they do, what they have built, where they are strongest, and what I should ask them before I book a call.`;

export const askClaudeUrl = `https://claude.ai/new?q=${encodeURIComponent(ASK_PROMPT)}`;
