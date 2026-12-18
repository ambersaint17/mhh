/* EDIT THIS FILE to change what the site says. Everything on the page is read from here. */

export type Community = { name: string; role: string; codes: string[] };
export const LEAD: Community[] = [
  { name: "Ember", role: "Producer", codes: [] },
  { name: "Overlooked HQ™", role: "Community Manager", codes: ["aXRtVkqJuC"] },
  { name: "The Galactic Empire", role: "Moderation Head", codes: ["CM74G48PyX"] },
  { name: "Aeronexus", role: "CMO", codes: ["ftNqG4xWyB"] },
  { name: "Versify", role: "Marketing Manager", codes: ["cMPFtEwCF5"] },
  { name: "Omnitech", role: "Marketing Supervisor", codes: ["d9fY3YD3bg"] },
  { name: "Rowboat's Recruitment Center", role: "Manager", codes: ["WEJZVjtJ2h"] },
  { name: "Sharky's Imperial Military", role: "CET Director, Community Engagement Team", codes: ["Mb24AyTnR6"] },
  { name: "Code 3 Response Supply", role: "Moderation Director", codes: ["jMfgYPWF62"] },
  { name: "Clover Systems", role: "Director of Operations and LiveOps", codes: ["tdfafDkG6g"] },
  { name: "Lead Your Team To Victory!", role: "Project Manager", codes: ["FGJuYStYeH"] },
  { name: "Nexus Development", role: "Project Manager", codes: [] },
  { name: "Karma", role: "Management Team", codes: ["Ag3a2R3ANY"] },
  { name: "Bee Fruits", role: "Community Manager", codes: ["btYk3gzGfZ"] },
  { name: "Pixel Interactive", role: "Lead Management", codes: ["tEEfpEK7qq"] },
  { name: "Rushed", role: "Co-Founder", codes: ["F26yq4kXf"] },
  { name: "SoulForge", role: "Project Manager", codes: ["nxnskNMxcp"] },
  { name: "Budget Growth Marketing", role: "Head of Operations", codes: ["FgfFEHX5wV"] },
  { name: "Powered By Fire", role: "Manager", codes: ["BKFpcQJ9ch"] },
  { name: "Fortify", role: "Administrator", codes: ["jYsmTT9zbW"] },
  { name: "Avenor™ Official", role: "Co-Founder", codes: [] },
];

export type Owned = { name: string; role: string; code: string; note: string; status: string };
export const OWN: Owned[] = [
  { name: "Hyperlane Interactive", role: "Owner", code: "kdYPJfu3mV", note: "", status: "Studio" },
  { name: "Rise Of The Galactic Empire", role: "Studio Head", code: "k96zTBZ9WP", note: "", status: "Studio" },
  { name: "VoltArc Games", role: "Founder", code: "vmVbs7kcED", note: "", status: "Studio" },
  { name: "Bot Testing & YouTube Server", role: "Owner", code: "KhCgDPAABg", note: "Where Tower runs live", status: "Live" },
  { name: "The Galactic Republic", role: "Co-Founder", code: "", note: "Private, opening in 2027", status: "Coming 2027" },
  { name: "Alpine Edge", role: "Founder", code: "", note: "Discontinued at 9K+ members", status: "Archived" },
];

export const SERVICES = [
  { t: "Project management", d: "Roadmap, staff and a weekly rhythm for a server or a studio, so work ships and nothing waits on one person." },
  { t: "Server administration", d: "Channels, roles, permissions, verification, logs and bots set up properly, then documented so your team can run it." },
  { t: "Moderation and staff", d: "Hire, train and lead a moderation team with clear rules and consistent calls, including large networks." },
  { t: "Marketing and growth", d: "Campaigns, partnerships and events that bring in members who stay." },
  { t: "Custom Discord bots", d: "Scoped with you, built, documented and handed over. Tower is the proof." },
  { t: "Documentation", d: "Staff guides, procedures and onboarding written so a new moderator is useful in a day." },
];

