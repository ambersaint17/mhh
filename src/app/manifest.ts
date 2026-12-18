import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Amber Saint", short_name: "Amber Saint", description: "Project manager, Discord server administrator and bot developer.", start_url: "/", display: "standalone", background_color: "#060D2A", theme_color: "#060D2A", icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }] };
}
