import { SITE } from "./site";
import { FAQ, WORK, type Work } from "@/content/data";

const PERSON_ID = `${SITE.url}/#person`;
export const siteLd = () => ({ "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, description: SITE.description, inLanguage: "en", publisher: { "@id": PERSON_ID } });
export const personLd = () => ({
  "@type": "Person", "@id": PERSON_ID, name: SITE.name, alternateName: SITE.handle, url: SITE.url,
  image: `${SITE.url}/img/avatar.webp`, jobTitle: "Project manager, Discord server administrator and bot developer",
  description: SITE.description, email: `mailto:${SITE.email}`,
  knowsAbout: ["Discord community management", "Project management", "Server administration", "Moderation", "Community growth", "Discord bot development", "discord.js", "Roblox communities"],
  sameAs: [SITE.github, SITE.youtube, SITE.x, SITE.roblox, SITE.discordProfile, SITE.tower],
  makesOffer: ["Project management", "Discord server administration", "Moderation management", "Marketing and growth", "Custom Discord bots", "Documentation"].map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n, provider: { "@id": PERSON_ID } } })),
});
export const faqLd = () => ({ "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
export const workLd = (w: Work) => [
  { "@type": "CreativeWork", "@id": `${SITE.url}/work/${w.slug}#work`, name: w.title, headline: `${w.title}: ${w.role}`, description: w.summary, url: `${SITE.url}/work/${w.slug}`, image: `${SITE.url}${w.cover}`, author: { "@id": PERSON_ID }, creator: { "@id": PERSON_ID }, keywords: w.tags.join(", ") },
  { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.url }, { "@type": "ListItem", position: 2, name: "Work", item: `${SITE.url}/#work` }, { "@type": "ListItem", position: 3, name: w.title, item: `${SITE.url}/work/${w.slug}` }] },
];
export const slugs = WORK.map((w) => w.slug);