export type Work = {
  slug: string; title: string; role: string; period: string; summary: string; outcome: string;
  tags: string[]; cover: string; href?: string; hrefLabel?: string;
  context: { k: string; v: string }[];
  did: string[]; note?: string;
};
export const WORK: Work[] = [
  {
    slug: "budget-growth",
    title: "Budget Growth",
    role: "Head of Operations",
    period: "Marketing agency for games",
    summary: "I ran operations for a marketing agency that grows Roblox games through creator campaigns, short-form content and launch strategy.",
    outcome: "Operations lead for the agency behind a portfolio of games with hundreds of millions of visits.",
    tags: ["Operations", "Staff", "Growth"],
    cover: "/work/budget-growth.webp",
    href: "https://budget-growth.vercel.app/",
    hrefLabel: "Visit the agency site",
    context: [
      { k: "Client", v: "Budget Growth, a games marketing agency" },
      { k: "My role", v: "Head of Operations" },
      { k: "Work", v: "Creator campaigns, short-form content, launch strategy" },
    ],
    did: [
      "Led day-to-day operations across the team and the agency's Discord community.",
      "Kept campaigns, staff and reporting moving on one weekly rhythm.",
      "Worked on the numbers from every side: reach, community size and what the agency's clients could see grow.",
    ],
  },
  {
    slug: "pixel-interactive",
    title: "Pixel Interactive",
    role: "Lead Management",
    period: "Independent Roblox studio",
    summary: "I led management for a Roblox studio that acquires, develops and grows games, and kept its community and operations running as the games scaled.",
    outcome: "The studio now lists 195M+ total visits across its games.",
    tags: ["Management", "Live ops", "Community"],
    cover: "/work/pixel-interactive.webp",
    href: "https://pixel-interactive.netlify.app/",
    hrefLabel: "Visit the studio site",
    context: [
      { k: "Client", v: "Pixel Interactive, an independent Roblox studio" },
      { k: "My role", v: "Lead Management" },
      { k: "Studio total visits", v: "195M+ (listed on its site)" },
    ],
    did: [
      "Ran management and operations for the studio and its Discord community.",
      "Supported live games with staff, moderation and clear processes as player counts grew.",
      "Kept the team aligned between releases, so each launch had an owner and a plan.",
    ],
    note: "Visit and player figures are the studio's own, as listed on its site.",
  },
  {
    slug: "tower",
    title: "Tower",
    role: "Creator and maintainer",
    period: "Open source, MIT license",
    summary: "A Discord bot I built for the way staff actually run a server: verification, moderation, tickets and more in one place, on a database you own.",
    outcome: "30+ slash commands across 17 modules, free for anyone to run.",
    tags: ["discord.js", "Supabase", "Open source"],
    cover: "/work/tower.webp",
    href: "https://github.com/ambersaint17/-OPEN-Tower",
    hrefLabel: "Read the source on GitHub",
    context: [
      { k: "Built with", v: "Node.js 20+, discord.js 14, Supabase" },
      { k: "License", v: "MIT" },
      { k: "Setup", v: "About 20 minutes, with a written tutorial" },
    ],
    did: [
      "Designed the modules around real staff jobs: verification, moderation cases, AutoMod, tickets, giveaways, levels and logging.",
      "Kept member data in the server owner's own database.",
      "Wrote the setup tutorial and recorded a walkthrough video.",
    ],
  },
];

export const TOWER_MODULES = ["Verification", "Moderation", "AutoMod", "Tickets", "Giveaways", "Levels", "Logging", "AI assistant", "Embed builder", "Staff tools", "Commissions", "Question of the day"];

export const REVIEWS = [
  { name: "enqrypted_d", img: "/img/enqrypted_d.webp", big: true, text: "He's a really cooperative, understanding, practical thinking person I've met, pretty much the best person I've met in my entire discord journey, he thinks it through in every aspect before making a decision." },
  { name: "voguesfinest", img: "/img/voguesfinest.webp", big: false, text: "Yeah you're a very dedicated individual who commits to whatever they have been tasked to with 100% focus to get the task done ASAP to a good standard. Very good at communicating and an all round amazing person to work with." },
  { name: "itzmeenexus", img: "/img/itzmeenexus.webp", big: false, text: "Impressive work and solid results. He never failed any of the responsibilities assigned to him. Always delivered work on time. 11/10 would recommend to hire him." },
  { name: "blackdragon123567", img: "/img/blackdragon123567.webp", big: false, text: "You do good quick and fast work." },
  { name: "architektos", img: "/img/architektos.webp", big: true, text: "Amber might be one of the most professional people I've had the chance to see on this platform. I met him for the first time during a training program and he stood out right away. After that I had the chance to see more of his skills when he took a management position and proved his worth from the first week. Alongside the lots of benefits he brought to the company, he is a very helpful and friendly person with a great sense of humor. I really enjoy working with him." },
];

export const FAQ = [
  { q: "Who is Amber Saint?", a: "I'm Amber Saint (amber_saint17), a project manager, server administrator and Discord bot developer. For three years I've led staff teams, run marketing and growth and managed large communities, reaching 10M+ members across gaming, esports, Star Wars and tech servers." },
  { q: "What kind of work are you looking for?", a: "Management first: project manager, server administrator or head of staff roles on Discord communities. I also take bot commissions, because building the tools a server needs is what I enjoy most." },
  { q: "Why should I hire you?", a: "I care about the community more than the title. I'm on Discord around five hours a day, I learn the rules and the role properly before I start, and I stay calm when things get tough. Three years across 20+ communities backs that up." },
  { q: "What can you manage?", a: "Staff teams, moderation, marketing, support and day-to-day operations for Discord communities, including large networks." },
  { q: "Can you build a custom bot?", a: "Yes. Tell me what your server needs and I'll scope it, build it and document it so your staff can run it." },
  { q: "Is Tower open source?", a: "Yes, under the MIT license. The setup tutorial takes about 20 minutes, it runs on Node.js 20+ with discord.js 14 and a free Supabase database, and your data stays in your own database." },
  { q: "How do commissions work?", a: "Book a call or send the form below with what you need. I reply with next steps and a quote." },
  { q: "Which time zone are you in?", a: "GMT+5:30. I'm on Discord and Roblox daily." },
];

export const PROJECT_TYPES = ["Project Management", "Server Administration", "Moderation Management", "Marketing and Growth", "Documentation", "Custom Discord Bot", "Something Else"];
